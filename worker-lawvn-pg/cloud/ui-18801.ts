// Joins the unchanged 18801 UI to this product. Real-data calls go to the product; pages, guide and SOC sample
// data come from the unchanged 18801 program (service binding online, http://127.0.0.1 in local tests).
// A visitor holds two cookies with the same role: lawvn_phase2 (product) and lawvn_demo_v1 (18801 pages).
export interface UiEnv { ASSETS?: {fetch(req: Request): Promise<Response>}; UI_VARIANT?: string; UI18801?: {fetch(req: Request): Promise<Response>}; UI18801_URL?: string; PUBLIC_ORIGINS?: string }
const REAL = /^(?:\/workspace)?\/api\/(?:v2\/.*|chat|escalate|escalations\/[^/]+|review\/cases|lawcases(?:\/[^/]+)?|workspace\/(?:state|resource)|auth\/(?:me|refresh|logout|login|session|role))$/
const SESSION = /^(?:\/workspace)?\/api\/demo\/session$/
const LOGOUT = /^(?:\/workspace)?\/api\/auth\/logout$/
const DEMO = 'lawvn_demo_v1'
const json = (status: number, detail: string) => new Response(JSON.stringify({detail}), {status, headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store'}})
const secure = (c: string) => /;\s*secure/i.test(c) ? c : c + '; Secure'

async function ui(req: Request, env: UiEnv, body: BodyInit | null): Promise<Response> {
 const base = new URL(env.UI18801_URL || ''), from = new URL(req.url), headers = new Headers(req.headers)
 const demo = new RegExp(`(?:^|;\\s*)(${DEMO}=[^;]+)`).exec(req.headers.get('cookie') || '')?.[1]
 headers.delete('cookie'); headers.delete('host'); headers.delete('x-setup-token')
 if (demo) headers.set('cookie', demo) // the product's own session never leaves this Worker
 if (headers.has('origin')) headers.set('origin', base.origin) // the caller has already checked the real origin
 const out = new Request(new URL(from.pathname + from.search, base), {method: req.method, headers, body, redirect: 'manual'})
 const res = await (base.hostname === '127.0.0.1' ? fetch(out) : env.UI18801!.fetch(out))
 const copy = new Response(res.body, res), cookies = copy.headers.getSetCookie()
 copy.headers.delete('set-cookie')
 for (const c of cookies) copy.headers.append('set-cookie', secure(c))
 return copy
}

export async function handleUi18801(req: Request, env: UiEnv, p: string, product: (req: Request) => Promise<Response>): Promise<Response> {
 if (p === '/healthz' || p.startsWith('/internal/')) return product(req)
 const read = req.method === 'GET' || req.method === 'HEAD'
 if (!read && ![new URL(req.url).origin, ...(env.PUBLIC_ORIGINS || '').split(',').filter(Boolean)].includes(req.headers.get('origin') || '')) return json(403, 'Same-origin request required')
 if (SESSION.test(p)) {
  const body = read ? null : await req.arrayBuffer()
  if (body && body.byteLength > 1024) return json(413, 'Request too large')
  // Both sides must agree on the role; otherwise the UI sees no session and asks for the role again.
  const page = await ui(req, env, body)
  if (!page.ok) return page
  const pageRole = (await page.json() as {role?: string}).role
  const real = await product(new Request(req.url, {method: req.method, headers: req.headers, body}))
  if (!real.ok) return real
  const text = await real.text()
  if ((JSON.parse(text) as {role?: string}).role !== pageRole) return json(401, 'No valid demo session')
  const out = new Response(text, real)
  for (const c of page.headers.getSetCookie()) out.headers.append('set-cookie', c)
  return out
 }
 if (REAL.test(p)) {
  const out = await product(req)
  if (!LOGOUT.test(p) || !out.ok) return out
  const done = new Response(out.body, out)
  done.headers.append('set-cookie', `${DEMO}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0; Secure`)
  return done
 }
 const own = read && env.ASSETS ? /^(?:\/workspace)?\/assets\/([\w.-]+)$/.exec(p) : null
 if (own) {
  const file = await env.ASSETS!.fetch(new Request(new URL('/ui18801/assets/' + own[1], req.url), {method: req.method}))
  if (file.ok) { const out = new Response(file.body, file); out.headers.set('cache-control', 'private, max-age=300'); out.headers.set('x-content-type-options', 'nosniff'); return out }
 }
 const page = await ui(req, env, read ? null : await req.arrayBuffer())
 // The 18801 program still decides who may open a staff page; only the page body is our rebuilt copy.
 if (req.method === 'GET' && env.ASSETS && p.startsWith('/workspace/') && page.status === 200 && (page.headers.get('content-type') || '').startsWith('text/html')) {
  const html = await env.ASSETS.fetch(new Request(new URL('/ui18801/index.html', req.url)))
  if (html.ok) {
   const headers = new Headers(page.headers)
   for (const h of ['content-length', 'content-encoding', 'etag']) headers.delete(h)
   return new Response((await html.text()).replace('<head>', '<head><base href="/workspace/"><meta name="vigil-base-path" content="/workspace">'), {status: 200, headers})
  }
 }
 return page
}
