package main

import (
	"bytes"
	"encoding/json"
	"io"
	"io/fs"
	"net"
	"net/http"
	"path"
	"strconv"
	"strings"
)

type productGateway struct {
	port      int
	sessions  *demoSigner
	core      http.Handler
	product   fs.FS
	coreWeb   fs.FS
	explainer fs.FS
}

func validLocalRequest(r *http.Request, port int) bool {
	h, p, err := net.SplitHostPort(r.Host)
	if err != nil || p != strconv.Itoa(port) || (h != "127.0.0.1" && h != "localhost") {
		return false
	}
	ip, _, err := net.SplitHostPort(r.RemoteAddr)
	return err == nil && net.ParseIP(ip) != nil && net.ParseIP(ip).IsLoopback()
}
func safePath(p string) bool {
	if strings.ContainsAny(p, "\\:\x00") {
		return false
	}
	for _, seg := range strings.Split(p, "/") {
		if seg == ".." || seg == "." {
			return false
		}
	}
	return true
}
func serveFileFS(w http.ResponseWriter, r *http.Request, root fs.FS, name string) {
	if !fs.ValidPath(name) || name == "." {
		http.NotFound(w, r)
		return
	}
	f, err := root.Open(name)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	defer f.Close()
	stat, err := f.Stat()
	if err != nil || !stat.Mode().IsRegular() {
		http.NotFound(w, r)
		return
	}
	if rd, ok := f.(io.ReadSeeker); ok {
		http.ServeContent(w, r, path.Base(name), stat.ModTime(), rd)
		return
	}
	b, err := io.ReadAll(f)
	if err != nil {
		fail(w, 500, "Asset unavailable")
		return
	}
	http.ServeContent(w, r, path.Base(name), stat.ModTime(), bytes.NewReader(b))
}
func (g *productGateway) workspaceHTML(w http.ResponseWriter, r *http.Request) {
	b, err := fs.ReadFile(g.coreWeb, "index.html")
	if err != nil {
		fail(w, 500, "Native V3 build unavailable")
		return
	}
	html := strings.Replace(string(b), "<head>", "<head><base href=\"/workspace/\"><meta name=\"vigil-base-path\" content=\"/workspace\">", 1)
	// Preview status is rendered in the native responsive shell.
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	if r.Method != http.MethodHead {
		io.WriteString(w, html)
	}
}
func (g *productGateway) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.Header().Set("Referrer-Policy", "no-referrer")
	w.Header().Set("X-Frame-Options", "DENY")
	// The exact legacy shell has inline scripts/styles. Prevent external frames,
	// external connections, and plugins in this internal preview.
	w.Header().Set("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self' blob: data:; frame-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'")
	if !validLocalRequest(r, g.port) {
		fail(w, 403, "Local preview only")
		return
	}
	p := r.URL.Path
	if !safePath(p) {
		fail(w, 400, "Invalid path")
		return
	}
	if p == "/hieu-he-thong" || strings.HasPrefix(p, "/hieu-he-thong/") {
		if r.URL.RawPath != "" || r.URL.IsAbs() || r.URL.Host != "" || r.URL.Opaque != "" {
			http.NotFound(w, r)
			return
		}
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			w.Header().Set("Allow", "GET, HEAD")
			fail(w, 405, "Method not allowed")
			return
		}
	}
	if p == "/healthz" {
		writeJSON(w, 200, M{"status": "ok", "release": "v55-vibe-preview", "mode": "local-simulation", "legal_model": "disconnected", "legal_rag": "disconnected", "soc_live": "disconnected", "audit_live": "disconnected"})
		return
	}
	if p == "/api/demo/session" {
		g.sessions.session(w, r)
		return
	}
	c, err := g.sessions.claims(r)
	authenticated := err == nil
	staff := authenticated && c.Role != roleCustomer
	reading := r.Method == http.MethodGet || r.Method == http.MethodHead
	if strings.HasPrefix(p, "/workspace/api/") {
		p = strings.TrimPrefix(p, "/workspace")
	}
	if strings.HasPrefix(p, "/api/") {
		w.Header().Set("Cache-Control", "no-store")
		// The legal runtime is not connected in this component preview.
		if p == "/api/chat" || strings.HasPrefix(p, "/api/legal/") || strings.HasPrefix(p, "/api/forms/") {
			if !authenticated {
				fail(w, 401, "Session required")
				return
			}
			writeJSON(w, 503, M{"status": "disconnected", "detail": "Model/RAG or Forms backend is not connected", "simulation": true})
			return
		}
		if p == "/api/auth/me" && r.Method == http.MethodGet {
			if !staff {
				fail(w, 401, "Valid staff demo session required")
				return
			}
			writeJSON(w, 200, demoUser(c))
			return
		}
		if p == "/api/auth/refresh" && r.Method == http.MethodPost {
			if !staff || r.Header.Get("Origin") != "http://"+r.Host {
				fail(w, 401, "No valid demo session")
				return
			}
			writeJSON(w, 200, M{"success": true, "simulation": true})
			return
		}
		if p == "/api/auth/logout" && r.Method == http.MethodPost {
			if !staff || r.Header.Get("Origin") != "http://"+r.Host {
				fail(w, 403, "Invalid logout request")
				return
			}
			http.SetCookie(w, &http.Cookie{Name: demoCookie, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode, MaxAge: -1})
			writeJSON(w, 200, M{"success": true, "simulation": true})
			return
		}
		if !staff {
			fail(w, 403, "Staff demo session required")
			return
		}
		if !reading {
			if r.Method != http.MethodPost || r.Header.Get("Origin") != "http://"+r.Host {
				fail(w, 403, "Unsafe request denied")
				return
			}
			// Allow only deterministic native resource changes in this version.
			// All SOC execution, collectors, native auth changes and external actions remain disabled.
			if !authorizeDemoWrite(w, r, p, c.Role) {
				fail(w, 403, "Live actions and unverified writes disabled in local component preview")
				return
			}
		}
		r2 := r.Clone(r.Context())
		r2.URL.Path = p
		r2.URL.RawPath = ""
		g.core.ServeHTTP(w, r2)
		return
	}
	if !reading {
		fail(w, 405, "Method not allowed")
		return
	}
	switch {
	case p == "/" || p == "/customer" || p == "/customer/":
		w.Header().Set("Cache-Control", "no-store")
		serveFileFS(w, r, g.product, "index.html")
	case strings.HasPrefix(p, "/components/"):
		serveFileFS(w, r, g.product, strings.TrimPrefix(p, "/"))
	case p == "/workspace":
		http.Redirect(w, r, "/workspace/", http.StatusTemporaryRedirect)
	case p == "/workspace/" || strings.HasPrefix(p, "/workspace/"):
		if !staff {
			http.Redirect(w, r, "/", http.StatusSeeOther)
			return
		}
		rel := strings.TrimPrefix(p, "/workspace/")
		if strings.HasPrefix(rel, "assets/") || rel == "favicon.ico" || strings.HasSuffix(rel, ".svg") || strings.HasSuffix(rel, ".png") {
			serveFileFS(w, r, g.coreWeb, rel)
			return
		}
		if strings.Contains(rel, ".") {
			http.NotFound(w, r)
			return
		}
		g.workspaceHTML(w, r)
	case strings.HasPrefix(p, "/assets/") || p == "/favicon.ico":
		if !staff {
			fail(w, 403, "Staff demo session required")
			return
		}
		serveFileFS(w, r, g.coreWeb, strings.TrimPrefix(p, "/"))
	case strings.HasPrefix(p, "/capability-assets/"):
		if !staff {
			fail(w, 403, "Staff demo session required")
			return
		}
		g.core.ServeHTTP(w, r)
	case p == "/hieu-he-thong":
		target := "/hieu-he-thong/"
		if r.URL.RawQuery != "" {
			target += "?" + r.URL.RawQuery
		}
		http.Redirect(w, r, target, http.StatusTemporaryRedirect)
	case strings.HasPrefix(p, "/hieu-he-thong/"):
		g.serveGuide(w, r, strings.TrimPrefix(p, "/hieu-he-thong/"))
	default:
		http.NotFound(w, r)
	}
}

// This helper is available to tests and deliberately does not start a second service.
func demoResourceInventory(store *WorkspaceStore) []byte {
	store.mu.Lock()
	defer store.mu.Unlock()
	b, _ := json.Marshal(store.d.Resources)
	return b
}
