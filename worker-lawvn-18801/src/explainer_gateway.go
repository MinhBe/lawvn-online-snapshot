package main

import (
	"io/fs"
	"net/http"
	"strings"
)

// Only the reviewed, namespaced runtime artifacts are served. No source, reports,
// raw lesson directory or rebuild inputs can be retrieved through this route.
var guideFiles = map[string]string{
	"":                                                          "index.html",
	"api/course":                                                "data.json",
	"api/lessons/char-agent-profile":                            "lessons/char-agent-profile.json",
	"api/lessons/char-agentic-core":                             "lessons/char-agentic-core.json",
	"api/lessons/char-audit":                                    "lessons/char-audit.json",
	"api/lessons/char-autonomy":                                 "lessons/char-autonomy.json",
	"api/lessons/char-autopilot":                                "lessons/char-autopilot.json",
	"api/lessons/char-cloud":                                    "lessons/char-cloud.json",
	"api/lessons/char-context":                                  "lessons/char-context.json",
	"api/lessons/char-continuity":                               "lessons/char-continuity.json",
	"api/lessons/char-data":                                     "lessons/char-data.json",
	"api/lessons/char-data-frame":                               "lessons/char-data-frame.json",
	"api/lessons/char-evaluation":                               "lessons/char-evaluation.json",
	"api/lessons/char-evidence":                                 "lessons/char-evidence.json",
	"api/lessons/char-hitl":                                     "lessons/char-hitl.json",
	"api/lessons/char-human-orchestrator":                       "lessons/char-human-orchestrator.json",
	"api/lessons/char-intelligence":                             "lessons/char-intelligence.json",
	"api/lessons/char-lawyer":                                   "lessons/char-lawyer.json",
	"api/lessons/char-learning":                                 "lessons/char-learning.json",
	"api/lessons/char-manager":                                  "lessons/char-manager.json",
	"api/lessons/char-medic":                                    "lessons/char-medic.json",
	"api/lessons/char-observability":                            "lessons/char-observability.json",
	"api/lessons/char-personal-orchestrator":                    "lessons/char-personal-orchestrator.json",
	"api/lessons/char-planning":                                 "lessons/char-planning.json",
	"api/lessons/char-playground":                               "lessons/char-playground.json",
	"api/lessons/char-privacy":                                  "lessons/char-privacy.json",
	"api/lessons/char-scheduler":                                "lessons/char-scheduler.json",
	"api/lessons/char-shared-intelligence":                      "lessons/char-shared-intelligence.json",
	"api/lessons/char-single-worker":                            "lessons/char-single-worker.json",
	"api/lessons/char-skill-library":                            "lessons/char-skill-library.json",
	"api/lessons/char-soc":                                      "lessons/char-soc.json",
	"api/lessons/char-triage":                                   "lessons/char-triage.json",
	"api/lessons/char-work-frame":                               "lessons/char-work-frame.json",
	"api/lessons/char-workflow":                                 "lessons/char-workflow.json",
	"api/lessons/flow-agent-continuity":                         "lessons/flow-agent-continuity.json",
	"api/lessons/flow-assign-work":                              "lessons/flow-assign-work.json",
	"api/lessons/flow-audit-assessment":                         "lessons/flow-audit-assessment.json",
	"api/lessons/flow-autopilot-discovery":                      "lessons/flow-autopilot-discovery.json",
	"api/lessons/flow-best-of-n":                                "lessons/flow-best-of-n.json",
	"api/lessons/flow-blind-synthesis":                          "lessons/flow-blind-synthesis.json",
	"api/lessons/flow-builder-verifier":                         "lessons/flow-builder-verifier.json",
	"api/lessons/flow-case-task":                                "lessons/flow-case-task.json",
	"api/lessons/flow-cloud-execution":                          "lessons/flow-cloud-execution.json",
	"api/lessons/flow-context-injection":                        "lessons/flow-context-injection.json",
	"api/lessons/flow-customer-lawyer":                          "lessons/flow-customer-lawyer.json",
	"api/lessons/flow-customer-privacy":                         "lessons/flow-customer-privacy.json",
	"api/lessons/flow-dependency-resume":                        "lessons/flow-dependency-resume.json",
	"api/lessons/flow-guest-communication":                      "lessons/flow-guest-communication.json",
	"api/lessons/flow-high-risk":                                "lessons/flow-high-risk.json",
	"api/lessons/flow-hypothesis-loop":                          "lessons/flow-hypothesis-loop.json",
	"api/lessons/flow-independent-verification":                 "lessons/flow-independent-verification.json",
	"api/lessons/flow-intelligence-cycle":                       "lessons/flow-intelligence-cycle.json",
	"api/lessons/flow-live-prompt":                              "lessons/flow-live-prompt.json",
	"api/lessons/flow-low-risk":                                 "lessons/flow-low-risk.json",
	"api/lessons/flow-medic":                                    "lessons/flow-medic.json",
	"api/lessons/flow-medium-risk":                              "lessons/flow-medium-risk.json",
	"api/lessons/flow-personal-learning":                        "lessons/flow-personal-learning.json",
	"api/lessons/flow-playground-evals":                         "lessons/flow-playground-evals.json",
	"api/lessons/flow-policy-denial":                            "lessons/flow-policy-denial.json",
	"api/lessons/flow-prompt-generator":                         "lessons/flow-prompt-generator.json",
	"api/lessons/flow-rag-retrieval":                            "lessons/flow-rag-retrieval.json",
	"api/lessons/flow-react":                                    "lessons/flow-react.json",
	"api/lessons/flow-redecision":                               "lessons/flow-redecision.json",
	"api/lessons/flow-retry-fallback":                           "lessons/flow-retry-fallback.json",
	"api/lessons/flow-root-cause":                               "lessons/flow-root-cause.json",
	"api/lessons/flow-shared-learning":                          "lessons/flow-shared-learning.json",
	"api/lessons/flow-single-agent":                             "lessons/flow-single-agent.json",
	"api/lessons/flow-soc-disconnect":                           "lessons/flow-soc-disconnect.json",
	"api/lessons/flow-soc-investigation":                        "lessons/flow-soc-investigation.json",
	"api/lessons/flow-soc-no-evidence":                          "lessons/flow-soc-no-evidence.json",
	"api/lessons/flow-soc-response":                             "lessons/flow-soc-response.json",
	"api/lessons/flow-split-lanes":                              "lessons/flow-split-lanes.json",
	"api/lessons/flow-triage-correlation":                       "lessons/flow-triage-correlation.json",
	"api/lessons/flow-work-lifecycle":                           "lessons/flow-work-lifecycle.json",
	"api/lessons/flow-worker-scheduling":                        "lessons/flow-worker-scheduling.json",
	"api/lessons/flow-worker-state":                             "lessons/flow-worker-state.json",
	"api/lessons/flow-working-report":                           "lessons/flow-working-report.json",
	"app.js":                                                    "app.js",
	"assets/index-CxX-BAVx.css":                                 "assets/index-CxX-BAVx.css",
	"assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2":  "assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2",
	"assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2":  "assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2",
	"assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2":     "assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2",
	"assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2":     "assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2",
	"assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2":     "assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2",
	"assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2":     "assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2",
	"assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2":     "assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2",
	"assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2":     "assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2",
	"assets/jetbrains-mono-latin-800-normal-D2mQHRMK.woff2":     "assets/jetbrains-mono-latin-800-normal-D2mQHRMK.woff2",
	"assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2": "assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2",
	"assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2": "assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2",
	"assets/lawvn-guide-role.css":                               "assets/lawvn-guide-role.css",
	"bootstrap.js":                                              "bootstrap.js",
	"dom.js":                                                    "dom.js",
	"guide-role.js":                                             "guide-role.js",
	"index.html":                                                "index.html",
	"kit-types.js":                                              "kit-types.js",
	"lesson-ui.js":                                              "lesson-ui.js",
	"pack-runtime.js":                                           "pack-runtime.js",
	"persona-client.js":                                         "persona-client.js",
	"presentation.js":                                           "presentation.js",
	"scene.js":                                                  "scene.js",
	"shell.js":                                                  "shell.js",
	"styles.css":                                                "styles.css",
	"traffic.js":                                                "traffic.js",
	"types.js":                                                  "types.js",
}

func (g *productGateway) serveGuide(w http.ResponseWriter, r *http.Request, rel string) {
	if r.URL.RawPath != "" || r.URL.Opaque != "" {
		http.NotFound(w, r)
		return
	}
	name, ok := guideFiles[rel]
	if !ok {
		http.NotFound(w, r)
		return
	}
	if g.explainer == nil {
		fail(w, 503, "Guide unavailable")
		return
	}
	// Reject symlink or unknown directory entries in every allowlisted path segment.
	dir := "."
	parts := strings.Split(name, "/")
	for i, part := range parts {
		entries, err := fs.ReadDir(g.explainer, dir)
		if err != nil {
			http.NotFound(w, r)
			return
		}
		found := false
		for _, entry := range entries {
			if entry.Name() == part {
				found = entry.Type()&fs.ModeSymlink == 0 && (i == len(parts)-1 && !entry.IsDir() || i < len(parts)-1 && entry.IsDir())
				break
			}
		}
		if !found {
			http.NotFound(w, r)
			return
		}
		if dir == "." {
			dir = part
		} else {
			dir += "/" + part
		}
	}
	w.Header().Set("Cache-Control", "no-store")
	serveFileFS(w, r, g.explainer, name)
}
