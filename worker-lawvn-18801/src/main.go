package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"mime"
	"net"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

type M = map[string]any
type Route struct {
	Method string
	Path   string
	Type   string
	Sample any
	Origin string
	re     *regexp.Regexp
	keys   []string
	weight int
}
type Lab struct {
	name     string
	root     *os.Root
	index    []byte
	routes   []*Route
	mu       sync.Mutex
	states   map[string]any
	changes  []M
	counters map[string]int
	missing  map[string]int
	seq      int
}
type App struct {
	name   string
	port   int
	folder string
}

var apps = []App{{"vigil", 18776, "vigil/clients/web/build"}, {"soctalk", 18777, "soctalk/frontend/dist"}, {"autopilot", 18778, "autopilot/ui/dist"}}
var param = regexp.MustCompile("[{]([^}]+)[}]")
var safeID = regexp.MustCompile("^[a-zA-Z0-9_:-]{1,128}$")

func copyJSON(v any) any { b, _ := json.Marshal(v); var x any; _ = json.Unmarshal(b, &x); return x }
func obj(v any) M {
	m, _ := v.(map[string]any)
	if m == nil {
		return M{}
	}
	return m
}
func arr(v any) []any {
	a, _ := v.([]any)
	if a == nil {
		return []any{}
	}
	return a
}
func list(v any) ([]any, string) {
	if a, ok := v.([]any); ok {
		return a, ""
	}
	m := obj(v)
	for _, k := range []string{"items", "cases", "findings", "actions", "agents", "workflows", "tenants", "results", "entries"} {
		if a, ok := m[k].([]any); ok {
			return a, k
		}
	}
	return nil, ""
}
func withList(v any, a []any, k string) any {
	if k == "" {
		return a
	}
	m := obj(copyJSON(v))
	m[k] = a
	for _, n := range []string{"total", "count", "total_count"} {
		if _, ok := m[n]; ok {
			m[n] = len(a)
		}
	}
	return m
}
func str(v any) string {
	if v == nil {
		return ""
	}
	return fmt.Sprint(v)
}
func ident(v any) string {
	m := obj(v)
	for _, k := range []string{"id", "case_id", "finding_id", "agent_id", "action_id", "workflow_id", "user_id", "name", "slug"} {
		if s := str(m[k]); s != "" {
			return s
		}
	}
	return ""
}
func merge(a, b any) M {
	m := obj(copyJSON(a))
	for k, v := range obj(b) {
		m[k] = v
	}
	return m
}
func now() string { return time.Now().UTC().Format(time.RFC3339) }
func compile(r *Route) error {
	var b strings.Builder
	b.WriteString("^")
	last := 0
	for _, m := range param.FindAllStringSubmatchIndex(r.Path, -1) {
		b.WriteString(regexp.QuoteMeta(r.Path[last:m[0]]))
		b.WriteString("([^/]+)")
		r.keys = append(r.keys, r.Path[m[2]:m[3]])
		last = m[1]
	}
	b.WriteString(regexp.QuoteMeta(r.Path[last:]))
	b.WriteString("$")
	x, e := regexp.Compile(b.String())
	r.re = x
	r.weight = len(r.Path) - len(r.keys)*100
	return e
}
func load(root string, a App) (*Lab, error) {
	dir, err := os.OpenRoot(filepath.Join(root, filepath.FromSlash(a.folder)))
	if err != nil {
		return nil, err
	}
	index, err := dir.ReadFile("index.html")
	if err != nil {
		dir.Close()
		return nil, err
	}
	data, err := os.ReadFile(filepath.Join(root, "fixtures", a.name+".json"))
	if err != nil {
		return nil, err
	}
	var routes []*Route
	if err = json.Unmarshal(data, &routes); err != nil {
		return nil, err
	}
	for _, r := range routes {
		if err = compile(r); err != nil {
			return nil, err
		}
	}
	sort.SliceStable(routes, func(i, j int) bool { return routes[i].weight > routes[j].weight })
	// The native UI is unchanged apart from an unmistakable local-only badge and a fake token initializer.
	badge := "<style>#soc-lab-badge{position:fixed;bottom:10px;right:12px;z-index:2147483647;font:11px system-ui,sans-serif;color:#fff;background:#8c4617;border:1px solid #cf9d61;border-radius:6px;padding:5px 9px;pointer-events:none;box-shadow:0 2px 6px #0003}</style><div id=\"soc-lab-badge\">LOCAL SIMULATION · NO LIVE SOC ACTIONS</div>"
	if a.name == "autopilot" {
		badge += "<script>try{if(!sessionStorage.getItem('soc-lab-initialized')){sessionStorage.setItem('soc-lab-initialized','1');localStorage.setItem('ap.token','local-simulation-only')}}catch(e){}</script>"
	}
	html := string(index)
	html = strings.Replace(html, "</body>", badge+"</body>", 1)
	if a.name == "vigil" {
		html = strings.Replace(html, "<head>", "<head><base href=\"/\">", 1)
	}
	return &Lab{name: a.name, root: dir, index: []byte(html), routes: routes, states: map[string]any{}, counters: map[string]int{}, missing: map[string]int{}}, nil
}
func (l *Lab) find(method, p string) (*Route, []string) {
	for _, r := range l.routes {
		if r.Method != method {
			continue
		}
		if m := r.re.FindStringSubmatch(p); m != nil {
			return r, m[1:]
		}
	}
	return nil, nil
}
func (l *Lab) state(p string) (any, bool) {
	if v, ok := l.states[p]; ok {
		return v, true
	}
	if r, _ := l.find("GET", p); r != nil {
		return r.Sample, true
	}
	return nil, false
}
func (l *Lab) parentRecord(p string) (M, string, string, int) {
	parts := strings.Split(strings.Trim(p, "/"), "/")
	for i := len(parts) - 1; i >= 2; i-- {
		id := parts[i]
		parent := "/" + strings.Join(parts[:i], "/")
		v, ok := l.state(parent)
		if !ok {
			continue
		}
		a, k := list(v)
		for j, row := range a {
			if ident(row) == id || str(obj(row)["case_id"]) == id || str(obj(row)["finding_id"]) == id {
				return obj(row), parent, k, j
			}
		}
	}
	return nil, "", "", -1
}
func (l *Lab) saveRecord(parent, k string, idx int, m M) {
	v, _ := l.state(parent)
	a, _ := list(copyJSON(v))
	if idx >= 0 && idx < len(a) {
		a[idx] = m
		l.states[parent] = withList(v, a, k)
	}
}
func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}
func fail(w http.ResponseWriter, n int, msg string) {
	writeJSON(w, n, M{"detail": msg, "simulation": true})
}
func (l *Lab) read(p string, r *Route, params []string, req *http.Request) any {
	var v any = copyJSON(r.Sample)
	if x, ok := l.states[p]; ok {
		v = copyJSON(x)
	} else if len(params) > 0 {
		if m, _, _, _ := l.parentRecord(p); m != nil {
			if len(strings.Split(strings.Trim(p, "/"), "/")) == len(strings.Split(strings.Trim(r.Path, "/"), "/")) && strings.HasSuffix(r.Path, "}") && !strings.HasSuffix(p, "/events") {
				if _, k := list(v); k == "" && !isArray(v) {
					v = merge(v, m)
				}
			}
		}
		if o, ok := v.(map[string]any); ok {
			for _, k := range []string{"id", "case_id", "finding_id", "agent_id", "action_id", "workflow_id", "user_id"} {
				if _, has := o[k]; has && str(o[k]) == "demo-1" {
					o[k] = params[len(params)-1]
				}
			}
		}
	}
	if a, k := list(v); a != nil && len(a) > 0 {
		q := req.URL.Query()
		search := strings.ToLower(q.Get("search"))
		if search == "" {
			search = strings.ToLower(q.Get("q"))
		}
		filtered := make([]any, 0, len(a))
		for _, x := range a {
			m := obj(x)
			match := true
			for _, key := range []string{"severity", "status", "risk", "tenant_id", "case_id", "agent_id", "category", "state"} {
				if val := q.Get(key); val != "" && val != "all" && val != "All" && val != "*" {
					if mv, ok := m[key]; ok && str(mv) != val {
						match = false
					}
				}
			}
			if search != "" {
				b, _ := json.Marshal(m)
				if !strings.Contains(strings.ToLower(string(b)), search) {
					match = false
				}
			}
			if match {
				filtered = append(filtered, x)
			}
		}
		total := len(filtered)
		off, _ := strconv.Atoi(q.Get("offset"))
		limit, _ := strconv.Atoi(q.Get("limit"))
		if off < 0 {
			off = 0
		}
		if off > len(filtered) {
			off = len(filtered)
		}
		filtered = filtered[off:]
		if limit > 0 && limit < len(filtered) {
			filtered = filtered[:limit]
		}
		v = withList(v, filtered, k)
		if o, ok := v.(map[string]any); ok {
			if _, has := o["total"]; has {
				o["total"] = total
			}
			if _, has := o["has_more"]; has {
				o["has_more"] = off+len(filtered) < total
			}
		}
	}
	return v
}
func isArray(x any) bool { _, ok := x.([]any); return ok }
func scrub(v any) any {
	switch x := v.(type) {
	case map[string]any:
		y := M{}
		for k, a := range x {
			n := strings.ToLower(k)
			if strings.Contains(n, "password") || strings.Contains(n, "secret") || strings.Contains(n, "api_key") || strings.Contains(n, "webhook") || strings.Contains(n, "credential") || n == "token" || n == "access_token" || n == "base_url" || n == "mcp_url" {
				continue
			}
			y[k] = scrub(a)
		}
		return y
	case []any:
		for i := range x {
			x[i] = scrub(x[i])
		}
		return x
	}
	return v
}
func (l *Lab) change(p, method string) {
	l.seq++
	l.changes = append(l.changes, M{"id": "sim-event-" + strconv.Itoa(l.seq), "ts": now(), "method": method, "path": p, "simulation": true})
	if len(l.changes) > 500 {
		l.changes = l.changes[len(l.changes)-500:]
	}
}
func (l *Lab) mutate(p string, r *Route, req *http.Request, body M) (int, any) {
	method := req.Method
	if strings.HasSuffix(p, "/auth/login") || strings.HasSuffix(p, "/auth/logout") {
		return 200, r.Sample
	}
	if strings.HasSuffix(p, "/auth/assume-tenant") && l.name == "soctalk" {
		u := obj(copyJSON(r.Sample))
		t := body["tenant_id"]
		if str(t) == "" {
			t = nil
		}
		u["current_tenant"] = t
		l.states["/api/auth/me"] = u
		l.change(p, method)
		return 200, u
	}
	if strings.HasSuffix(p, "/auth/refresh") && l.name == "vigil" {
		return 200, M{"success": true, "simulation": true}
	}
	// The preview never contacts a provider or executes a response command.
	if strings.Contains(p, "/settings/test/") || strings.Contains(p, "/integration") && strings.HasSuffix(p, "/test") {
		return 200, M{"ok": false, "success": false, "error": "Live connection tests disabled in local simulation", "message": "No real network call was made", "simulation": true}
	}
	parts := strings.Split(strings.Trim(p, "/"), "/")
	last := parts[len(parts)-1]
	m, parent, k, i := l.parentRecord(p)
	if m != nil {
		m = merge(m, nil)
		if method == "PATCH" || method == "PUT" {
			// Mock edit only of identified, local data objects, never remote integrations.
			if strings.Contains(parent, "/cases") || strings.Contains(parent, "/agents") || strings.Contains(parent, "/skills") || strings.Contains(parent, "/workflows") || strings.Contains(parent, "/users") || strings.Contains(parent, "/triage-policies") || strings.Contains(parent, "/response-playbooks") {
				m = merge(m, scrub(body))
				m["updated_at"] = now()
				l.saveRecord(parent, k, i, m)
				l.change(p, method)
				return 200, m
			}
		}
		if method == "DELETE" && strings.HasSuffix(p, "/"+ident(m)) && (strings.Contains(parent, "/skills") || strings.Contains(parent, "/users") || strings.Contains(parent, "/cases")) {
			v, _ := l.state(parent)
			a, _ := list(copyJSON(v))
			a = append(a[:i], a[i+1:]...)
			l.states[parent] = withList(v, a, k)
			l.change(p, method)
			return 200, M{"ok": true, "simulation": true}
		}
		if method == "POST" {
			if strings.Contains(parent, "/review/pending") || strings.Contains(p, "/review/") {
				switch last {
				case "approve", "reject", "request-info":
					status := map[string]string{"approve": "approved", "reject": "rejected", "request-info": "needs_more_info"}[last]
					m["status"] = status
					l.saveRecord(parent, k, i, m)
					l.change(p, method)
					return 200, M{"success": true, "simulation": true}
				}
			}
			if strings.Contains(parent, "/actions") || strings.Contains(parent, "/approvals") {
				switch last {
				case "approve", "reject", "undo", "rollback", "execute", "verify":
					status := map[string]string{"approve": "approved", "reject": "rejected", "undo": "rolled_back", "rollback": "rolled_back", "execute": "executed", "verify": "verified"}[last]
					if last == "execute" && str(m["status"]) != "approved" {
						return 409, M{"detail": "Approve the simulated proposal first.", "simulation": true}
					}
					if last == "verify" && str(m["status"]) != "executed" {
						return 409, M{"detail": "Simulate execution first.", "simulation": true}
					}
					m["status"] = status
					m["result"] = M{"simulation": true, "message": "State changed in local demo. No real action executed."}
					if last == "verify" {
						m["verification"] = M{"verified": true, "note": "Simulated verification only"}
					}
					l.saveRecord(parent, k, i, m)
					l.change(p, method)
					return 200, m
				}
			}
			if strings.Contains(parent, "/cases") && last == "comments" {
				text := str(body["body"])
				if text == "" {
					text = str(body["content"])
				}
				if len(text) > 8000 {
					return 400, M{"detail": "Comment too long"}
				}
				c := M{"id": "comment-" + strconv.Itoa(l.seq+1), "author": M{"id": "demo-admin", "name": "Demo Analyst"}, "body": text, "content": text, "created_at": now()}
				m["comments"] = append(arr(m["comments"]), c)
				l.saveRecord(parent, k, i, m)
				l.change(p, method)
				return 200, c
			}
			if strings.Contains(parent, "/cases") && (last == "close" || last == "claim") {
				if last == "close" {
					m["status"] = "closed"
					m["combined_state"] = "closed"
				} else {
					m["assignee"] = "Demo Analyst"
				}
				l.saveRecord(parent, k, i, m)
				l.change(p, method)
				return 200, m
			}
			if strings.Contains(parent, "/investigations") && last == "cancel" {
				m["status"] = "cancelled"
				l.saveRecord(parent, k, i, m)
				l.change(p, method)
				return 200, M{"success": true, "status": "cancelled", "simulation": true}
			}
			if strings.Contains(parent, "/alerts") && last == "triage" {
				m["status"] = "triaged"
				l.saveRecord(parent, k, i, m)
				l.change(p, method)
				return 200, M{"id": "sim-run-" + strconv.Itoa(l.seq), "status": "completed", "mode": "single", "simulation": true, "output_md": "Local mock triage. No live model or tool invoked."}
			}
			if strings.Contains(parent, "/workflows") && (last == "run" || last == "execute") {
				l.change(p, method)
				run := M{"id": "sim-run-" + strconv.Itoa(l.seq), "workflow_id": ident(m), "workflow_name": m["name"], "status": "completed", "mode": "graph", "trigger": "manual", "started_at": now(), "finished_at": now(), "duration_ms": 5, "agents": []any{}, "tokens_in": 0, "tokens_out": 0, "cost_usd": 0, "tool_calls": 0, "errors": 0, "spans": []any{}, "handoffs": []any{}, "output_md": "Local simulated workflow; no actual agent calls."}
				rp := "/api/v1/runs"
				if l.name == "vigil" {
					rp = "/api/workflows/runs"
				}
				if rv, ok := l.state(rp); ok {
					a, key := list(rv)
					if a != nil {
						l.states[rp] = withList(rv, append([]any{run}, a...), key)
					}
				}
				return 200, run
			}
		}
	}
	// SocTalk review records are under the pending list, not under /review itself.
	if l.name == "soctalk" && method == "POST" && len(parts) == 4 && parts[1] == "review" {
		v, _ := l.state("/api/review/pending")
		a, key := list(copyJSON(v))
		for j, row := range a {
			if ident(row) == parts[2] {
				switch last {
				case "approve", "reject", "request-info":
					status := map[string]string{"approve": "approved", "reject": "rejected", "request-info": "needs_more_info"}[last]
					l.states["/api/review/"+parts[2]] = merge(row, M{"status": status})
					a = append(a[:j], a[j+1:]...)
					l.states["/api/review/pending"] = withList(v, a, key)
					if iv, ok := l.state("/api/investigations"); ok {
						items, ik := list(copyJSON(iv))
						for j, it := range items {
							if ident(it) == parts[2] {
								items[j] = merge(it, M{"status": status})
								break
							}
						}
						l.states["/api/investigations"] = withList(iv, items, ik)
					}
					l.change(p, method)
					return 200, M{"success": true, "simulation": true}
				}
			}
		}
	}
	// Save only explicit local settings/policy documents, after scrubbing secret fields.
	if method == "PUT" && (p == "/api/v1/policy" || p == "/api/v1/settings" || p == "/api/settings" || p == "/api/config/general") {
		old, _ := l.state(p)
		v := merge(old, scrub(body))
		l.states[p] = v
		l.change(p, method)
		return 200, v
	}
	// Known safe collection create: generate local identity; no host actions.
	if method == "POST" && (p == "/api/v1/skills" || p == "/api/v1/users" || p == "/api/cases" || strings.HasSuffix(p, "/triage-policies") || strings.HasSuffix(p, "/response-playbooks")) {
		if old, ok := l.state(p); ok {
			a, key := list(copyJSON(old))
			if a != nil {
				v := merge(r.Sample, scrub(body))
				if ident(v) == "" || ident(v) == "demo-1" {
					v["id"] = "sim-" + strconv.Itoa(l.seq+1)
					if l.name == "vigil" {
						v["case_id"] = v["id"]
					}
				}
				v["created_at"] = now()
				v["updated_at"] = now()
				l.states[p] = withList(old, append(a, v), key)
				l.change(p, method)
				return 200, v
			}
		}
	}
	return 501, M{"detail": "This mutation is not implemented in the local simulation. No external action occurred.", "simulation": true, "path": p}
}
func (l *Lab) api(w http.ResponseWriter, r *http.Request) {
	p := r.URL.Path
	method := r.Method
	if method == "HEAD" {
		method = "GET"
	}
	if r.Method != "GET" && r.Method != "HEAD" {
		if o := r.Header.Get("Origin"); o != "" && o != "http://"+r.Host {
			fail(w, 403, "Cross-origin writes refused")
			return
		}
	}
	if p == "/api/lab/status" {
		l.mu.Lock()
		defer l.mu.Unlock()
		writeJSON(w, 200, M{"product": l.name, "mode": "simulation", "route_contracts": len(l.routes), "request_counts": l.counters, "unimplemented": l.missing, "changes": l.changes})
		return
	}
	if (strings.HasSuffix(p, "/events/stream") || strings.HasSuffix(p, "/sse") || p == "/api/events" || p == "/api/v1/events" || p == "/api/v1/stream") && method == "GET" {
		w.Header().Set("Content-Type", "text/event-stream")
		w.Header().Set("Cache-Control", "no-cache")
		fmt.Fprint(w, ": local simulation heartbeat\nretry: 15000\n\n")
		return
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	l.counters[method+" "+p]++
	route, params := l.find(method, p)
	if method == "GET" {
		if route != nil {
			writeJSON(w, 200, l.read(p, route, params, r))
			return
		}
		// Explicit, locally stored resource detail only.
		if v, ok := l.states[p]; ok {
			writeJSON(w, 200, v)
			return
		}
		if m, parent, _, _ := l.parentRecord(p); m != nil && strings.HasSuffix(p, "/"+ident(m)) && parent != "" {
			writeJSON(w, 200, m)
			return
		}
		if l.name == "soctalk" && strings.HasPrefix(p, "/api/review/") {
			v, _ := l.state("/api/review/pending")
			a, _ := list(v)
			for _, row := range a {
				if strings.HasSuffix(p, "/"+ident(row)) {
					writeJSON(w, 200, row)
					return
				}
			}
		}
		l.missing[method+" "+p]++
		fail(w, 501, "No local fixture for this source API route")
		return
	}
	if route == nil {
		l.missing[method+" "+p]++
		fail(w, 501, "No local mutation contract for this route")
		return
	}
	var body M
	if r.Body != nil {
		r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil && !errors.Is(err, io.EOF) {
			fail(w, 400, "Expected bounded JSON input")
			return
		}
	}
	status, data := l.mutate(p, route, r, body)
	if status == 501 {
		l.missing[method+" "+p]++
	}
	writeJSON(w, status, data)
}
func (l *Lab) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	host, _, err := net.SplitHostPort(r.Host)
	if err != nil {
		host = r.Host
	}
	if host != "127.0.0.1" && host != "localhost" && host != "[::1]" && host != "::1" {
		fail(w, 403, "Loopback preview only")
		return
	}
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.Header().Set("X-Frame-Options", "DENY")
	w.Header().Set("Referrer-Policy", "no-referrer")
	w.Header().Set("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; worker-src 'self' blob:; frame-src 'none'; object-src 'none'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'")
	w.Header().Set("Cache-Control", "no-store")
	if r.URL.Path == "/health" {
		writeJSON(w, 200, M{"status": "ok", "product": l.name, "simulation": true})
		return
	}
	if strings.HasPrefix(r.URL.Path, "/api/") {
		l.api(w, r)
		return
	}
	if r.Method != "GET" && r.Method != "HEAD" {
		fail(w, 405, "Static preview supports GET/HEAD")
		return
	}
	p := strings.TrimPrefix(r.URL.Path, "/")
	if strings.Contains(p, "\\") || strings.Contains(p, "\x00") || strings.Contains(p, "..") {
		fail(w, 400, "Invalid asset path")
		return
	}
	if p == "" || p == "index.html" {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		_, _ = w.Write(l.index)
		return
	}
	f, err := l.root.Open(filepath.FromSlash(p))
	if err == nil {
		defer f.Close()
		st, e := f.Stat()
		if e == nil && !st.IsDir() {
			typ := mime.TypeByExtension(path.Ext(p))
			if typ != "" {
				w.Header().Set("Content-Type", typ)
			}
			http.ServeContent(w, r, p, st.ModTime(), f)
			return
		}
	}
	if path.Ext(p) == "" || strings.HasSuffix(p, "/") {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		_, _ = w.Write(l.index)
		return
	}
	http.NotFound(w, r)
}
func legacyMain() {
	root, err := os.Getwd()
	if err != nil {
		log.Fatal(err)
	}
	labs := make([]*Lab, 0, len(apps))
	listeners := make([]net.Listener, 0, len(apps))
	for _, a := range apps {
		l, e := load(root, a)
		if e != nil {
			log.Fatal(a.name, ": ", e)
		}
		ln, e := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", a.port))
		if e != nil {
			log.Fatal(e)
		}
		labs = append(labs, l)
		listeners = append(listeners, ln)
	}
	for i, l := range labs {
		ln := listeners[i]
		srv := &http.Server{Handler: l, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 10 * time.Second, WriteTimeout: 15 * time.Second, IdleTimeout: 45 * time.Second, MaxHeaderBytes: 64 << 10}
		log.Printf("LOCAL SIMULATION %s %s", l.name, ln.Addr())
		go func() {
			if e := srv.Serve(ln); e != nil && !errors.Is(e, http.ErrServerClosed) {
				log.Print(e)
			}
		}()
	}
	select {}
}
