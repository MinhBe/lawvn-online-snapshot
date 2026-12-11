package main

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"encoding/xml"
	"fmt"
	"html"
	"io"
	"net"
	"net/http"
	"net/netip"
	"net/url"
	"regexp"
	"strings"
	"time"
)

type Channel struct {
	ID             string
	Name           string
	Topic          string
	Goal           string
	Keywords       string
	URL            string
	Publisher      string
	Method         string
	Filter         string
	Interval       int
	AlertThreshold int
	Enabled        bool
	Version        int
	NextAt         string
	LastAt         string
	History        []M
}
type Brief struct {
	ID               string
	ChannelID        string
	ChannelName      string
	Title            string
	Summary          string
	URL              string
	Publisher        string
	PublishedAt      string
	CollectedAt      string
	Relevance        int
	Verification     string
	VerificationNote string
	Evidence         string
	Hash             string
	PreviousID       string
	Alert            bool
	Method           string
	History          []M
}
type Collection struct {
	ID          string
	ChannelID   string
	ChannelName string
	At          string
	Status      string
	NewItems    int
	Duplicates  int
	Filtered    int
	Error       string
	Manual      bool
	Method      string
}
type Collected struct{ Title, Text, URL, Publisher, PublishedAt, Evidence string }

func (s *WorkspaceStore) channel(id string) *Channel {
	for i := range s.d.Channels {
		if s.d.Channels[i].ID == id {
			return &s.d.Channels[i]
		}
	}
	return nil
}
func publicURL(raw string) (*url.URL, error) {
	u, e := url.Parse(raw)
	if e != nil || u.Scheme != "https" || u.Hostname() == "" || u.User != nil || u.Fragment != "" || (u.Port() != "" && u.Port() != "443") {
		return nil, fmt.Errorf("Chỉ hỗ trợ URL HTTPS công khai, không thông tin đăng nhập hoặc cổng khác 443")
	}
	h := strings.ToLower(strings.TrimSuffix(u.Hostname(), "."))
	if h == "localhost" || !strings.Contains(h, ".") || strings.HasSuffix(h, ".local") || strings.HasSuffix(h, ".internal") || strings.HasSuffix(h, ".localhost") || strings.HasSuffix(h, ".home.arpa") {
		return nil, fmt.Errorf("Nguồn mạng nội bộ bị từ chối")
	}
	if ip, e := netip.ParseAddr(h); e == nil && !safeIP(ip) {
		return nil, fmt.Errorf("Địa chỉ không công khai")
	}
	for k := range u.Query() {
		k = strings.ToLower(k)
		if strings.Contains(k, "token") || strings.Contains(k, "password") || strings.Contains(k, "secret") || k == "key" || k == "api_key" || k == "signature" {
			return nil, fmt.Errorf("URL không được chứa thông tin xác thực")
		}
	}
	return u, nil
}

var reservedPrefixes = []string{"0.0.0.0/8", "10.0.0.0/8", "100.64.0.0/10", "127.0.0.0/8", "169.254.0.0/16", "172.16.0.0/12", "192.0.0.0/24", "192.0.2.0/24", "192.168.0.0/16", "198.18.0.0/15", "198.51.100.0/24", "203.0.113.0/24", "224.0.0.0/4", "240.0.0.0/4", "::/128", "::1/128", "64:ff9b::/96", "64:ff9b:1::/48", "100::/64", "2001::/32", "2001:db8::/32", "2002::/16", "fc00::/7", "fe80::/10", "ff00::/8"}

