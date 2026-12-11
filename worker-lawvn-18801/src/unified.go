package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"math"
	"net"
	"net/http"
	"os"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

type Score struct {
	Point    float64  `json:"point"`
	Severity string   `json:"severity"`
	Factors  []Factor `json:"factors"`
	Version  string   `json:"version"`
}
type Factor struct {
	Name   string  `json:"name"`
	Points float64 `json:"points"`
	Max    float64 `json:"max"`
}

func severity(p float64) string {
	if math.IsNaN(p) || math.IsInf(p, 0) || p < 0 || p > 100 {
		return "unknown"
	}
	if p < 33 {
		return "low"
	}
	if p < 66 {
		return "medium"
	}
	return "high"
}
func makeScore(p float64, kind string) Score {
	f := []Factor{{"Impact", p * .4, 40}, {"Scope", p * .25, 25}, {"Exposure", p * .2, 20}, {"Urgency", p * .15, 15}}
	if kind == "action" {
		f[1].Name = "Blast radius"
		f[2].Name = "Reversibility risk"
		f[3].Name = "Target sensitivity"
	}
	return Score{p, severity(p), f, "demo-rubric-v1"}
}

type Case struct {
	ID         string  `json:"id"`
	Title      string  `json:"title"`
	Status     string  `json:"status"`
	Score      Score   `json:"score"`
	Confidence float64 `json:"confidence"`
	Host       string  `json:"host"`
	Evidence   []M     `json:"evidence"`
	Verdict    M       `json:"verdict"`
	Original   M       `json:"-"`
	AP         M       `json:"-"`
}
type Finding struct {
	ID       string `json:"id"`
	CaseID   string `json:"caseId"`
	Title    string `json:"title"`
	Score    Score  `json:"score"`
	Status   string `json:"status"`
	Original M      `json:"-"`
	AP       M      `json:"-"`
}
type Proposal struct {
	ID            string  `json:"id"`
	CaseID        string  `json:"caseId"`
	Title         string  `json:"title"`
	Status        string  `json:"status"`
	Score         Score   `json:"score"`
	Confidence    float64 `json:"confidence"`
	Manager       bool    `json:"manager"`
	Specialist    bool    `json:"specialist"`
	Evidence      bool    `json:"evidenceVerified"`
	Analyst       bool    `json:"analyst"`
	Reversible    bool    `json:"reversible"`
	PolicyAllowed bool    `json:"policyAllowed"`
	Original      M       `json:"-"`
}
type Event struct {
	ID      string `json:"id"`
	CaseID  string `json:"caseId"`
	Stage   string `json:"stage"`
	Actor   string `json:"actor"`
	At      string `json:"at"`
	Summary string `json:"summary"`
	Data    M      `json:"data"`
}
type Core struct {
	mu           sync.Mutex
	vigil, ap    *Lab
	Cases        []*Case
	Findings     []*Finding
	Actions      []*Proposal
	Events       []Event
	Seq          int
	Policy       M
	Playbooks    []M
	Library      []M
	Intelligence []M
}

