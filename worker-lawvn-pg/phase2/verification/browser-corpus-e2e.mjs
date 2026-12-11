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
 check('no legacy renderer script',await ev("!Array.from(document.scripts).some(s=>/product-renderers|product-presentation/.test(s.src))"))
 check('customer role menu only granted role',await ev("(()=>{document.querySelector('#accountToggle').click();let t=document.querySelector('#accountMenu').textContent;document.querySelector('#accountToggle').click();return !t.includes('SOC')&&!t.includes('Quản lý')&&t.includes('Khách')})()"))
 await ev("document.querySelector('#systemGuideBtn').click()")
 await poll(()=>ev("location.pathname==='/hieu-he-thong/'&&document.querySelector('#guide-role-trigger')?.textContent.includes('Khách')"),15000)
 check('same-origin real authenticated guide',await ev("location.hash==='#/flow-redecision/1'"))
 await ev("document.querySelector('#guide-role-trigger').click()")
 check('guide unauthorized roles disabled',await ev("(()=>{let bs=[...document.querySelectorAll('#guide-role-popover [data-role-choice]')];return bs.length===6&&bs.filter(b=>!b.disabled).map(b=>b.dataset.roleChoice).join()==='customer'})()"))
 await ev("document.querySelector('#guide-role-popover [data-role-choice=customer]').click()")
 await waitVisible('#chatShell')
 check('guide returns to authorized customer',await ev("location.pathname==='/customer/'"))
 await ev("document.querySelector('#attachBtn').click()");await waitVisible('#workspacePage input[type=file]')
 await ev("(()=>{let f=document.querySelector('#workspacePage input[type=file]'),d=new DataTransfer();d.items.add(new File(['Actual browser file'],'browser-evidence.txt',{type:'text/plain'}));f.files=d.files;f.dispatchEvent(new Event('change'));return true})()")
 check('actual file upload action',await clickText('Tải lên','#workspacePage'));await checkText('file stored in UI','browser-evidence.txt','#workspacePage')
 await go('/customer/')
 if(process.env.LAWVN_CORPUS_QA_DB){
  await go('/customer/?view=research');await waitVisible('#workspacePage [name=q]');await fill('#workspacePage [name=q]','hop dong lao dong');await submit('#workspacePage form');await checkText('real legal reference rendered','STAGING_NOT_GOLD_APPROVED','#workspacePage');check('open actual reference detail',await poll(()=>clickText('Xem tài liệu','#workspacePage')));await checkText('actual legal parent and chunk data','Mã gốc:','#workspacePage');await go('/customer/')
 }
 await fill('#messageInput',secret);await ev("document.querySelector('#sendBtn').click()");await checkText('actual customer message rendered',secret,'#chatFeed')
 await fill('#messageInput','/luatsu');await ev("document.querySelector('#sendBtn').click()");await waitVisible('#workspacePage form')
 await fill('#workspacePage [name=specialization]','labor');await fill('#workspacePage [name=title]','Browser test case');await fill('#workspacePage [name=content]',secret);await fill('#workspacePage [name=confirmed]',true);await submit('#workspacePage form');await checkText('customer escalation visible','Browser test case','#workspacePage')
 check('open own CASE',await poll(()=>clickText('Mở hồ sơ','#workspacePage')))
 await waitVisible('#workspacePage [name=attachmentId]');await fill('#workspacePage [name=confirmed]',true);await submit('#workspacePage form')
 await checkText('customer grants file from UI','browser-evidence.txt','#workspacePage')
 const customer=await request('/api/auth/login','POST',{tenantId:'browser-test',username:'customer',password:pass});const list=(await request('/api/v2/cases','GET',undefined,customer.cookie)).data
 const id=list.items[0].id
 await logout();await login('manager',pass);await waitVisible('.p2-kanban')
 check('manager Sensor no raw customer content',await ev("!document.body.textContent.includes("+JSON.stringify(secret)+")"))
 await go('/workspace/employees');await checkText('manager employees actual list','Browser test lawyer','#workspacePage')
 await go('/workspace/allocations');await checkText('Manager allocation UI describes actual enforcement boundary','Ngân sách và lịch điều phối đầy đủ chưa thực thi','#workspacePage')
 await logout();await login('lawyer',pass);await waitVisible('.p2-kanban');check('lawyer preaccept no raw context',await ev("!document.body.textContent.includes("+JSON.stringify(secret)+")"))
 check('accept button available',await poll(()=>clickText('Tiếp nhận','#workspacePage')))
 await checkText('lawyer accepted context rendered',secret,'#workspacePage')
 await checkText('assigned lawyer sees granted file','browser-evidence.txt','#workspacePage')
 await waitVisible('#workspacePage [name=title]')
 check('case detail actual ID route',await ev("location.search.includes("+JSON.stringify(id)+")"))
 await fill('#workspacePage [name=title]','Browser evidence');await fill('#workspacePage [name=content]','Observed by browser test');await submit('#workspacePage form');await checkText('manual evidence visible','Browser evidence','#workspacePage')
 await logout();await login('soc',pass);await checkText('SOC disconnected gateway','Chưa kết nối','#workspacePage')
 if(process.env.LAWVN_CORPUS_QA_DB){
  await go('/workspace/retrieval?corpus=security');await waitVisible('#workspacePage [name=q]');const id=db.prepare("SELECT external_id FROM public_corpus_documents WHERE corpus='security' ORDER BY external_id LIMIT 1").get().external_id;await fill('#workspacePage [name=q]',id);await submit('#workspacePage form');await checkText('actual CISA record rendered',id,'#workspacePage');await checkText('actual CISA provenance rendered','CISA_KEV_SOURCE','#workspacePage')
 }
 await go('/workspace/investigations');await waitVisible('#workspacePage [name=hypothesis]');await fill('#workspacePage [name=title]','Browser investigation');await fill('#workspacePage [name=scope]','Manual test scope');await submit('#workspacePage form');await checkText('SOC manual investigation actual save','Browser investigation','#workspacePage')
 await logout();await login('audit',pass);await waitVisible('#workspacePage [name=authorization]');check('audit assessment manual form',true)
 await logout();await login('dev',pass);await waitVisible('#workspacePage [name=sourceUrl]');check('data document ingestion form',true)
 if(process.env.LAWVN_CORPUS_QA_DB){
  await checkText('data view displays real legal corpus totals','163 tài liệu · 2223 đoạn','#workspacePage');check('data corpus switch',await clickText('Security RAG','#workspacePage'));await checkText('data view displays real security corpus totals','1814 tài liệu · 1814 đoạn','#workspacePage')
 }
 await go('/workspace/resources?kind=skills&scope=custom');await waitVisible('#workspacePage form');await fill('#workspacePage [name=name]','Browser skill');await fill('#workspacePage [name=content]','Manual configuration');await submit('#workspacePage form');await checkText('resource persistence via UI','Browser skill','#workspacePage')
 await go('/workspace/resources?kind=workflows&scope=custom');await waitVisible('#workspacePage [name=id]')
 await fill('#workspacePage [name=id]','first');await fill('#workspacePage [name=title]','Review');await fill('#workspacePage [name=instructions]','Review input');await fill('#workspacePage [name=criteria]','Input accepted');await submit('#workspacePage form');await checkText('manual workflow step added','first','#workspacePage')
 await fill('#workspacePage [name=name]','Browser workflow');await submit('#workspacePage form:nth-of-type(2)');await checkText('manual DAG persisted','Browser workflow','#workspacePage')
 await go('/workspace/access');await checkText('Data department access UI','Read-only','#workspacePage')
 await go('/workspace/memory');await waitVisible('#workspacePage form');await fill('#workspacePage [name=title]','Browser memory');await fill('#workspacePage [name=content]','Private manual memory');await submit('#workspacePage form');await checkText('Personal memory actual save','Browser memory','#workspacePage')
 await logout();await login('staff',pass);await waitVisible('.p2-kanban');await ev("document.querySelector('#accountToggle').click()");check('granted multi-role switch visible',await ev("document.querySelector('#accountMenu').textContent.includes('SOC')"));check('open authorized role grid',await clickText('Chọn vai trò','#accountMenu'));await waitVisible('#onboardRoles');check('grid six role labels and authorized only',await ev("(()=>{const b=[...document.querySelectorAll('#onboardRoles button')];return b.map(e=>e.textContent.trim()).join('|')==='Khách|Luật sư|Quản lý|Kiểm thử|SOC|Dữ liệu'&&b.filter(e=>!e.disabled).map(e=>e.dataset.role).join('|')==='lawyer|soc'})()"));for(const [w,h] of [[1440,900],[390,844],[844,390]]){await viewport(w,h);check('authorized grid '+w+'x'+h,await ev("(()=>{const r=[...document.querySelectorAll('#onboardRoles button')].map(e=>e.getBoundingClientRect());return r.length===6&&r.every(e=>Math.abs(e.width-e.height)<1&&e.left>=0&&e.right<=innerWidth+1)&&r[0].top===r[2].top&&r[3].top===r[5].top&&r[0].top<r[3].top})()"))};check('switch granted SOC role',await clickText('SOC','#onboardRoles'));await checkText('granted switch navigates SOC','SOC Gateway','#workspacePage')
 await ev("document.querySelector('#notificationBtn').click()");await waitVisible('#workspacePage');await checkText('notification view','Thông báo','#workspacePage')
 await go('/workspace/alerts')
 for(const [w,h] of [[1440,900],[844,390],[390,844],[320,640]]){
  await viewport(w,h)
  if(w<=840)await ev("if(!document.querySelector('#sidebar').classList.contains('mobile-open'))document.querySelector('#mobileMenuBtn').click()")
  const g=await ev("(()=>{let a=document.querySelector('#accountToggle').getBoundingClientRect(),m=document.querySelector('#main').getBoundingClientRect();return {vw:innerWidth,vh:innerHeight,scroll:document.documentElement.scrollWidth,footer:a.bottom,footerTop:a.top,main:m.right}})()")
  check('responsive '+w+'x'+h,g.scroll<=g.vw+2&&g.footer<=h+1&&g.footerTop>=0&&g.main<=w+2,g)
  if(w<=840)await ev("document.querySelector('#drawerBackdrop').click()")
 }
 check('zero uncaught browser exceptions',errors.length===0,{count:errors.length})
}catch(e){results.push({name:'browser execution',ok:false,detail:e.message});console.log('ERROR',e.message);process.exitCode=1}
finally{
 if(socket)socket.close()
 if(chrome){chrome.kill();await sleep(350)}
 if(server)await new Promise(r=>server.close(r))
 if(db)db.close()
 try{fs.rmSync(tmp,{recursive:true,force:true,maxRetries:4,retryDelay:100})}catch{}
 fs.mkdirSync(path.dirname(report),{recursive:true});fs.writeFileSync(report,JSON.stringify({scope:'isolated Chromium + SQLite test database; no live provider',pass:results.filter(x=>x.ok).length,fail:results.filter(x=>!x.ok).length,exceptions:errors.length,results},null,2));console.log('SUMMARY',results.filter(x=>x.ok).length,'PASS',results.filter(x=>!x.ok).length,'FAIL')
}