func safeIP(a netip.Addr) bool {
	a = a.Unmap()
	if !a.IsGlobalUnicast() || a.IsPrivate() || a.IsLoopback() || a.IsLinkLocalUnicast() {
		return false
	}
	for _, r := range reservedPrefixes {
		if netip.MustParsePrefix(r).Contains(a) {
			return false
		}
	}
	return true
}
func fetchPublic(raw string) (string, error) {
	u, e := publicURL(raw)
	if e != nil {
		return "", e
	}
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	addrs, e := net.DefaultResolver.LookupNetIP(ctx, "ip", u.Hostname())
	if e != nil || len(addrs) == 0 {
		return "", fmt.Errorf("Không phân giải được nguồn")
	}
	for _, a := range addrs {
		if !safeIP(a) {
			return "", fmt.Errorf("Nguồn phân giải tới địa chỉ không công khai")
		}
	}
	pin := net.JoinHostPort(addrs[0].Unmap().String(), "443")
	tr := &http.Transport{Proxy: nil, DisableKeepAlives: true, DisableCompression: true, TLSClientConfig: &tls.Config{MinVersion: tls.VersionTLS12, ServerName: u.Hostname()}, DialContext: func(ctx context.Context, network, addr string) (net.Conn, error) {
		return (&net.Dialer{Timeout: 5 * time.Second}).DialContext(ctx, "tcp", pin)
	}}
	defer tr.CloseIdleConnections()
	client := &http.Client{Transport: tr, Timeout: 10 * time.Second, CheckRedirect: func(req *http.Request, via []*http.Request) error { return http.ErrUseLastResponse }}
	req, e := http.NewRequestWithContext(ctx, "GET", u.String(), nil)
	if e != nil {
		return "", e
	}
	req.Header.Set("User-Agent", "LAWVN-Local-Intelligence/1.0")
	req.Header.Set("Accept", "text/html, text/plain, application/rss+xml, application/atom+xml, application/xml, application/json")
	res, e := client.Do(req)
	if e != nil {
		return "", fmt.Errorf("Không truy cập được nguồn HTTPS")
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return "", fmt.Errorf("Nguồn trả HTTP %d; không theo chuyển hướng", res.StatusCode)
	}
	ct := strings.ToLower(res.Header.Get("Content-Type"))
	if ct != "" && !strings.Contains(ct, "text/") && !strings.Contains(ct, "xml") && !strings.Contains(ct, "json") {
		return "", fmt.Errorf("Loại nội dung không hỗ trợ")
	}
	b, e := io.ReadAll(io.LimitReader(res.Body, (128<<10)+1))
	if e != nil {
		return "", e
	}
	if len(b) > 128<<10 {
		return "", fmt.Errorf("Nguồn vượt giới hạn 128 KiB")
	}
	return string(b), nil
}

var tags = regexp.MustCompile("(?s)<[^>]*>")
var scripts = regexp.MustCompile("(?is)<(?:script|style)[^>]*>.*?</(?:script|style)>")
var titleTag = regexp.MustCompile("(?is)<title[^>]*>(.*?)</title>")

func plain(s string) string {
	return strings.Join(strings.Fields(html.UnescapeString(tags.ReplaceAllString(scripts.ReplaceAllString(s, " "), " "))), " ")
}
func shorten(s string, n int) string {
	r := []rune(s)
	if len(r) > n {
		return string(r[:n]) + "…"
	}
	return s
}
func published(s string) string {
	for _, f := range []string{time.RFC3339, time.RFC1123Z, time.RFC1123, time.RFC822Z, "2006-01-02"} {
		if t, e := time.Parse(f, strings.TrimSpace(s)); e == nil {
			return t.UTC().Format(time.RFC3339)
		}
	}
	return ""
}
func validLink(base, raw string) string {
	b, e := url.Parse(base)
	if e != nil {
		return base
	}
	l, e := url.Parse(raw)
	if e != nil {
		return base
	}
	u := b.ResolveReference(l)
	u.Fragment = ""
	if _, e = publicURL(u.String()); e != nil {
		return base
	}
	return u.String()
}