func (u *Core) event(caseID, stage, actor, summary string, data M) {
	u.Seq++
	u.Events = append(u.Events, Event{"EV-" + strconv.Itoa(u.Seq), caseID, stage, actor, now(), summary, obj(copyJSON(data))})
}
func findRow(a []any, id string) M {
	for _, v := range a {
		if ident(v) == id {
			return obj(copyJSON(v))
		}
	}
	return M{}
}
func getRows(l *Lab, p string) []any { v, _ := l.state(p); a, _ := list(v); return a }
func newCore(v, a *Lab) *Core {
	u := &Core{vigil: v, ap: a, Cases: []*Case{}, Findings: []*Finding{}, Actions: []*Proposal{}, Events: []Event{}, Policy: M{"version": "policy-v1", "mode": "recommend", "allow_low_auto": true, "require_evidence": true, "close_floor": true}, Playbooks: []M{{"id": "pb-1", "name": "Collect further evidence", "disposition": "needs_more_info", "effect": "sandbox task only", "enabled": true}, {"id": "pb-2", "name": "Escalate to human", "disposition": "escalate", "effect": "local approval proposal", "enabled": true}}, Library: []M{{"id": "lib-1", "name": "Evidence-first investigation", "type": "workflow", "scope": "shared", "version": 1}, {"id": "lib-2", "name": "My triage review", "type": "prompt", "scope": "personal", "version": 1}}, Intelligence: []M{{"id": "intel-1", "title": "Synthetic identity monitoring advisory", "source": "Fixture / advisory", "url": "https://example.invalid/advisory/1", "published_at": now(), "verification": "synthetic", "relevance": "high"}, {"id": "intel-2", "title": "Synthetic configuration hardening note", "source": "Fixture / advisory", "url": "https://example.invalid/advisory/2", "published_at": now(), "verification": "synthetic", "relevance": "medium"}}}
	fs := getRows(v, "/api/findings")
	apfs := getRows(a, "/api/v1/alerts")
	points := []float64{86, 57, 29, 74, 18, 44}
	for i, raw := range fs {
		m := obj(copyJSON(raw))
		id := ident(m)
		p := points[i%len(points)]
		u.Findings = append(u.Findings, &Finding{id, str(m["case_id"]), str(m["title"]), makeScore(p, "finding"), "new", m, findRow(apfs, id)})
	}
	ac := getRows(a, "/api/v1/cases")
	for i, raw := range getRows(v, "/api/cases") {
		m := obj(copyJSON(raw))
		id := ident(m)
		p := points[i%len(points)]
		host := "demo-host"
		if i < len(u.Findings) {
			host = str(u.Findings[i].Original["hostname"])
		}
		ev := []M{{"id": "E-" + id + "-1", "type": "alert", "source": "Wazuh fixture", "verification": "simulated verified", "summary": "Original synthetic alert", "record": M{"caseId": id, "host": host}, "run_id": "run-" + id}, {"id": "E-" + id + "-2", "type": "observation", "source": "Mock correlation", "verification": "simulated verified", "summary": "Related normalized records", "record": M{"related": 2, "host": host}, "run_id": "run-" + id}}
		verdict := M{"decision": "escalate", "confidence": .84, "threat_assessment": "Synthetic incident assessment", "evidence_strength": "moderate", "key_evidence": []string{"E-" + id + "-1", "E-" + id + "-2"}, "gaps_in_evidence": []string{"No live endpoint observation"}, "assumptions_made": []string{"All records are fixtures"}, "alternative_explanations": []string{"Authorized maintenance"}, "recommendation": "Review before any simulated response"}
		c := &Case{id, str(m["title"]), "investigating", makeScore(p, "case"), .84, host, ev, verdict, m, findRow(ac, id)}
		u.Cases = append(u.Cases, c)
		for j, s := range []string{"ingest", "normalize", "correlate", "triage", "investigate", "evidence", "verdict", "policy"} {
			if i == 3 && j > 3 {
				break
			}
			u.event(id, s, []string{"SIEM fixture", "Normalizer", "Correlation", "Fast router", "Worker A", "Verifier", "Reasoning fixture", "Policy engine"}[j], strings.Title(s)+" completed (simulation)", M{"caseId": id, "point": p, "severity": severity(p), "step": j + 1, "evidenceIds": []string{"E-" + id + "-1"}})
		}
	}
	orig := getRows(a, "/api/v1/actions")
	for i, p := range []float64{82, 48, 20, 65, 66} {
		id := "demo-" + strconv.Itoa(i+1)
		caseID := "demo-" + strconv.Itoa([]int{1, 2, 3, 2, 1}[i])
		m := findRow(orig, id)
		title := str(m["label"])
		if title == "" {
			title = []string{"Review proposal", "Review proposal", "Review proposal", "Review access change", "Review high-impact change"}[i]
		}
		x := &Proposal{id, caseID, title, "proposed", makeScore(p, "action"), .84, false, false, false, false, i != 4, true, m}
		u.Actions = append(u.Actions, x)
		u.event(caseID, "approval", "Policy engine", "Proposal "+id+" routed for "+x.Score.Severity+" risk", M{"actionId": id, "point": p, "severity": x.Score.Severity, "status": x.Status})
	}
	return u
}
func (u *Core) caseBy(id string) *Case {
	for _, x := range u.Cases {
		if x.ID == id {
			return x
		}
	}
	return nil
}
func (u *Core) actionBy(id string) *Proposal {
	for _, x := range u.Actions {
		if x.ID == id {
			return x
		}
	}
	return nil
}
func ready(p *Proposal) bool {
	switch p.Score.Severity {
	case "low":
		return p.PolicyAllowed && p.Evidence
	case "medium":
		return p.Analyst && p.Evidence
	case "high":
		return p.Manager && p.Specialist && p.Evidence
	}
	return false
}
func (u *Core) transition(p *Proposal, op, actor, reason string) error {
	if len(reason) > 500 {
		return fmt.Errorf("reason too long")
	}
	if p.Status == "rejected" || p.Status == "rolled_back" {
		return fmt.Errorf("terminal proposal; create a new version")
	}
	if (p.Status == "executed" || p.Status == "verified") && op != "verify" && op != "rollback" {
		return fmt.Errorf("executed proposal cannot be edited")
	}
	stage := "approval"
	switch op {
	case "analyst-approve":
		if actor != "analyst" || p.Score.Severity != "medium" {
			return fmt.Errorf("medium risk requires analyst approval; high risk has its own gates")
		}
		p.Analyst = true
	case "manager-approve":
		if actor != "manager" || p.Score.Severity != "high" {
			return fmt.Errorf("high risk requires manager")
		}
		p.Manager = true
	case "specialist-review":
		if actor != "specialist" || p.Score.Severity != "high" {
			return fmt.Errorf("high risk specialist only")
		}
		p.Specialist = true
	case "evidence-verify":
		if actor != "verifier" {
			return fmt.Errorf("independent simulated verifier required")
		}
		p.Evidence = true
		stage = "evidence"
	case "request-evidence":
		if actor != "analyst" && actor != "manager" {
			return fmt.Errorf("reviewer required")
		}
		p.Evidence = false
		p.Analyst = false
		p.Manager = false
		p.Specialist = false
		p.Status = "needs_evidence"
		stage = "investigate"
	case "reject":
		if actor != "analyst" && actor != "manager" {
			return fmt.Errorf("reviewer required")
		}
		p.Status = "rejected"
	case "execute":
		if actor != "executor" || p.Score.Severity == "low" || !ready(p) || p.Status != "ready" {
			return fmt.Errorf("proposal not ready; required gates are incomplete")
		}
		p.Status = "executed"
		stage = "execute"
	case "verify":
		if actor != "verifier" || p.Status != "executed" {
			return fmt.Errorf("requires completed simulated execution")
		}
		p.Status = "verified"
		stage = "verify"
	case "rollback":
		if actor != "executor" || !p.Reversible || (p.Status != "verified" && p.Status != "executed") {
			return fmt.Errorf("no reversible simulated execution")
		}
		p.Status = "rolled_back"
		stage = "verify"
	case "policy-run":
		if p.Score.Severity != "low" || actor != "policy" || u.Policy["allow_low_auto"] != true || !ready(p) || p.Status != "ready" {
			return fmt.Errorf("low risk policy gates incomplete")
		}
		p.Status = "executed"
		stage = "execute"
	default:
		return fmt.Errorf("unsupported local transition")
	}
	if p.Status != "rejected" && p.Status != "executed" && p.Status != "verified" && p.Status != "rolled_back" && p.Status != "needs_evidence" {
		if ready(p) && (p.Score.Severity != "low" || u.Policy["allow_low_auto"] == true) {
			p.Status = "ready"
		} else {
			p.Status = "proposed"
		}
	}
	if op == "evidence-verify" && p.Status == "needs_evidence" {
		p.Status = "proposed"
		if ready(p) {
			p.Status = "ready"
		}
	}
	u.event(p.CaseID, stage, actor, op+" (simulation)", M{"actionId": p.ID, "status": p.Status, "point": p.Score.Point, "reason": reason, "simulation": true})
	return nil
}
func (u *Core) stateView() M {
	return M{"simulation": true, "scoreVersion": "demo-rubric-v1", "cases": u.Cases, "findings": u.Findings, "actions": u.Actions, "events": u.Events, "policy": u.Policy, "playbooks": u.Playbooks, "library": u.Library, "intelligence": u.Intelligence}
}
func decodeBody(w http.ResponseWriter, r *http.Request) (M, bool) {
	var b M
	if r.Body != nil {
		r.Body = http.MaxBytesReader(w, r.Body, 1<<16)
		if e := json.NewDecoder(r.Body).Decode(&b); e != nil && e != io.EOF {
			fail(w, 400, "Invalid JSON")
			return nil, false
		}
	}
	return b, true
}
func (u *Core) coreAPI(w http.ResponseWriter, r *http.Request) {
	u.mu.Lock()
	defer u.mu.Unlock()
	p := strings.TrimPrefix(r.URL.Path, "/api/lawvn/")
	if r.Method == "GET" && p == "state" {
		writeJSON(w, 200, u.stateView())
		return
	}
	if r.Method != "POST" {
		fail(w, 405, "Unknown local method")
		return
	}
	if o := r.Header.Get("Origin"); o != "" && o != "http://"+r.Host {
		fail(w, 403, "Cross-origin writes refused")
		return
	}
	b, ok := decodeBody(w, r)
	if !ok {
		return
	}
	if strings.HasPrefix(p, "actions/") {
		id := strings.TrimPrefix(p, "actions/")
		a := u.actionBy(id)
		if a == nil {
			fail(w, 404, "Unknown proposal")
			return
		}
		if e := u.transition(a, str(b["operation"]), str(b["actor"]), str(b["reason"])); e != nil {
			fail(w, 409, e.Error())
			return
		}
		writeJSON(w, 200, u.stateView())
		return
	}
	if strings.HasPrefix(p, "cases/") {
		id := strings.TrimPrefix(p, "cases/")
		c := u.caseBy(id)
		if c == nil {
			fail(w, 404, "Unknown case")
			return
		}
		op := str(b["operation"])
		switch op {
		case "redecision":
			u.event(id, "investigate", "analyst", "Previous verdict superseded; fresh review requested", M{"previousVerdict": c.Verdict, "simulation": true})
			c.Verdict = merge(c.Verdict, M{"decision": "needs_more_info", "recommendation": "Collect fresh evidence"})
			c.Status = "investigating"
		case "simulate-step":
			stages := []string{"ingest", "normalize", "correlate", "triage", "investigate", "evidence", "verdict", "policy", "approval"}
			seen := map[string]bool{}
			for _, e := range u.Events {
				if e.CaseID == id {
					seen[e.Stage] = true
				}
			}
			added := false
			for _, s := range stages {
				if !seen[s] {
					u.event(id, s, "simulated worker", s+" completed", M{"point": c.Score.Point, "evidenceIds": []string{"E-" + id + "-1"}, "simulation": true})
					added = true
					break
				}
			}
			if !added {
				fail(w, 409, "All planned simulation steps recorded")
				return
			}
		case "request-evidence":
			c.Verdict = merge(c.Verdict, M{"decision": "needs_more_info"})
			u.event(id, "investigate", "analyst", "Additional evidence requested", M{"simulation": true})
		default:
			fail(w, 400, "Unknown case operation")
			return
		}
		writeJSON(w, 200, u.stateView())
		return
	}
	if p == "policy" {
		v, ok := b["allow_low_auto"].(bool)
		if !ok {
			fail(w, 400, "Boolean allow_low_auto required")
			return
		}
		u.Policy["allow_low_auto"] = v
		for _, p := range u.Actions {
			if p.Score.Severity == "low" && (p.Status == "ready" || p.Status == "proposed") {
				if v && ready(p) {
					p.Status = "ready"
				} else {
					p.Status = "proposed"
				}
			}
		}
		u.event("", "policy", "analyst", "Simulation policy updated", M{"allow_low_auto": v})
		writeJSON(w, 200, u.stateView())
		return
	}
	if p == "library" {
		name := strings.TrimSpace(str(b["name"]))
		if name == "" || len(name) > 100 {
			fail(w, 400, "Name required")
			return
		}
		u.Library = append(u.Library, M{"id": "lib-" + strconv.Itoa(len(u.Library)+1), "name": name, "type": "prompt", "scope": "personal", "version": 1})
		u.event("", "library", "analyst", "Personal fixture added", M{"name": name})
		writeJSON(w, 200, u.stateView())
		return
	}
	fail(w, 501, "No mock operation")
}
func caseProjection(c *Case, ap bool) M {
	m := obj(copyJSON(c.Original))
	if ap {
		m = obj(copyJSON(c.AP))
		if len(m) == 0 {
			m = M{"number": "SOC-" + c.ID, "summary": c.Title, "created_at": now(), "updated_at": now(), "alert_count": 1, "entity_count": 1, "mitre": []any{}, "agents_involved": []string{"triage"}, "pending_actions": 0, "entities": []any{}, "timeline": []any{}, "findings": []any{}, "alerts": []any{}, "actions": []any{}, "runs": []any{}, "comments": []any{}}
		}
	}
	m["id"] = c.ID
	m["case_id"] = c.ID
	m["title"] = c.Title
	m["status"] = c.Status
	m["combined_state"] = c.Status
	m["severity"] = c.Score.Severity
	m["priority"] = c.Score.Severity
	m["risk_point"] = c.Score.Point
	m["risk_score"] = c.Score
	m["confidence"] = c.Confidence
	return m
}
func findingProjection(f *Finding, ap bool) M {
	m := obj(copyJSON(f.Original))
	if ap {
		m = obj(copyJSON(f.AP))
	}
	m["id"] = f.ID
	m["finding_id"] = f.ID
	m["case_id"] = f.CaseID
	m["severity"] = f.Score.Severity
	m["risk_point"] = f.Score.Point
	m["risk_score"] = f.Score
	m["status"] = f.Status
	return m
}
func proposalProjection(a *Proposal) M {
	m := obj(copyJSON(a.Original))
	if len(m) == 0 {
		m = M{"type": "review", "target": "demo-host", "label": a.Title, "rationale": "Synthetic proposal", "params": M{"simulation": true}, "created_at": now(), "expires_at": time.Now().UTC().Add(24 * time.Hour).Format(time.RFC3339), "case_number": "SOC-" + a.CaseID, "autonomy": "supervised", "auto_approved": false, "proposed_by": "response-planner"}
	}
	m["id"] = a.ID
	m["action_id"] = a.ID
	m["case_id"] = a.CaseID
	m["title"] = a.Title
	m["risk"] = a.Score.Severity
	m["risk_point"] = a.Score.Point
	m["risk_score"] = a.Score
	m["confidence"] = a.Confidence
	m["status"] = a.Status
	if a.Status == "ready" {
		m["status"] = "approved"
	}
	return m
}
func (u *Core) syncProjections() {
	for _, l := range []*Lab{u.vigil, u.ap} {
		l.mu.Lock()
		ap := l == u.ap
		prefix := "/api"
		caseKey := "cases"
		findingKey := "findings"
		actionKey := "actions"
		if ap {
			prefix = "/api/v1"
			caseKey = "items"
			findingKey = "items"
		}
		ca := []any{}
		fa := []any{}
		aa := []any{}
		pending := []any{}
		sev := M{"low": 0, "medium": 0, "high": 0}
		for _, c := range u.Cases {
			m := caseProjection(c, ap)
			ca = append(ca, m)
			detail := merge(func() any {
				if r, _ := l.find("GET", prefix+"/cases/"+c.ID); r != nil {
					return r.Sample
				}
				return M{}
			}(), m)
			detail["closure"] = nil
			if ap {
				alerts := []any{}
				for _, f := range u.Findings {
					if f.CaseID == c.ID {
						alerts = append(alerts, findingProjection(f, true))
					}
				}
				detail["alerts"] = alerts
				acts := []any{}
				for _, p := range u.Actions {
					if p.CaseID == c.ID {
						acts = append(acts, proposalProjection(p))
					}
				}
				detail["actions"] = acts
			} else {
				detail["finding_ids"] = []string{c.ID}
				detail["linked_findings"] = []M{{"finding_id": c.ID, "title": c.Title, "description": "Synthetic case evidence", "entities": []string{c.Host}, "entity_keys": []string{"host"}}}
			}
			l.states[prefix+"/cases/"+c.ID] = detail
		}
		for _, f := range u.Findings {
			m := findingProjection(f, ap)
			fa = append(fa, m)
			sev[f.Score.Severity] = sev[f.Score.Severity].(int) + 1
			route := "/findings/"
			if ap {
				route = "/alerts/"
			}
			l.states[prefix+route+f.ID] = m
		}
		for _, a := range u.Actions {
			m := proposalProjection(a)
			aa = append(aa, m)
			if a.Status == "proposed" || a.Status == "needs_evidence" {
				pending = append(pending, m)
			}
		}
		old, _ := l.state(prefix + "/cases")
		l.states[prefix+"/cases"] = merge(old, M{caseKey: ca, "total": len(ca), "count": len(ca)})
		if ap {
			l.states[prefix+"/alerts"] = M{findingKey: fa, "total": len(fa)}
			l.states[prefix+"/actions"] = M{"items": aa, "total": len(aa)}
		} else {
			l.states[prefix+"/findings"] = M{findingKey: fa, "total": len(fa), "count": len(fa)}
			l.states[prefix+"/approvals"] = M{actionKey: aa, "count": len(aa)}
			l.states[prefix+"/approvals/pending"] = M{actionKey: pending, "count": len(pending)}
			l.states[prefix+"/findings/stats/summary"] = M{"total": len(fa), "by_severity": sev, "by_source": M{"wazuh-demo": len(fa)}}
			needs := []any{}
			for _, a := range u.Actions {
				if a.Status == "proposed" || a.Status == "needs_evidence" || a.Status == "ready" {
					needs = append(needs, M{"kind": "approval", "case_id": a.CaseID, "source_id": a.ID, "checkpoint_id": a.ID, "run_id": "run-" + a.CaseID, "title": a.Title, "reason": "Use LAWVN HITL to satisfy risk gates", "reversibility": "reversible", "created_at": now(), "case_ids": []string{a.CaseID}, "hypotheses": []any{}, "restricted": false, "containment": M{}, "step_score": M{}, "waiting": "human review"})
				}
			}
			l.states[prefix+"/approvals/needs-you"] = M{"count": len(needs), "items": needs}
		}
		l.mu.Unlock()
	}
}
func (u *Core) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	host, _, _ := net.SplitHostPort(r.Host)
	if host != "127.0.0.1" && host != "localhost" {
		fail(w, 403, "Loopback only")
		return
	}
	if r.URL.Path == "/healthz" {
		writeJSON(w, 200, M{"status": "ok", "simulation": true, "product": "LAWVN unified SOC"})
		return
	}
	if strings.HasPrefix(r.URL.Path, "/api/lawvn/") {
		u.coreAPI(w, r)
		return
	}
	if strings.HasPrefix(r.URL.Path, "/capability-assets/") {
		p := strings.TrimPrefix(r.URL.Path, "/capability-assets/")
		if strings.Contains(p, "..") || strings.Contains(p, "\\") {
			fail(w, 400, "Invalid path")
			return
		}
		http.StripPrefix("/capability-assets/", http.FileServer(http.FS(u.ap.root.FS()))).ServeHTTP(w, r)
		return
	}
	if strings.HasPrefix(r.URL.Path, "/api/") {
		u.mu.Lock()
		defer u.mu.Unlock()
		p := r.URL.Path
		ap := strings.HasPrefix(p, "/api/v1/")
		l := u.vigil
		if ap {
			l = u.ap
		}
		u.syncProjections()
		// Never allow parallel native approval paths to bypass the canonical risk gate.
		if r.Method != "GET" && r.Method != "HEAD" && (strings.HasPrefix(p, "/api/approvals/") || strings.HasPrefix(p, "/api/v1/actions/")) {
			fail(w, 409, "Use LAWVN HITL for policy-gated simulated actions")
			return
		}
		if r.Method != "GET" && r.Method != "HEAD" && (strings.HasPrefix(p, "/api/cases") || strings.HasPrefix(p, "/api/v1/cases") || strings.HasPrefix(p, "/api/findings") || strings.HasPrefix(p, "/api/v1/alerts")) {
			fail(w, 501, "Use unified Case and Flow workspace for shared mock state changes")
			return
		}
		l.ServeHTTP(w, r)
		return
	}
	// Serve /health as native Vigil view, not the legacy health endpoint.
	if r.URL.Path == "/health" {
		r2 := r.Clone(r.Context())
		r2.URL.Path = "/index.html"
		u.vigil.ServeHTTP(w, r2)
		return
	}
	u.vigil.ServeHTTP(w, r)
}
func legacyUnifiedMain() {
	root, e := os.Getwd()
	if e != nil {
		log.Fatal(e)
	}
	v, e := load(root, App{"vigil", 18791, "vigil/clients/web/build"})
	if e != nil {
		log.Fatal(e)
	}
	a, e := load(root, App{"autopilot", 18791, "autopilot/ui/dist-capabilities"})
	if e != nil {
		log.Fatal(e)
	}
	u := newCore(v, a)
	sort.SliceStable(u.Cases, func(i, j int) bool { return u.Cases[i].ID < u.Cases[j].ID })
	u.syncProjections()
	server := &http.Server{Addr: "127.0.0.1:18791", Handler: u, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 10 * time.Second, WriteTimeout: 20 * time.Second, IdleTimeout: 45 * time.Second}
	log.Print("LAWVN SOC unified mock UI on 127.0.0.1:18791")
	log.Fatal(server.ListenAndServe())
}
