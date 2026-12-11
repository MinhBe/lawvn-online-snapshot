package main

import (
	"io/fs"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"time"
)

func main() {
	port := 18801
	if raw := os.Getenv("LAWVN_PREVIEW_PORT"); raw != "" {
		v, e := strconv.Atoi(raw)
		if e != nil || v < 1024 || v > 65535 {
			log.Fatal("Invalid preview port")
		}
		port = v
	}

	root, err := os.Getwd()
	if err != nil {
		log.Fatal(err)
	}
	v, err := load(root, App{"vigil", port, "vigil/clients/web/build"})
	if err != nil {
		log.Fatal(err)
	}
	a, err := load(root, App{"autopilot", port, "autopilot/ui/dist-capabilities"})
	if err != nil {
		log.Fatal(err)
	}
	core := newCore(v, a)
	sort.SliceStable(core.Cases, func(i, j int) bool { return core.Cases[i].ID < core.Cases[j].ID })
	core.syncProjections()
	if err = os.MkdirAll(filepath.Join(root, "data"), 0700); err != nil {
		log.Fatal(err)
	}
	store, err := newWorkspaceStore(filepath.Join(root, "data", "component-demo-v2-vibe.json"), core)
	if err != nil {
		log.Fatal(err)
	}
	// Do not start store.scheduler(): no network collection in this preview.
	sign, err := newDemoSigner()
	if err != nil {
		log.Fatal(err)
	}
	product, err := os.OpenRoot(filepath.Join(root, "..", "product"))
	if err != nil {
		log.Fatal(err)
	}
	defer product.Close()
	var guideFS fs.FS
	guidePath := filepath.Join(root, "..", "explainer", "hieu-he-thong")
	if info, e := os.Lstat(guidePath); e == nil && info.IsDir() && info.Mode()&os.ModeSymlink == 0 {
		if explain, e := os.OpenRoot(guidePath); e == nil {
			defer explain.Close()
			guideFS = explain.FS()
		}
	}
	if guideFS == nil {
		log.Print("Guide unavailable; Product remains available")
	}
	g := &productGateway{port: port, sessions: sign, core: &WorkspaceV3{core, store}, product: product.FS(), coreWeb: v.root.FS(), explainer: guideFS}
	server := &http.Server{Addr: "127.0.0.1:" + strconv.Itoa(port), Handler: g, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 15 * time.Second, WriteTimeout: 30 * time.Second, IdleTimeout: 45 * time.Second}
	log.Printf("LAWVN component preview 127.0.0.1:%d; isolated synthetic state; no live SOC, no live Legal RAG/model", port)
	log.Fatal(server.ListenAndServe())
}