type feedItem struct {
	Title       string `xml:"title"`
	Link        string `xml:"link"`
	Description string `xml:"description"`
	PubDate     string `xml:"pubDate"`
	Inner       string `xml:",innerxml"`
}
type atomLink struct {
	Href string `xml:"href,attr"`
	Rel  string `xml:"rel,attr"`
}
type atomItem struct {
	Title     string     `xml:"title"`
	Links     []atomLink `xml:"link"`
	Summary   string     `xml:"summary"`
	Published string     `xml:"published"`
	Updated   string     `xml:"updated"`
	Inner     string     `xml:",innerxml"`
}

func parsePublic(c Channel, body string) []Collected {
	pub := c.Publisher
	if pub == "" {
		if u, e := url.Parse(c.URL); e == nil {
			pub = u.Hostname()
		}
	}
	var rss struct {
		XMLName xml.Name   `xml:"rss"`
		Title   string     `xml:"channel>title"`
		Items   []feedItem `xml:"channel>item"`
	}
	out := []Collected{}
	if xml.Unmarshal([]byte(body), &rss) == nil && len(rss.Items) > 0 {
		if c.Publisher == "" && rss.Title != "" {
			pub = rss.Title
		}
		for _, i := range rss.Items {
			if len(out) >= 40 {
				break
			}
			out = append(out, Collected{plain(i.Title), plain(i.Description), validLink(c.URL, i.Link), pub, published(i.PubDate), i.Inner})
		}
		return out
	}
	var atom struct {
		XMLName xml.Name   `xml:"feed"`
		Title   string     `xml:"title"`
		Items   []atomItem `xml:"entry"`
	}
	if xml.Unmarshal([]byte(body), &atom) == nil && len(atom.Items) > 0 {
		if c.Publisher == "" && atom.Title != "" {
			pub = atom.Title
		}
		for _, i := range atom.Items {
			if len(out) >= 40 {
				break
			}
			link := c.URL
			for _, l := range i.Links {
				if l.Rel == "" || l.Rel == "alternate" {
					link = validLink(c.URL, l.Href)
					break
				}
			}
			date := i.Published
			if date == "" {
				date = i.Updated
			}
			out = append(out, Collected{plain(i.Title), plain(i.Summary), link, pub, published(date), i.Inner})
		}
		return out
	}
	title := c.Name
	if m := titleTag.FindStringSubmatch(body); len(m) > 1 {
		title = plain(m[1])
	}
	return []Collected{{title, plain(body), c.URL, pub, "", body}}
}
func collectChannel(c Channel) ([]Collected, error) {
	if c.Method == "fixture" {
		slot := time.Now().UTC().Truncate(time.Duration(c.Interval) * time.Minute)
		content := "Bản tin mô phỏng: " + c.Topic + ". Mục tiêu: " + c.Goal + ". Chu kỳ " + slot.Format(time.RFC3339) + ". Không phải dữ liệu công bố thực tế."
		return []Collected{{"Cập nhật mô phỏng - " + c.Name, content, c.URL, c.Publisher, "", content}}, nil
	}
	if c.Method != "public-https" {
		return nil, fmt.Errorf("Phương thức chưa hỗ trợ")
	}
	body, e := fetchPublic(c.URL)
	if e != nil {
		return nil, e
	}
	return parsePublic(c, body), nil
}
func (s *WorkspaceStore) channelOp(b M) (any, int, error) {
	var c Channel
	raw, e := json.Marshal(b["channel"])
	if e != nil || json.Unmarshal(raw, &c) != nil {
		return nil, 400, fmt.Errorf("Cấu hình kênh không hợp lệ")
	}
	c.Name = strings.TrimSpace(c.Name)
	c.URL = strings.TrimSpace(c.URL)
	if c.Name == "" || len([]rune(c.Name)) > 120 || c.Topic == "" || c.Goal == "" {
		return nil, 400, fmt.Errorf("Cần tên, chủ đề và mục tiêu")
	}
	if c.Interval < 1 || c.Interval > 43200 || c.AlertThreshold < 0 || c.AlertThreshold > 100 {
		return nil, 400, fmt.Errorf("Chu kỳ 1–43200 phút; ngưỡng 0–100")
	}
	if c.Method != "fixture" && c.Method != "public-https" {
		return nil, 400, fmt.Errorf("Phương thức không hỗ trợ")
	}
	if _, e = publicURL(c.URL); e != nil {
		return nil, 400, e
	}
	if c.Method == "public-https" && b["publicAuthorized"] != true {
		return nil, 400, fmt.Errorf("Xác nhận nguồn công khai hoặc đã được cấp quyền")
	}
	old := s.channel(c.ID)
	if old == nil && c.ID != "" {
		return nil, 404, fmt.Errorf("Không tìm thấy kênh")
	}
	if old == nil {
		if len(s.d.Channels) >= 40 {
			return nil, 409, fmt.Errorf("Đã đạt giới hạn kênh")
		}
		c.ID = s.next("channel")
		c.Version = 1
		c.History = []M{}
		c.LastAt = ""
	} else {
		if s.collecting[c.ID] {
			return nil, 409, fmt.Errorf("Kênh đang thu thập")
		}
		if c.Version != old.Version {
			return nil, 409, fmt.Errorf("Phiên bản kênh đã thay đổi")
		}
		if old.Version >= 200 {
			return nil, 409, fmt.Errorf("Đã đạt giới hạn phiên bản")
		}
		c.Version++
		c.History = old.History
		c.LastAt = old.LastAt
	}
	c.NextAt = time.Now().UTC().Add(time.Duration(c.Interval) * time.Minute).Format(time.RFC3339)
	config := c
	config.History = nil
	c.History = append(c.History, M{"version": c.Version, "at": now(), "config": config})
	if old == nil {
		s.d.Channels = append(s.d.Channels, c)
	} else {
		*old = c
	}
	s.audit("channel-save", c.ID)
	return c, 200, nil
}
func relevance(text, keywords string) int {
	text = strings.ToLower(text)
	keys := []string{}
	for _, k := range strings.FieldsFunc(keywords, func(r rune) bool { return r == ',' || r == ';' || r == '\n' }) {
		k = strings.ToLower(strings.TrimSpace(k))
		if k != "" {
			keys = append(keys, k)
		}
	}
	if len(keys) == 0 {
		return -1
	}
	matches := 0
	for _, k := range keys {
		if strings.Contains(text, k) {
			matches++
		}
	}
	return 100 * matches / len(keys)
}
func (s *WorkspaceStore) runCollection(id string, manual bool) error {
	s.mu.Lock()
	p := s.channel(id)
	if p == nil {
		s.mu.Unlock()
		return fmt.Errorf("Không tìm thấy kênh")
	}
	if s.collecting[id] {
		s.mu.Unlock()
		return fmt.Errorf("Kênh đang thu thập")
	}
	if !manual && time.Now().Before(s.blockedUntil[id]) {
		s.mu.Unlock()
		return fmt.Errorf("Tạm dừng do lỗi lưu dữ liệu")
	}
	if !p.Enabled {
		s.mu.Unlock()
		return fmt.Errorf("Kênh đang tắt")
	}
	if len(s.d.Collections) >= 2000 {
		s.mu.Unlock()
		return fmt.Errorf("Đã đạt giới hạn lịch sử; sao lưu dữ liệu trước khi tiếp tục")
	}
	c := *p
	s.collecting[id] = true
	s.mu.Unlock()
	items, e := s.fetch(c)
	s.mu.Lock()
	defer s.mu.Unlock()
	defer delete(s.collecting, id)
	before := s.snapshot()
	p = s.channel(id)
	if p == nil {
		return fmt.Errorf("Kênh không tồn tại")
	}
	run := Collection{ID: s.next("collection"), ChannelID: id, ChannelName: c.Name, At: now(), Status: "ok", Manual: manual, Method: c.Method}
	if e != nil {
		run.Status = "error"
		run.Error = e.Error()
	} else {
		for _, x := range items {
			if c.Filter != "" && !strings.Contains(strings.ToLower(x.Title+" "+x.Text), strings.ToLower(c.Filter)) {
				run.Filtered++
				continue
			}
			hash := digest(x.URL + "\n" + x.Title + "\n" + x.Text + "\n" + x.Evidence)
			var prev string
			dup := false
			for i := len(s.d.Briefs) - 1; i >= 0; i-- {
				b := s.d.Briefs[i]
				if b.ChannelID != id || b.URL != x.URL {
					continue
				}
				prev = b.ID
				dup = b.Hash == hash
				break
			}
			if dup {
				run.Duplicates++
				continue
			}
			if len(s.d.Briefs) >= 500 {
				run.Status = "partial"
				run.Error = "Giới hạn bản tin; không ghi đè bản tin cũ"
				break
			}
			rel := relevance(x.Title+" "+x.Text, c.Keywords)
			alert := rel >= 0 && rel >= c.AlertThreshold
			b := Brief{ID: s.next("brief"), ChannelID: id, ChannelName: c.Name, Title: shorten(x.Title, 240), Summary: shorten(x.Text, 700), URL: x.URL, Publisher: x.Publisher, PublishedAt: x.PublishedAt, CollectedAt: run.At, Relevance: rel, Verification: "unverified", Evidence: x.Evidence, Hash: hash, PreviousID: prev, Alert: alert, Method: c.Method, History: []M{}}
			s.d.Briefs = append(s.d.Briefs, b)
			run.NewItems++
		}
	}
	p.LastAt = run.At
	p.NextAt = time.Now().UTC().Add(time.Duration(c.Interval) * time.Minute).Format(time.RFC3339)
	s.d.Collections = append(s.d.Collections, run)
	s.audit("collect", id)
	if err := s.commit(before); err != nil {
		if s.blockedUntil == nil {
			s.blockedUntil = map[string]time.Time{}
		}
		s.blockedUntil[id] = time.Now().Add(10 * time.Minute)
		return err
	}
	delete(s.blockedUntil, id)
	return nil
}
func (s *WorkspaceStore) verifyOp(b M) (any, int, error) {
	id := str(b["id"])
	note := strings.TrimSpace(str(b["note"]))
	if note == "" || len([]rune(note)) > 2000 {
		return nil, 400, fmt.Errorf("Cần ghi chú đối chiếu bằng chứng")
	}
	status := str(b["status"])
	if status != "reviewed" && status != "disputed" && status != "unverified" {
		return nil, 400, fmt.Errorf("Trạng thái không hợp lệ")
	}
	for i := range s.d.Briefs {
		v := &s.d.Briefs[i]
		if v.ID != id {
			continue
		}
		v.History = append(v.History, M{"at": now(), "actor": "local-demo", "previousStatus": v.Verification, "previousNote": v.VerificationNote, "status": status, "note": note})
		v.Verification = status
		v.VerificationNote = note
		s.audit("verify-brief", id)
		return *v, 200, nil
	}
	return nil, 404, fmt.Errorf("Không tìm thấy bản tin")
}
func (s *WorkspaceStore) runDue() {
	s.mu.Lock()
	ids := []string{}
	if len(s.d.Collections) < 2000 {
		for _, c := range s.d.Channels {
			if !c.Enabled || s.collecting[c.ID] || time.Now().Before(s.blockedUntil[c.ID]) {
				continue
			}
			at, e := time.Parse(time.RFC3339, c.NextAt)
			if e == nil && !at.After(time.Now()) {
				ids = append(ids, c.ID)
			}
			if len(ids) >= 4 {
				break
			}
		}
	}
	s.mu.Unlock()
	for _, id := range ids {
		_ = s.runCollection(id, false)
	}
}
func (s *WorkspaceStore) scheduler() {
	t := time.NewTicker(5 * time.Second)
	defer t.Stop()
	for range t.C {
		s.runDue()
	}
}
