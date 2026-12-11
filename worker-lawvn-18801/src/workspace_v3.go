package main

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

type Revision struct {
	Version     int
	At          string
	Name        string
	Description string
	Content     M
}
type Resource struct {
	ID            string
	Kind          string
	Scope         string
	Name          string
	Description   string
	Source        string
	ParentID      string
	ParentVersion int
	Version       int
	Content       M
	History       []Revision
}
type V3Data struct {
	Resources   []Resource
	Channels    []Channel
	Briefs      []Brief
	Collections []Collection
	Audit       []M
	Seq         int
}
type WorkspaceStore struct {
	mu           sync.Mutex
	path         string
	d            V3Data
	options      M
	collecting   map[string]bool
	blockedUntil map[string]time.Time
	fetch        func(Channel) ([]Collected, error)
}

var resourceKinds = map[string]bool{"skills": true, "workflows": true, "prompts": true, "forms": true, "policies": true, "playbooks": true, "criteria": true, "tests": true}

func digest(s string) string { h := sha256.Sum256([]byte(s)); return hex.EncodeToString(h[:]) }
func clonedM(m M) M {
	if m == nil {
		return M{}
	}
	return obj(copyJSON(m))
}
func (s *WorkspaceStore) next(prefix string) string {
	s.d.Seq++
	return prefix + "-" + strconv.Itoa(s.d.Seq)
}
func (s *WorkspaceStore) audit(op, id string) {
	s.d.Audit = append(s.d.Audit, M{"id": s.next("audit"), "operation": op, "target": id, "actor": "local-demo", "at": now()})
}
func (s *WorkspaceStore) persist() error {
	b, e := json.MarshalIndent(s.d, "", "  ")
	if e != nil {
		return e
	}
	if len(b) > 32<<20 {
		return fmt.Errorf("Data store limit reached")
	}
	if e = os.MkdirAll(filepath.Dir(s.path), 0700); e != nil {
		return e
	}
	f, e := os.CreateTemp(filepath.Dir(s.path), "workspace-*.tmp")
	if e != nil {
		return e
	}
	n := f.Name()
	defer os.Remove(n)
	if _, e = f.Write(b); e == nil {
		e = f.Sync()
	}
	ce := f.Close()
	if e == nil {
		e = ce
	}
	if e != nil {
		return e
	}
	return os.Rename(n, s.path)
}
func (s *WorkspaceStore) commit(before V3Data) error {
	if e := s.persist(); e != nil {
		s.d = before
		return e
	}
	return nil
}
func (s *WorkspaceStore) snapshot() V3Data {
	b, _ := json.Marshal(s.d)
	var d V3Data
	_ = json.Unmarshal(b, &d)
	return d
}
func (s *WorkspaceStore) resource(id string) *Resource {
	for i := range s.d.Resources {
		if s.d.Resources[i].ID == id {
			return &s.d.Resources[i]
		}
	}
	return nil
}
func (s *WorkspaceStore) seed(kind, id, name, desc, source string, content M) {
	if name == "" {
		name = id
	}
	rid := kind + "-" + source + "-" + id
	if s.resource(rid) != nil {
		return
	}
	s.d.Resources = append(s.d.Resources, Resource{ID: rid, Kind: kind, Scope: "library", Name: name, Description: desc, Source: source, Version: 1, Content: clonedM(content), History: []Revision{{1, now(), name, desc, clonedM(content)}}})
}
func rowsAt(l *Lab, p string) []any { v, _ := l.state(p); a, _ := list(v); return a }
func optionsAt(l *Lab, p string) []M {
	result := []M{}
	rawRows := rowsAt(l, p)
	if p == "/api/ai/models" {
		if v, _ := l.state(p); v != nil {
			if a, ok := obj(v)["models"].([]any); ok {
				rawRows = a
			}
		}
	}
	for _, raw := range rawRows {
		r := obj(raw)
		id := ident(r)
		if id == "" {
			id = str(r["model_id"])
		}
		if id == "" {
			id = str(r["name"])
		}
		if id == "" {
			id = str(obj(r["definition"])["name"])
		}
		if id == "" {
			continue
		}
		name := str(r["name"])
		if name == "" {
			name = str(r["display_name"])
		}
		if name == "" {
			name = id
		}
		result = append(result, M{"id": id, "name": name})
	}
	return result
}
func defaultWorkflow(name string) M {
	return M{"goal": name, "steps": []M{{"id": "step-1", "name": "Kiểm tra đầu vào", "agent": "", "dependsOn": []string{}, "skills": []string{}, "prompts": []string{}, "model": "", "mcp": []string{}, "tools": []string{}, "permissions": "read-only"}}, "references": []string{}, "stop": "Dừng khi đủ bằng chứng hoặc vượt giới hạn", "approval": "policy", "output": "JSON có bằng chứng", "maxSteps": 20}
}
func importedWorkflow(r M) M {
	c := defaultWorkflow(str(r["description"]))
	if str(c["goal"]) == "" {
		c["goal"] = str(r["name"])
	}
	raw, _ := r["steps"].([]any)
	steps := []M{}
	deps := map[string][]string{}
	for _, x := range raw {
		m := obj(x)
		id := ident(m)
		if id == "" {
			continue
		}
		if ns, ok := m["next"].([]any); ok {
			for _, n := range ns {
				deps[str(n)] = append(deps[str(n)], id)
			}
		}
		steps = append(steps, M{"id": id, "name": str(m["label"]), "agent": str(m["agent_id"]), "dependsOn": []string{}, "skills": []string{}, "prompts": []string{}, "model": "", "mcp": []string{}, "tools": []string{}, "permissions": "read-only"})
	}
	for _, step := range steps {
		if d := deps[str(step["id"])]; len(d) > 0 {
			step["dependsOn"] = d
		}
	}
	if len(steps) > 0 {
		c["steps"] = steps
	}
	c["sourceRecord"] = clonedM(r)
	return c
}
func newWorkspaceStore(path string, u *Core) (*WorkspaceStore, error) {
	s := &WorkspaceStore{path: path, collecting: map[string]bool{}, blockedUntil: map[string]time.Time{}, fetch: collectChannel, options: M{"agents": optionsAt(u.ap, "/api/v1/agents"), "vigilAgents": optionsAt(u.vigil, "/api/agents/agents"), "models": optionsAt(u.vigil, "/api/ai/models"), "tools": optionsAt(u.vigil, "/api/autonomy/tools"), "mcp": optionsAt(u.vigil, "/api/mcp/servers"), "standards": optionsAt(u.ap, "/api/v1/standards")}}
	// Tool choices are references from actual fixture agent manifests, not permissions.
	tools := []M{}
	seen := map[string]bool{}
	mcpSeen := map[string]bool{}
	mcp := []M{}
	for _, o := range optionsAt(u.vigil, "/api/autonomy/tools") {
		id := str(o["id"])
		if !seen[id] {
			tools = append(tools, o)
			seen[id] = true
		}
	}
	for _, raw := range rowsAt(u.ap, "/api/v1/agents") {
		a := obj(raw)
		if ts, ok := a["tools"].([]any); ok {
			for _, x := range ts {
				t := obj(x)
				id := str(t["name"])
				if id == "" {
					continue
				}
				if !seen[id] {
					tools = append(tools, M{"id": id, "name": id + " · " + str(t["access"])})
					seen[id] = true
				}
				if str(t["source"]) == "mcp" && !mcpSeen[id] {
					mcp = append(mcp, M{"id": id, "name": id + " · MCP (tham chiếu)"})
					mcpSeen[id] = true
				}
			}
		}
	}
	s.options["tools"] = tools
	s.options["mcp"] = mcp
	if b, e := os.ReadFile(path); e == nil {
		if e = json.Unmarshal(b, &s.d); e != nil {
			return nil, e
		}
		return s, nil
	} else if !os.IsNotExist(e) {
		return nil, e
	}
	s.d = V3Data{Resources: []Resource{}, Channels: []Channel{}, Briefs: []Brief{}, Collections: []Collection{}, Audit: []M{}}
	for _, x := range []struct {
		l                  *Lab
		source, path, kind string
	}{{u.ap, "autopilot", "/api/v1/skills", "skills"}, {u.vigil, "vigil", "/api/skills", "skills"}, {u.ap, "autopilot", "/api/v1/workflows", "workflows"}, {u.vigil, "vigil", "/api/workflows", "workflows"}, {u.ap, "autopilot", "/api/v1/evals/suites", "tests"}} {
		for _, raw := range rowsAt(x.l, x.path) {
			r := obj(raw)
			id := ident(r)
			if id == "" {
				id = str(r["name"])
			}
			if id == "" {
				continue
			}
			c := M{"text": str(r["body_md"]), "sourceRecord": r}
			if x.kind == "workflows" {
				c = importedWorkflow(r)
			}
			s.seed(x.kind, id, str(r["name"]), str(r["description"]), x.source, c)
		}
	}
	for _, x := range u.Playbooks {
		s.seed("playbooks", str(x["id"]), str(x["name"]), str(x["effect"]), "core", M{"text": str(x["effect"]), "sourceRecord": x})
	}
	s.seed("policies", "autonomy", "Chính sách tự chủ", "Mẫu tham chiếu; không thay đổi giới hạn thực thi", "core", M{"text": "Tuân thủ risk gate hiện hữu, kiểm chứng bằng chứng trước thực thi.", "sourceRecord": u.Policy})
	s.seed("prompts", "evidence", "Phân tích dựa trên bằng chứng", "Mẫu dùng chung", "core", M{"text": "Xác định mục tiêu, kiểm tra nguồn, tách sự kiện khỏi suy luận, ghi rõ phần chưa xác minh."})
	s.seed("forms", "report", "Biểu mẫu báo cáo", "Mẫu kết quả độc lập nghiệp vụ", "core", M{"text": "Mục tiêu:\nĐầu vào:\nKết quả:\nBằng chứng:\nHạn chế:\nHành động tiếp theo:"})
	s.seed("criteria", "evidence", "Chất lượng bằng chứng", "Tiêu chí kiểm chứng nguồn", "core", M{"text": "Mỗi kết luận có nguồn, thời gian, trích dẫn và trạng thái xác minh; không bịa bằng chứng."})
	s.seed("criteria", "contract", "Tuân thủ hợp đồng đầu ra", "Tiêu chí kiểm tra định dạng", "core", M{"text": "Kiểm tra schema, các trường bắt buộc, điều kiện dừng và lỗi."})
	s.seed("tests", "boundary", "Kiểm thử điều kiện biên", "Mẫu kiểm thử chung", "core", M{"text": "Đầu vào hợp lệ; thiếu dữ liệu; dữ liệu ngoài phạm vi; lỗi phụ thuộc."})
	for _, r := range u.Library {
		if str(r["scope"]) == "shared" {
			s.seed("prompts", str(r["id"]), str(r["name"]), "Nguồn dùng chung từ V2", "v2", M{"text": "", "sourceRecord": r})
		} else if str(r["scope"]) == "personal" {
			name := str(r["name"])
			c := M{"text": "", "sourceRecord": clonedM(r)}
			s.d.Resources = append(s.d.Resources, Resource{ID: "prompts-v2-" + str(r["id"]), Kind: "prompts", Scope: "custom", Name: name, Description: "Tài nguyên cá nhân mô phỏng từ V2", Source: "v2", Version: 1, Content: c, History: []Revision{{1, now(), name, "Tài nguyên cá nhân mô phỏng từ V2", clonedM(c)}}})
		}
	}

	s.d.Channels = append(s.d.Channels, Channel{ID: "channel-demo", Name: "Cập nhật chuyên môn", Topic: "Luật, kỹ thuật và quản trị", Goal: "Theo dõi tài liệu mới", Keywords: "pháp luật,kỹ thuật", URL: "https://example.invalid/updates", Publisher: "Nguồn mô phỏng", Method: "fixture", Interval: 60, AlertThreshold: 50, Enabled: true, Version: 1, NextAt: time.Now().UTC().Format(time.RFC3339), History: []M{}})
	s.audit("seed", "workspace-v3")
	if e := s.persist(); e != nil {
		return nil, e
	}
	return s, nil
}
func listString(x any) []string {
	out := []string{}
	switch a := x.(type) {
	case []any:
		for _, v := range a {
			if t, ok := v.(string); ok && t != "" {
				out = append(out, t)
			}
		}
	case []string:
		out = append(out, a...)
	}
	return out
}
func (s *WorkspaceStore) validateWorkflow(c M) []string {
	errs := []string{}
	for _, k := range []string{"goal", "stop", "approval", "output"} {
		if strings.TrimSpace(str(c[k])) == "" {
			errs = append(errs, "Thiếu trường: "+k)
		}
	}
	if v := str(c["approval"]); v != "policy" && v != "manual" && v != "always" {
		errs = append(errs, "Chế độ phê duyệt không hợp lệ")
	}
	var stepList []M
	b, _ := json.Marshal(c["steps"])
	if e := json.Unmarshal(b, &stepList); e != nil || len(stepList) == 0 || len(stepList) > 64 {
		errs = append(errs, "Cần 1 đến 64 bước")
		return errs
	}
	max, ok := c["maxSteps"].(float64)
	if !ok {
		if n, ok := c["maxSteps"].(int); ok {
			max = float64(n)
		}
	}
	if max < float64(len(stepList)) || max > 1000 || max != float64(int(max)) {
		errs = append(errs, "Giới hạn bước phải đủ và không quá 1000")
	}
	knownAgents := map[string]bool{}
	for _, key := range []string{"agents", "vigilAgents"} {
		if a, ok := s.options[key].([]M); ok {
			for _, o := range a {
				knownAgents[str(o["id"])] = true
			}
		}
	}
	ids := map[string]M{}
	for _, step := range stepList {
		id := str(step["id"])
		if id == "" || ids[id] != nil {
			errs = append(errs, "ID bước thiếu hoặc trùng: "+id)
		}
		ids[id] = step
		if strings.TrimSpace(str(step["name"])) == "" {
			errs = append(errs, "Bước thiếu tên: "+id)
		}
		if str(step["agent"]) == "" || !knownAgents[str(step["agent"])] {
			errs = append(errs, "Agent chưa được chọn hoặc không tồn tại: "+id)
		}
		if v := str(step["permissions"]); v != "read-only" && v != "policy-gated" {
			errs = append(errs, "Quyền công cụ không hợp lệ: "+id)
		}
	}
	colors := map[string]int{}
	var visit func(string)
	visit = func(id string) {
		if colors[id] == 1 {
			errs = append(errs, "Phụ thuộc vòng tại "+id)
			return
		}
		if colors[id] == 2 {
			return
		}
		if ids[id] == nil {
			errs = append(errs, "Bước phụ thuộc không tồn tại: "+id)
			return
		}
		colors[id] = 1
		for _, d := range listString(ids[id]["dependsOn"]) {
			visit(d)
		}
		colors[id] = 2
	}
	for id := range ids {
		visit(id)
	}
	refs := listString(c["references"])
	for _, step := range stepList {
		refs = append(refs, listString(step["skills"])...)
		refs = append(refs, listString(step["prompts"])...)
	}
	for _, ref := range refs {
		p := strings.LastIndex(ref, "@")
		if p < 1 {
			errs = append(errs, "Tham chiếu thiếu phiên bản: "+ref)
			continue
		}
		r := s.resource(ref[:p])
		v, e := strconv.Atoi(ref[p+1:])
		valid := false
		if e == nil && r != nil {
			for _, h := range r.History {
				if h.Version == v {
					valid = true
				}
			}
		}
		if !valid {
			errs = append(errs, "Tham chiếu không tồn tại: "+ref)
		}
	}
	return errs
}
func (s *WorkspaceStore) resourceOp(op string, b M) (any, int, error) {
	kind := str(b["kind"])
	id := str(b["id"])
	r := s.resource(id)
	if op == "validate" {
		return M{"errors": s.validateWorkflow(obj(b["content"])), "simulation": true}, 200, nil
	}
	if op == "create" || op == "clone" {
		if len(s.d.Resources) >= 1000 {
			return nil, 409, fmt.Errorf("Resource limit reached")
		}
		if op == "clone" {
			if r == nil {
				return nil, 404, fmt.Errorf("Resource not found")
			}
			kind = r.Kind
		}
		if !resourceKinds[kind] {
			return nil, 400, fmt.Errorf("Unknown resource kind")
		}
		name := strings.TrimSpace(str(b["name"]))
		if name == "" && r != nil {
			name = r.Name + " - bản cá nhân"
		}
		if name == "" || len([]rune(name)) > 160 {
			return nil, 400, fmt.Errorf("Resource name required")
		}
		desc := str(b["description"])
		c := M{"text": ""}
		if kind == "workflows" {
			c = defaultWorkflow(name)
		}
		parent, version, source := "", 0, "personal"
		if op == "clone" {
			c = clonedM(r.Content)
			desc = r.Description
			parent = r.ID
			version = r.Version
			source = r.Source
		}
		if x, ok := b["content"].(map[string]any); ok && op == "create" {
			c = clonedM(x)
		}
		x := Resource{ID: s.next("res"), Kind: kind, Scope: "custom", Name: name, Description: desc, Source: source, ParentID: parent, ParentVersion: version, Version: 1, Content: c, History: []Revision{{1, now(), name, desc, clonedM(c)}}}
		s.d.Resources = append(s.d.Resources, x)
		s.audit(op, x.ID)
		return x, 201, nil
	}
	if r == nil {
		return nil, 404, fmt.Errorf("Resource not found")
	}
	if r.Scope != "custom" {
		return nil, 403, fmt.Errorf("Mẫu thư viện chỉ đọc; hãy sao chép sang Tùy chỉnh")
	}
	if r.Version >= 200 {
		return nil, 409, fmt.Errorf("Version limit reached; clone to continue")
	}
	expected, ok := b["version"].(float64)
	if !ok || int(expected) != r.Version || expected != float64(r.Version) {
		return nil, 409, fmt.Errorf("Phiên bản đã thay đổi; tải lại trước khi lưu")
	}
	name, desc, c := r.Name, r.Description, clonedM(r.Content)
	if op == "save" {
		name = strings.TrimSpace(str(b["name"]))
		desc = str(b["description"])
		if _, ok := b["content"].(map[string]any); !ok {
			return nil, 400, fmt.Errorf("Nội dung phải là một đối tượng JSON")
		}
		c = obj(b["content"])
		if name == "" || len([]rune(name)) > 160 || c == nil {
			return nil, 400, fmt.Errorf("Invalid resource content")
		}
	}
	if op == "restore" {
		v, _ := b["restoreVersion"].(float64)
		found := false
		for _, h := range r.History {
			if float64(h.Version) == v {
				name = h.Name
				desc = h.Description
				c = clonedM(h.Content)
				found = true
				break
			}
		}
		if !found {
			return nil, 404, fmt.Errorf("Version not found")
		}
	}
	if op != "save" && op != "restore" {
		return nil, 400, fmt.Errorf("Unknown resource operation")
	}
	if r.Kind == "workflows" && op == "save" {
		if errs := s.validateWorkflow(c); len(errs) > 0 {
			return M{"errors": errs}, 422, fmt.Errorf("Quy trình chưa hợp lệ")
		}
	}
	r.Version++
	r.Name = name
	r.Description = desc
	r.Content = clonedM(c)
	r.History = append(r.History, Revision{r.Version, now(), name, desc, clonedM(c)})
	s.audit(op, r.ID)
	return *r, 200, nil
}
func (s *WorkspaceStore) serve(w http.ResponseWriter, r *http.Request) {
	p := strings.TrimPrefix(r.URL.Path, "/api/workspace/")
	if r.Method == "GET" && p == "state" {
		s.mu.Lock()
		defer s.mu.Unlock()
		writeJSON(w, 200, M{"data": s.d, "options": s.options, "simulation": true, "identity": "local-demo"})
		return
	}
	if r.Method != "POST" {
		fail(w, 405, "Phương thức không hỗ trợ")
		return
	}
	if o := r.Header.Get("Origin"); o != "" && o != "http://"+r.Host {
		fail(w, 403, "Cross-origin writes refused")
		return
	}
	var b M
	r.Body = http.MaxBytesReader(w, r.Body, 512<<10)
	if e := json.NewDecoder(r.Body).Decode(&b); e != nil || b == nil {
		fail(w, 400, "JSON không hợp lệ")
		return
	}
	if p == "collect" {
		id := str(b["id"])
		if e := s.runCollection(id, true); e != nil {
			fail(w, 409, e.Error())
			return
		}
		writeJSON(w, 200, M{"ok": true})
		return
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	before := s.snapshot()
	var result any
	var status int
	var e error
	switch p {
	case "resource":
		result, status, e = s.resourceOp(str(b["operation"]), b)
	case "channel":
		result, status, e = s.channelOp(b)
	case "verify":
		result, status, e = s.verifyOp(b)
	default:
		fail(w, 404, "Không tìm thấy API")
		return
	}
	if e != nil {
		s.d = before
		if result != nil {
			m := obj(result)
			m["detail"] = e.Error()
			writeJSON(w, status, m)
		} else {
			fail(w, status, e.Error())
		}
		return
	}
	if p == "resource" && str(b["operation"]) == "validate" {
		writeJSON(w, status, result)
		return
	}
	if e = s.commit(before); e != nil {
		fail(w, 500, "Không lưu được phiên bản")
		return
	}
	writeJSON(w, status, result)
}

type WorkspaceV3 struct {
	core  *Core
	store *WorkspaceStore
}

func (v *WorkspaceV3) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	host, _, _ := net.SplitHostPort(r.Host)
	if host != "127.0.0.1" && host != "localhost" {
		fail(w, 403, "Loopback only")
		return
	}
	if strings.HasPrefix(r.URL.Path, "/api/workspace/") {
		v.store.serve(w, r)
		return
	}
	v.core.ServeHTTP(w, r)
}
func legacyCoreV3Main() {
	root, e := os.Getwd()
	if e != nil {
		log.Fatal(e)
	}
	v, e := load(root, App{"vigil", 18792, "vigil/clients/web/build"})
	if e != nil {
		log.Fatal(e)
	}
	a, e := load(root, App{"autopilot", 18792, "autopilot/ui/dist-capabilities"})
	if e != nil {
		log.Fatal(e)
	}
	core := newCore(v, a)
	sort.SliceStable(core.Cases, func(i, j int) bool { return core.Cases[i].ID < core.Cases[j].ID })
	core.syncProjections()
	store, e := newWorkspaceStore(filepath.Join(root, "data", "workspace-v3.json"), core)
	if e != nil {
		log.Fatal(e)
	}
	go store.scheduler()
	server := &http.Server{Addr: "127.0.0.1:18792", Handler: &WorkspaceV3{core, store}, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 15 * time.Second, WriteTimeout: 25 * time.Second, IdleTimeout: 45 * time.Second}
	log.Print("LAWVN Core V3 - loopback simulation")
	log.Fatal(server.ListenAndServe())
}
