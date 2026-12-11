import {openDatabase,createLawvnServer} from '../server.ts'
import {provisionLocalAdmin} from '../auth.ts'
import {randomBytes} from 'node:crypto'
import {spawn} from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {once} from 'node:events'
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'lawvn-p2-browser-'))
const report=process.env.LAWVN_BROWSER_REPORT||path.resolve('phase2-browser-e2e.json')
const results=[],errors=[]
let db,server,chrome,socket,base
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function poll(fn,ms=10000){const end=Date.now()+ms;let err;while(Date.now()<end){try{const x=await fn();if(x)return x}catch(e){err=e}await sleep(100)}throw Error('wait timeout'+(err?' '+err.message:''))}
function check(name,ok,detail){results.push({name,ok:!!ok,...(detail?{detail}:{})});console.log(ok?'PASS':'FAIL',name);if(!ok)throw Error(name)}
async function request(p,method='GET',body,cookie){const r=await fetch(base+p,{method,headers:{...(cookie?{cookie}:{}),...(method!=='GET'?{origin:base,'content-type':'application/json'}:{})},...(method!=='GET'?{body:JSON.stringify(body)}:{})});if(!r.ok)throw Error('HTTP '+r.status+' '+p);return {data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]}}
let seq=0;const pending=new Map()
function cdp(method,params={}){return new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP '+method+' timeout'))},12000);pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}))})}
async function ev(expression){const x=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(x.exceptionDetails)throw Error('Evaluation exception');return x.result?.value}
async function navigate(p){await cdp('Page.navigate',{url:base+p});await poll(()=>ev("document.readyState==='complete'&&!!document.getElementById('onboarding')"))}
async function visible(sel){return ev("!!document.querySelector("+JSON.stringify(sel)+") && !!document.querySelector("+JSON.stringify(sel)+").getClientRects().length")}
async function waitVisible(sel){await poll(()=>visible(sel))}
async function fill(sel,value){await ev("(()=>{const e=document.querySelector("+JSON.stringify(sel)+");if(!e)throw Error('missing field');if(e.type==='checkbox'){e.checked="+JSON.stringify(!!value)+"}else e.value="+JSON.stringify(value)+";e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return true})()")}
async function submit(sel='form'){await ev("document.querySelector("+JSON.stringify(sel)+").requestSubmit()")}
async function clickText(text,scope='body'){return ev("(()=>{let b=[...document.querySelector("+JSON.stringify(scope)+").querySelectorAll('button')].find(x=>x.textContent.trim()==="+JSON.stringify(text)+"&&x.getClientRects().length);if(!b)return false;b.click();return true})()")}
async function login(name,pass){await navigate('/');await waitVisible('#onboardBody form');await fill('#onboardBody [name=tenantId]','browser-test');await fill('#onboardBody [name=username]',name);await fill('#onboardBody [name=password]',pass);await submit('#onboardBody form');await waitVisible('#app');await poll(()=>ev("document.getElementById('onboarding').classList.contains('hide')"))}
async function logout(){await ev("document.getElementById('accountToggle').click()");if(!await clickText('Đăng xuất','#accountMenu'))throw Error('Logout missing');await waitVisible('#onboardBody form')}
async function go(p){await navigate(p);await waitVisible('#app')}
async function checkText(name,t,scope='body'){check(name,await poll(()=>ev("document.querySelector("+JSON.stringify(scope)+").textContent.includes("+JSON.stringify(t)+")")))}
async function viewport(w,h){await cdp('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false});await sleep(150)}
const pass=randomBytes(20).toString('hex'),secret='BROWSER_SENSOR_'+randomBytes(6).toString('hex')
try{
 if(process.env.LAWVN_CORPUS_QA_DB)fs.copyFileSync(process.env.LAWVN_CORPUS_QA_DB,path.join(tmp,'browser-test.sqlite'));
 db=openDatabase(path.join(tmp,'browser-test.sqlite'));server=createLawvnServer(db);server.listen(0,'127.0.0.1');await once(server,'listening');base='http://127.0.0.1:'+server.address().port
 provisionLocalAdmin(db,{tenantId:'browser-test',username:'manager',displayName:'Browser test manager',password:pass})
 const admin=await request('/api/auth/login','POST',{username:'manager',tenantId:'browser-test',password:pass})
 for(const [name,role,sp] of [['customer','customer',[]],['lawyer','lawyer',['labor']],['soc','soc',[]],['audit','audit',[]],['dev','dev',[]],['staff','lawyer',['labor']]])await request('/api/v2/admin/users','POST',{username:name,displayName:'Browser test '+name,password:pass,department:role,roles:name==='staff'?['lawyer','soc']:[role],specializations:sp},admin.cookie)
 const paths=[process.env.CHROME_PATH,'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe','C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'].filter(Boolean)
 const bin=paths.find(p=>fs.existsSync(p));if(!bin)throw Error('No Chromium binary')
 const profile=path.join(tmp,'profile');fs.mkdirSync(profile)
 chrome=spawn(bin,['--headless=new','--remote-debugging-port=0','--user-data-dir='+profile,'--no-first-run','--disable-background-networking','--disable-sync','--disable-extensions','--disable-default-apps','--no-default-browser-check','--window-size=1440,900','about:blank'],{stdio:'ignore',windowsHide:true})
 const portFile=path.join(profile,'DevToolsActivePort');await poll(()=>fs.existsSync(portFile),15000);const port=Number(fs.readFileSync(portFile,'utf8').split('\n')[0])
 const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();socket=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((res,rej)=>{socket.onopen=res;socket.onerror=rej})
 socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(p){clearTimeout(p.timer);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}}else if(m.method==='Runtime.exceptionThrown'){errors.push(m.params.exceptionDetails?.text||'Browser exception')}}
 await cdp('Runtime.enable');await cdp('Page.enable');await cdp('Network.enable')
 await cdp('Network.setBlockedURLs',{urls:['*://*/*']}).catch(()=>{})
 // Allow local application requests; deny external URLs by request interception.
 await cdp('Network.setBlockedURLs',{urls:[]})
 await cdp('Fetch.enable',{patterns:[{urlPattern:'*'}]})
 const prev=socket.onmessage;socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Fetch.requestPaused'){const x=m.params;const local=x.request.url.startsWith(base+'/')||x.request.url.startsWith('data:')||x.request.url.startsWith('blob:');void cdp(local?'Fetch.continueRequest':'Fetch.failRequest',local?{requestId:x.requestId}:{requestId:x.requestId,errorReason:'BlockedByClient'}).catch(()=>{})}else prev(e)}

 await login('customer',pass)
 check('customer shell',await visible('#chatShell'))
 await go('/customer/?view=research&corpus=security')
 await waitVisible('#workspacePage [name=q]')
 check('customer forced Legal only, no security selector',await ev("!document.querySelector('#workspacePage [name=corpus]')&&document.querySelector('#workspacePage').textContent.includes('Kho truy xuất: Pháp luật')&&!document.querySelector('#workspacePage').textContent.includes('An toàn thông tin')"))
 await fill('#workspacePage [name=q]','Điều 13 Bộ luật Lao động quy định gì về hợp đồng lao động?')
 await submit('#workspacePage form')
 await poll(()=>ev("document.querySelector('#workspacePage').textContent.includes('hybrid-fts5-e5-bge')"),90000)
 check('real hybrid retrieval in browser',await ev("document.querySelector('#workspacePage').textContent.includes('bge-cross-encoder')"))
 check('open exact source chunk',await poll(()=>clickText('Xem tài liệu','#workspacePage')))
 await checkText('direct citation chunk detail','Xem toàn bộ tài liệu','#workspacePage')
 await go('/customer/')
 await waitVisible('#messageInput')
 await fill('#messageInput','Hợp đồng lao động là gì?')
 await ev("document.querySelector('#sendBtn').click()")
 await poll(()=>ev("document.querySelector('#chatFeed').textContent.includes('Trợ lý pháp luật')"),120000)
 check('actual local model displayed as assistant',await ev("document.querySelector('#chatFeed').textContent.includes('Trợ lý pháp luật')"))
 check('model output persisted',db.prepare("SELECT count(*) AS n FROM messages WHERE source_type='model-generated'").get().n===1)
 check('model receipt real',db.prepare("SELECT count(*) AS n FROM model_attempts WHERE status='success' AND input_tokens>0 AND output_tokens>0").get().n===1)
 check('zero uncaught browser exceptions',errors.length===0,errors)
}catch(e){results.push({name:'browser execution',ok:false,detail:e.message});console.log('ERROR',e.message);process.exitCode=1}
finally{
 if(socket)socket.close()
 if(chrome){chrome.kill();await sleep(350)}
 if(server)await new Promise(r=>server.close(r))
 if(db)db.close()
 try{fs.rmSync(tmp,{recursive:true,force:true,maxRetries:4,retryDelay:100})}catch{}
 fs.mkdirSync(path.dirname(report),{recursive:true});fs.writeFileSync(report,JSON.stringify({scope:'isolated Chromium + SQLite test database; actual local Ollama and ONNX inference',pass:results.filter(x=>x.ok).length,fail:results.filter(x=>!x.ok).length,exceptions:errors.length,results},null,2));console.log('SUMMARY',results.filter(x=>x.ok).length,'PASS',results.filter(x=>!x.ok).length,'FAIL')
}
