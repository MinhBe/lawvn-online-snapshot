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
async function ev(expression){const x=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(x.exceptionDetails)throw Error('Evaluation exception: '+JSON.stringify(x.exceptionDetails)+' expression: '+expression.slice(0,180));return x.result?.value}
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

 await login('manager',pass)
 await go('/workspace/overview');await checkText('manager real overview','Tổng quan hoạt động','#workspacePage');await waitVisible('.p2-runtime-graph')
 check('empty graph no simulated nodes',await ev("document.querySelectorAll('[data-node-id]').length===0"))
 await go('/workspace/core-resources?kind=forms&scope=library');await checkText('manager source form','Biểu mẫu báo cáo','#workspacePage')
 check('reference detail action',await poll(()=>clickText('Chi tiết','#workspacePage')))
 await checkText('reference source provenance','Nguồn và phiên bản','#workspacePage')
 await ev("window.confirm=()=>true")
 check('publish reference form UI',await poll(()=>clickText('Cấp vào thư viện đơn vị','#workspacePage')))
 await poll(()=>db.prepare("SELECT count(*) AS n FROM resources WHERE kind='forms' AND scope='library'").get().n===1)
 check('publication persisted lineage',db.prepare("SELECT count(*) AS n FROM resource_lineage").get().n===1)
 await go('/workspace/core-resources?kind=workflows&scope=library');await waitVisible('.p2-reference-grid .p2-record')
 check('nine upstream workflows UI',await ev("document.querySelectorAll('.p2-reference-grid .p2-record').length===9"))
 await poll(()=>clickText('Chi tiết','#workspacePage'));await checkText('configuration graph distinct from execution','Sơ đồ cấu hình · chưa thực thi','#workspacePage')
 await go('/workspace/cap-standards');await waitVisible('.p2-reference-grid .p2-record')
 check('14 standard references UI',await ev("document.querySelectorAll('.p2-reference-grid .p2-record').length===14"))
 await poll(()=>clickText('Xem controls','#workspacePage'));await checkText('standard provenance displayed','Nguồn và phiên bản','#workspacePage')
 await logout();await login('customer',pass)
 await go('/customer/?view=draft');await poll(()=>clickText('Điền biểu mẫu','#workspacePage'))
 for(const [name,value] of Object.entries({goal:'Browser goal',input:'Input',result:secret,evidence:'Evidence',limitations:'Test only',next_action:'Review'}))await fill('#workspacePage [name='+name+']',value)
 await fill('#workspacePage [name=confirmed]',true);await submit('#workspacePage form');await checkText('generated form UI output',secret,'#workspacePage')
 check('generated form persisted',db.prepare("SELECT count(*) AS n FROM generated_forms").get().n===1)
 await go('/customer/?view=draft');await poll(()=>clickText('Mở văn bản','#workspacePage'));await checkText('saved form reopened after navigation',secret,'#workspacePage')
 await go('/customer/?view=watch');await waitVisible('#workspacePage [name=q]')
 const doc=db.prepare("SELECT title FROM public_corpus_documents WHERE corpus='legal' ORDER BY external_id LIMIT 1").get()
 await fill('#workspacePage [name=q]',doc.title);await submit('#workspacePage form');await poll(()=>clickText('Theo dõi','#workspacePage'))
 await poll(()=>db.prepare('SELECT count(*) AS n FROM legal_watches').get().n===1)
 await poll(()=>clickText('Kiểm tra kho local','#workspacePage'))
 await checkText('actual local watch hash status','unchanged','#workspacePage')
 check('watch two persisted checks',db.prepare('SELECT count(*) AS n FROM legal_watch_checks').get().n===2)
 await go('/customer/?view=contract');await waitVisible('#workspacePage [name=clause]');check('contract form available',await visible('#workspacePage [name=confirmed]'))
 await go('/customer/?view=research&corpus=security');await waitVisible('#workspacePage [name=q]')
 check('customer legal only',await ev("!document.querySelector('#workspacePage [name=corpus]')"))
 const customer=await request('/api/auth/login','POST',{tenantId:'browser-test',username:'customer',password:pass})
 const cv=(await request('/api/v2/conversations','POST',{title:'Browser parity case'},customer.cookie)).data
 await request('/api/v2/conversations/'+cv.id+'/messages','POST',{content:secret},customer.cookie)
 const ca=(await request('/api/v2/customer/escalations','POST',{conversationId:cv.id,title:'Browser parity case',content:secret,specialization:'labor',confirmed:true},customer.cookie)).data
 await go('/customer/?view=mycases');await poll(()=>clickText('Sơ đồ','#workspacePage'));await waitVisible('.p2-graph-svg-node')
 check('customer CASE graph no private evidence',await ev("!document.querySelector('[data-node-id^=\"evidence:\"]')&&!!document.querySelector('[data-node-id^=\"case:\"]')"))
 await logout();await login('manager',pass);await go('/workspace/kanban');await poll(()=>clickText('Phân công','#workspacePage'))
 const lawId=db.prepare("SELECT id FROM users WHERE username='lawyer'").get().id
 await waitVisible('#workspacePage [name=handlerId]');await fill('#workspacePage [name=handlerId]',lawId);await submit('#workspacePage form')
 await poll(()=>db.prepare('SELECT handler_id FROM cases WHERE id=?').get(ca.id).handler_id===lawId)
 check('manager assignment persisted',true)
 await go('/workspace/graph?caseId='+ca.id);await waitVisible('.p2-graph-svg-node');check('manager graph no customer private content',await ev("!document.querySelector('#workspacePage').textContent.includes("+JSON.stringify(secret)+")"))
 await ev("document.querySelector('[data-node-id^=case]').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
 check('manager restricted CASE inspector no detail action',await ev("!document.querySelector('.p2-graph-inspector button')"))
 await logout();await login('lawyer',pass);await go('/workspace/kanban');await poll(()=>clickText('Tiếp nhận','#workspacePage'));await checkText('assigned lawyer reads authorized CASE',secret,'#workspacePage')
 await waitVisible('#workspacePage [name=title]');await fill('#workspacePage [name=title]','Browser parity evidence');await fill('#workspacePage [name=content]','Observed in isolated UI test');await submit('#workspacePage form')
 await checkText('lawyer actual evidence saved','Browser parity evidence','#workspacePage')
 const evidence=db.prepare("SELECT id FROM case_evidence WHERE case_id=?").get(ca.id)
 await go('/workspace/graph?caseId='+ca.id);await waitVisible('.p2-graph-svg-node')
 check('graph CASE evidence actual node',await ev("!!document.querySelector('[data-node-id=\"evidence:"+evidence.id+"\"]')"))
 await ev("document.querySelector('[data-node-id=\"evidence:"+evidence.id+"\"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
 await checkText('graph inspector evidence source table','case_evidence','.p2-graph-inspector')
 await checkText('graph inspector persisted record ID',evidence.id,'.p2-graph-inspector')
 const shots=process.env.LAWVN_PARITY_SHOTS;if(shots){fs.mkdirSync(shots,{recursive:true});fs.writeFileSync(path.join(shots,'lawyer-graph.png'),Buffer.from((await cdp('Page.captureScreenshot',{format:'png'})).data,'base64'))}
 await viewport(390,844)
 check('mobile graph contained scroll',await ev("document.documentElement.scrollWidth<=innerWidth+2&&document.querySelector('.p2-graph-canvas').scrollWidth>=document.querySelector('.p2-graph-canvas').clientWidth"))
 await ev("document.getElementById('themeBtn').click()");check('graph dark mode',await ev("document.documentElement.dataset.theme==='dark'"))
 if(shots)fs.writeFileSync(path.join(shots,'lawyer-graph-mobile-dark.png'),Buffer.from((await cdp('Page.captureScreenshot',{format:'png'})).data,'base64'))
 await viewport(1440,900);await logout();await login('soc',pass);await go('/workspace/cap-alerts');await checkText('SOC gateway honest disconnected','Chưa kết nối','#workspacePage')
 await go('/workspace/graph');await waitVisible('.p2-runtime-graph');check('SOC cannot see assigned legal CASE',await ev("!document.querySelector('[data-node-id=\"case:"+ca.id+"\"]')"))
 await go('/workspace/investigations');await waitVisible('#workspacePage [name=hypothesis]');await fill('#workspacePage [name=title]','Browser parity investigation');await fill('#workspacePage [name=scope]','Isolated QA scope');await submit('#workspacePage form');await checkText('SOC own manual investigation persisted','Browser parity investigation','#workspacePage')
 await logout();await login('audit',pass);await go('/workspace/assessments');await waitVisible('#workspacePage [name=authorization]')
 await fill('#workspacePage [name=title]','Browser parity assessment');await fill('#workspacePage [name=scope]','Local read-only QA');await fill('#workspacePage [name=authorization]','Isolated test authorization');await submit('#workspacePage form')
 await checkText('audit assessment persisted','Browser parity assessment','#workspacePage');await ev("window.confirm=()=>true");await poll(()=>clickText('Kiểm tra integrity local','#workspacePage'))
 await poll(()=>db.prepare('SELECT count(*) AS n FROM local_audit_receipts').get().n===1)
 check('audit local integrity receipt persisted',true)
 await go('/workspace/evals');await checkText('audit receipt history available','Kết quả integrity local','#workspacePage')
 await logout();await login('dev',pass);await go('/workspace/core-resources?kind=skills&scope=library');await waitVisible('.p2-reference-grid .p2-record')
 check('37 upstream skills visible Data role',await ev("document.querySelectorAll('.p2-reference-grid .p2-record').length===37"))
 await poll(()=>clickText('Chi tiết','#workspacePage'));await poll(()=>clickText('Tạo bản tùy chỉnh','#workspacePage'))
 await poll(()=>db.prepare("SELECT count(*) AS n FROM resource_lineage").get().n===2)
 check('Data role clone persisted source lineage',true)
 await go('/workspace/retrieval');await waitVisible('#workspacePage [name=corpus]')
 check('Data corpus selector legal and security',await ev("[...document.querySelector('#workspacePage [name=corpus]').options].map(x=>x.value).sort().join(',')==='legal,security'"))
 check('zero uncaught browser exceptions',errors.length===0,errors)
}catch(e){results.push({name:'browser execution',ok:false,detail:e.message});console.log('ERROR',e.message);process.exitCode=1}
finally{
 if(socket)socket.close()
 if(chrome){chrome.kill();await sleep(350)}
 if(server)await new Promise(r=>server.close(r))
 if(db)db.close()
 try{fs.rmSync(tmp,{recursive:true,force:true,maxRetries:4,retryDelay:100})}catch{}
 fs.mkdirSync(path.dirname(report),{recursive:true});fs.writeFileSync(report,JSON.stringify({scope:'isolated Chromium + SQLite database; six-role parity and persistence',pass:results.filter(x=>x.ok).length,fail:results.filter(x=>!x.ok).length,exceptions:errors.length,results},null,2));console.log('SUMMARY',results.filter(x=>x.ok).length,'PASS',results.filter(x=>!x.ok).length,'FAIL')
}
