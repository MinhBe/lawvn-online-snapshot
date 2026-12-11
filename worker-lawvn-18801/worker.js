// Sends every request to one container that runs the unchanged 18801 program.
import {Container, getContainer} from '@cloudflare/containers'
export class Lawvn18801 extends Container {
 defaultPort = 8080
 sleepAfter = '30m'
 enableInternet = false
 envVars = {PUBLIC_ORIGINS: 'https://lawvn-app.vercel.app,https://lawvn-18801.165aminh2001.workers.dev'}
}
export default {
 async fetch(req, env) {
  const res = await getContainer(env.APP, 'primary').fetch(req)
  const out = new Response(res.body, res), cookies = out.headers.getSetCookie()
  out.headers.delete('set-cookie')
  for (const c of cookies) out.headers.append('set-cookie', /;\s*secure/i.test(c) ? c : c + '; Secure')
  return out
 }
}
