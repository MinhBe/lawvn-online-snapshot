package main

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"
	"time"
)

const demoCookie = "lawvn_demo_v1"

type DemoRole string

const (
	roleCustomer DemoRole = "customer"
	roleLawyer   DemoRole = "lawyer"
	roleAdmin    DemoRole = "admin"
	roleSOC      DemoRole = "soc"
	roleAudit    DemoRole = "audit"
	roleDev      DemoRole = "dev"
)

func validDemoRole(r DemoRole) bool {
	switch r {
	case roleCustomer, roleLawyer, roleAdmin, roleSOC, roleAudit, roleDev:
		return true
	}
	return false
}

type demoClaims struct {
	ID      string   `json:"session_id"`
	Role    DemoRole `json:"role"`
	Expires int64    `json:"exp"`
}
type demoSigner struct {
	key   []byte
	clock func() time.Time
}

func newDemoSigner() (*demoSigner, error) {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		return nil, err
	}
	return &demoSigner{key: b, clock: time.Now}, nil
}
func (s *demoSigner) sign(c demoClaims) string {
	p, _ := json.Marshal(c)
	payload := base64.RawURLEncoding.EncodeToString(p)
	mac := hmac.New(sha256.New, s.key)
	mac.Write([]byte(payload))
	return payload + "." + base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}
func (s *demoSigner) verify(token string) (demoClaims, error) {
	var c demoClaims
	if len(token) > 2048 {
		return c, errors.New("invalid session")
	}
	p, sig, ok := strings.Cut(token, ".")
	if !ok {
		return c, errors.New("invalid session")
	}
	b, err := base64.RawURLEncoding.DecodeString(sig)
	if err != nil {
		return c, errors.New("invalid session")
	}
	mac := hmac.New(sha256.New, s.key)
	mac.Write([]byte(p))
	if !hmac.Equal(b, mac.Sum(nil)) {
		return c, errors.New("invalid signature")
	}
	raw, err := base64.RawURLEncoding.DecodeString(p)
	if err != nil || json.Unmarshal(raw, &c) != nil || c.ID == "" || !validDemoRole(c.Role) || c.Expires <= s.clock().Unix() {
		return demoClaims{}, errors.New("invalid session")
	}
	return c, nil
}
func (s *demoSigner) claims(r *http.Request) (demoClaims, error) {
	cookie, err := r.Cookie(demoCookie)
	if err != nil {
		return demoClaims{}, err
	}
	return s.verify(cookie.Value)
}
func (s *demoSigner) session(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	if r.Method == http.MethodGet {
		c, err := s.claims(r)
		if err != nil {
			fail(w, 401, "No valid demo session")
			return
		}
		writeJSON(w, 200, M{"role": c.Role, "mode": "local-simulation", "session_id": c.ID})
		return
	}
	if r.Method != http.MethodPost {
		fail(w, 405, "Method not allowed")
		return
	}
	if r.Header.Get("Origin") != "http://"+r.Host {
		fail(w, 403, "Cross-origin session request denied")
		return
	}
	if !strings.HasPrefix(r.Header.Get("Content-Type"), "application/json") {
		fail(w, 415, "JSON required")
		return
	}
	var in struct {
		Role DemoRole `json:"role"`
	}
	r.Body = http.MaxBytesReader(w, r.Body, 1024)
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(&in); err != nil || !validDemoRole(in.Role) {
		fail(w, 400, "Unknown demo role")
		return
	}
	var extra any
	if dec.Decode(&extra) != io.EOF {
		fail(w, 400, "Unexpected JSON")
		return
	}
	c, _ := s.claims(r)
	if c.ID == "" {
		b := make([]byte, 16)
		if _, err := rand.Read(b); err != nil {
			fail(w, 500, "Session generation failed")
			return
		}
		c.ID = base64.RawURLEncoding.EncodeToString(b)
	}
	c.Role = in.Role
	c.Expires = s.clock().Add(8 * time.Hour).Unix()
	http.SetCookie(w, &http.Cookie{Name: demoCookie, Value: s.sign(c), Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode, MaxAge: 28800})
	writeJSON(w, 200, M{"role": c.Role, "mode": "local-simulation", "session_id": c.ID})
}
