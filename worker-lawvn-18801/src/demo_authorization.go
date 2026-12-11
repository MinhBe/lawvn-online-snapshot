package main

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"strings"
)

// A server-verified demo persona, not a real identity or production RBAC.
// All staff see the same three native frames and synthetic read model.
func demoUser(c demoClaims) M {
	labels := map[DemoRole]string{roleLawyer: "Luật sư", roleAdmin: "Quản lý", roleSOC: "SOC", roleAudit: "Kiểm thử", roleDev: "Dữ liệu"}
	permissions := M{}
	for _, p := range []string{"cases.read", "detections.read", "medic.read", "platform.read", "ai_autonomy.read", "ai_decisions.approve", "agents.read", "workflows.read", "integrations.read", "reports.read", "metrics.read"} {
		permissions[p] = true
	}
	return M{"user_id": c.ID + "-" + string(c.Role), "username": "demo-" + string(c.Role), "email": "demo@localhost", "full_name": labels[c.Role] + " (Demo)", "role_id": "role-demo-" + string(c.Role), "is_active": true, "is_verified": true, "mfa_enabled": false, "last_login": nil, "login_count": 1, "permissions": permissions, "simulation": true}
}

// Rebind simulated actor to the signed role; never trust browser actor as authorization.
// This is a deterministic demo-only state transition, not an executable SOC operation.
func authorizeDemoWrite(w http.ResponseWriter, r *http.Request, p string, role DemoRole) bool {
	if p == "/api/workspace/resource" {
		return true
	}
	if !strings.HasPrefix(p, "/api/lawvn/actions/") && !strings.HasPrefix(p, "/api/lawvn/cases/") {
		return false
	}
	r.Body = http.MaxBytesReader(w, r.Body, 65536)
	var body M
	dec := json.NewDecoder(r.Body)
	if dec.Decode(&body) != nil || body == nil {
		return false
	}
	var extra any
	if dec.Decode(&extra) != io.EOF {
		return false
	}
	op, _ := body["operation"].(string)
	actor := ""
	if strings.HasPrefix(p, "/api/lawvn/actions/") {
		switch op {
		case "analyst-approve":
			if role == roleLawyer || role == roleSOC {
				actor = "analyst"
			}
		case "manager-approve":
			if role == roleAdmin {
				actor = "manager"
			}
		case "specialist-review":
			if role == roleAudit {
				actor = "specialist"
			}
		case "evidence-verify", "verify":
			if role == roleAudit {
				actor = "verifier"
			}
		case "request-evidence", "reject":
			if role == roleLawyer || role == roleSOC {
				actor = "analyst"
			} else if role == roleAdmin {
				actor = "manager"
			}
			// No execute, rollback or policy-run in this internal component gate.
		}
	} else {
		if (role == roleSOC || role == roleLawyer) && (op == "request-evidence" || op == "redecision") {
			actor = "analyst"
		}
	}
	if actor == "" {
		return false
	}
	body["actor"] = actor
	b, err := json.Marshal(body)
	if err != nil {
		return false
	}
	r.Body = io.NopCloser(bytes.NewReader(b))
	r.ContentLength = int64(len(b))
	return true
}
