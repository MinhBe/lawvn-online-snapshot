import fs from 'node:fs';import {randomBytes} from 'node:crypto'
const base=process.env.LAWVN_BASE,tok=fs.readFileSync(process.env.LAWVN_TOKEN_FILE,'utf8').trim().split('=').pop(),pw=randomBytes(16).toString('hex'),T='qa-'+randomBytes(4).toString('hex'),ck={}
async function q(w,m,p,b,h={}){const r=await fetch(base+p,{method:m,headers:{...(m==='GET'?{}:{origin:base,'content-type':'application/json'}),...(ck[w]?{cookie:ck[w]}:{}),...h},...(m==='GET'?{}:{body:JSON.stringify(b)})});const s=r.headers.get('set-cookie');if(s)ck[w]=s.split(';')[0];return {s:r.status,v:await r.json()}}
console.log('provision',(await q('x','POST','/internal/setup/provision',{tenantId:T,username:'qa-admin',displayName:'QA',password:pw},{'x-setup-token':tok})).s)
await q('m','POST','/api/auth/login',{tenantId:T,username:'qa-admin',password:pw})
console.log('user',(await q('m','POST','/api/v2/admin/users',{username:'qa-cust',password:pw,displayName:'QA c',department:'customer',specializations:[],roles:['customer']})).s)
await q('c','POST','/api/auth/login',{tenantId:T,username:'qa-cust',password:pw})
for(const question of ['Người lao động được nghỉ thai sản bao lâu?','Công ty bị phạt thế nào nếu không ký hợp đồng lao động bằng văn bản?','Cách nấu phở bò ngon?']){
 const s=await q('c','GET','/api/v2/retrieval?corpus=legal&limit=5&q='+encodeURIComponent(question));console.log('\nQ',question,'| retrieval',s.s,s.v.method,(s.v.items||[]).map(x=>x.provisionRef+' '+x.title.slice(0,50)).join(' || '))
 const t=Date.now(),a=await q('c','POST','/api/chat',{corpus:'legal',question,confirmed:true});console.log('chat',a.s,Date.now()-t,'ms',JSON.stringify({status:a.v.status,detail:a.v.detail,answer:a.v.answer,cites:(a.v.citations||[]).map(x=>x.provisionRef+' '+x.title.slice(0,60)),receipt:a.v.receipt}))
}
console.log('security corpus denied',(await q('c','POST','/api/chat',{corpus:'security',question:'CVE',confirmed:true})).s)
