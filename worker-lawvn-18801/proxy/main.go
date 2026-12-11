// Public door for the unchanged 18801 program: it only answers on loopback with its own Host and Origin,
// so this forwards requests from the Worker with those two headers translated.
package main

import (
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
	"os"
	"os/exec"
	"strings"
)

func main() {
	app := exec.Command("/app/lawvn")
	app.Dir, app.Stdout, app.Stderr = "/app/core", os.Stdout, os.Stderr
	if err := app.Start(); err != nil {
		log.Fatal(err)
	}
	go func() { log.Fatal("app stopped: ", app.Wait()) }()
	const local = "127.0.0.1:18801"
	allowed := strings.Split(os.Getenv("PUBLIC_ORIGINS"), ",")
	p := &httputil.ReverseProxy{Rewrite: func(r *httputil.ProxyRequest) {
		r.SetURL(&url.URL{Scheme: "http", Host: local})
		r.Out.Host = local
		if o := r.In.Header.Get("Origin"); o != "" {
			for _, a := range allowed {
				if a != "" && o == a {
					r.Out.Header.Set("Origin", "http://"+local)
				}
			}
		}
	}}
	log.Fatal(http.ListenAndServe(":8080", p))
}
