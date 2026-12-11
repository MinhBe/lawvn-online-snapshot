import type {DatabaseSync} from 'node:sqlite'
import {randomBytes,randomUUID,scryptSync,timingSafeEqual,createHash} from 'node:crypto'
import {HttpError,reply,requireActor,requireRole,str,role,ROLES,only,tx,now,safeJson,type Actor,type Ctx,type Role,type Reply} from './contracts.ts'
type Row=Record<string,any>
const COOKIE='lawvn_phase2', SESSION_MS=8*3600*1000
const hash=(x:string)=>createHash('sha256').update(x).digest('hex')
const dummySalt=Buffer.from('0123456789abcdef0123456789abcdef','hex')
const dummyHash=scryptSync('unavailable-local-account',dummySalt,64)
export function migrateAuth(db:DatabaseSync){
 db.exec(`
 CREATE TABLE IF NOT EXISTS tenants(id TEXT PRIMARY KEY,name TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),username TEXT NOT NULL,display_name TEXT NOT NULL,department TEXT NOT NULL,specializations TEXT NOT NULL,disabled INTEGER NOT NULL DEFAULT 0 CHECK(disabled IN(0,1)),password_hash TEXT NOT NULL,created_at TEXT NOT NULL,last_login TEXT,login_count INTEGER NOT NULL DEFAULT 0,UNIQUE(tenant_id,username));
 CREATE TABLE IF NOT EXISTS user_roles(user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL CHECK(role IN('customer','lawyer','admin','soc','audit','dev')),PRIMARY KEY(user_id,role));
 CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,active_role TEXT NOT NULL,expires_at INTEGER NOT NULL,created_at TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
 CREATE TABLE IF NOT EXISTS login_attempts(key_hash TEXT PRIMARY KEY,failures INTEGER NOT NULL,window_start INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS auth_audit(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT,object_id TEXT,event TEXT NOT NULL,created_at TEXT NOT NULL);
`)
}
function ident(v:unknown,label:string){const x=str(v,label,64).toLowerCase();if(!/^[a-z0-9][a-z0-9._-]{0,63}$/.test(x))throw new HttpError(422,'Invalid '+label);return x}
function password(v:unknown):string{if(typeof v!=='string'||v.length<12||v.length>256)throw new HttpError(422,'Password length must be 12–256 characters');return v}
function encodePassword(p:string){const salt=randomBytes(16);return 'scrypt-v1:'+salt.toString('hex')+':'+scryptSync(p,salt,64).toString('hex')}
function verifyPassword(p:string,stored?:string){
 if(typeof p!=='string'||p.length>256)return false
 const parts=(stored||'').split(':')
 const valid=parts[0]==='scrypt-v1'&&/^[0-9a-f]{32}$/.test(parts[1]||'')&&/^[0-9a-f]{128}$/.test(parts[2]||'')
 const salt=valid?Buffer.from(parts[1],'hex'):dummySalt,target=valid?Buffer.from(parts[2],'hex'):dummyHash
 const equal=timingSafeEqual(scryptSync(p,salt,64),target)
 return valid&&equal
}
function parseRoles(v:unknown,allowAdmin=false):Role[]{
 if(!Array.isArray(v)||!v.length||v.length>ROLES.length)throw new HttpError(422,'At least one valid role required')
 const roles=[...new Set(v.map(role))]
 if(roles.includes('customer')&&roles.length!==1)throw new HttpError(422,'Customer identity cannot mix with staff roles')
 if(!allowAdmin&&roles.includes('admin'))throw new HttpError(403,'Manager grants require local administrator provisioning')
 return roles
}
const specs=['insurance','maternity','labor']
function parseSpecs(v:unknown):string[]{
 if(v===undefined)return []
 if(!Array.isArray(v)||v.length>3||v.some(x=>typeof x!=='string'||!specs.includes(x)))throw new HttpError(422,'Invalid specialization')
 return [...new Set(v as string[])]
}
function grants(db:DatabaseSync,userId:string):Role[]{
 return (db.prepare('SELECT role FROM user_roles WHERE user_id=? ORDER BY role').all(userId) as Row[]).map(x=>x.role as Role)
}
function userActor(db:DatabaseSync,u:Row,active:Role):Actor|null{
 const roles=grants(db,String(u.id))
 if(u.disabled||!roles.includes(active))return null
 return {userId:String(u.id),tenantId:String(u.tenant_id),username:String(u.username),displayName:String(u.display_name),role:active,roles,department:String(u.department),specializations:safeJson<string[]>(u.specializations,[])}
}
function cookieToken(raw:string){const found=raw.split(';').map(x=>x.trim()).filter(x=>x.startsWith(COOKIE+'=')).map(x=>x.slice(COOKIE.length+1));return found.length===1&&/^[a-f0-9]{64}$/.test(found[0])?found[0]:null}
export function authenticate(db:DatabaseSync,cookie:string):Actor|null{
 const token=cookieToken(cookie);if(!token)return null
 const row=db.prepare('SELECT u.*,s.active_role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.disabled=0').get(hash(token),Date.now()) as Row|undefined
 if(!row||!ROLES.includes(row.active_role))return null
 return userActor(db,row,row.active_role)
}
function view(a:Actor){return {userId:a.userId,tenantId:a.tenantId,username:a.username,displayName:a.displayName,role:a.role,roles:a.roles,department:a.department,specializations:a.specializations,mode:'local-operational'}}
function sessionCookie(token:string){return COOKIE+'='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+Math.floor(SESSION_MS/1000)}
function issue(db:DatabaseSync,userId:string,active:Role,previous?:string|null){
 const token=randomBytes(32).toString('hex')
 if(previous)db.prepare('DELETE FROM sessions WHERE token_hash=?').run(hash(previous))
 db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(Date.now())
 db.prepare('INSERT INTO sessions(token_hash,user_id,active_role,expires_at,created_at) VALUES(?,?,?,?,?)').run(hash(token),userId,active,Date.now()+SESSION_MS,now())
 return sessionCookie(token)
}
function audit(db:DatabaseSync,tenant:string,actor:string|null,target:string,event:string){db.prepare('INSERT INTO auth_audit VALUES(?,?,?,?,?,?)').run(randomUUID(),tenant,actor,target,event,now())}
export function provisionLocalAdmin(db:DatabaseSync,input:{tenantId:string,username:string,displayName:string,password:string}):string{
 const tenant=ident(input.tenantId,'tenant'),username=ident(input.username,'username'),displayName=str(input.displayName,'display name',120),pw=encodePassword(password(input.password)),id=randomUUID()
 return tx(db,()=>{
  if(db.prepare('SELECT id FROM tenants WHERE id=?').get(tenant))throw new HttpError(409,'Tenant already provisioned')
  db.prepare('INSERT INTO tenants(id,name) VALUES(?,?)').run(tenant,tenant)
  db.prepare('INSERT INTO users(id,tenant_id,username,display_name,department,specializations,password_hash,created_at) VALUES(?,?,?,?,?,?,?,?)').run(id,tenant,username,displayName,'management','[]',pw,now())
  db.prepare('INSERT INTO user_roles VALUES(?,?)').run(id,'admin');audit(db,tenant,id,id,'local_admin_provisioned')
  return id
 })
}
function adminUser(db:DatabaseSync,r:Row){
 const roles=grants(db,r.id)
 const basic={id:r.id,roles,department:r.department,specializations:safeJson(r.specializations,[]),disabled:!!r.disabled,createdAt:r.created_at}
 return roles.includes('customer')?{...basic,displayName:'Khách hàng',username:null}:{...basic,displayName:r.display_name,username:r.username}
}
function login(c:Ctx):Reply{
 only(c.body,['username','password','tenantId'])
 const username=ident(c.body.username,'username'),pw=typeof c.body.password==='string'?c.body.password:'',tenant=c.body.tenantId?ident(c.body.tenantId,'tenant'):''
 const key=hash(tenant+'|'+username),t=Date.now(),limit=c.db.prepare('SELECT failures,window_start FROM login_attempts WHERE key_hash=?').get(key) as Row|undefined
 if(limit&&t-limit.window_start<900000&&limit.failures>=5)throw new HttpError(429,'Too many sign-in attempts')
 const rows=c.db.prepare('SELECT * FROM users WHERE username=? AND (?=? OR tenant_id=?) LIMIT 2').all(username,tenant,'',tenant) as Row[]
 const u=rows.length===1?rows[0]:undefined
 if(!verifyPassword(pw,u?.password_hash)||!u||u.disabled){
  c.db.prepare('INSERT INTO login_attempts VALUES(?,?,?) ON CONFLICT(key_hash) DO UPDATE SET failures=excluded.failures,window_start=excluded.window_start').run(key,limit&&t-limit.window_start<900000?limit.failures+1:1,limit&&t-limit.window_start<900000?limit.window_start:t)
  throw new HttpError(401,'Invalid credentials')
 }
 const roles=grants(c.db,u.id),active=roles.includes('admin')?'admin':roles[0]
 if(!active)throw new HttpError(403,'No granted role')
 const a=userActor(c.db,u,active);if(!a)throw new HttpError(403,'No active role')
 const cookie=tx(c.db,()=>{c.db.prepare('DELETE FROM login_attempts WHERE key_hash=?').run(key);c.db.prepare('UPDATE users SET last_login=?,login_count=login_count+1 WHERE id=?').run(now(),u.id);audit(c.db,a.tenantId,a.userId,a.userId,'login');return issue(c.db,a.userId,a.role,cookieToken(c.cookie))})
 return reply(200,view(a),{'set-cookie':cookie})
}
export function handleAuth(c:Ctx):Reply|null{
 const p=c.path,m=c.method,d=c.db
 if(p==='/api/demo/session')return reply(410,{detail:'Legacy role selection disabled'})
 if(p==='/api/auth/login'&&m==='POST')return login(c)
 if(p==='/api/auth/session'&&m==='GET')return reply(200,view(requireActor(c)))
 if(p==='/api/auth/me'&&m==='GET'){
  const a=requireActor(c);const r=d.prepare('SELECT last_login,login_count FROM users WHERE id=? AND tenant_id=?').get(a.userId,a.tenantId) as Row
  return reply(200,{user_id:a.userId,full_name:a.displayName,email:'',role_id:'role-'+a.role,is_active:true,is_verified:true,mfa_enabled:false,last_login:r.last_login,login_count:r.login_count,permissions:{},...view(a)})
 }
 if((p==='/api/auth/role'||p==='/api/auth/refresh')&&m==='POST'){
  const a=requireActor(c);only(c.body,p.endsWith('/role')?['role']:[])
  const next=p.endsWith('/role')?role(c.body.role):a.role
  if(!a.roles.includes(next))throw new HttpError(403,'Role has not been granted')
  const cookie=tx(d,()=>{audit(d,a.tenantId,a.userId,a.userId,p.endsWith('/role')?'role_switched':'session_refreshed');return issue(d,a.userId,next,cookieToken(c.cookie))})
  return reply(200,view({...a,role:next}),{'set-cookie':cookie})
 }
 if(p==='/api/auth/logout'&&m==='POST'){
  const a=requireActor(c),t=cookieToken(c.cookie)
  tx(d,()=>{if(t)d.prepare('DELETE FROM sessions WHERE token_hash=?').run(hash(t));audit(d,a.tenantId,a.userId,a.userId,'logout')})
  return reply(200,{success:true},{'set-cookie':COOKIE+'=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0'})
 }
 if(p==='/api/v2/admin/users'&&['GET','POST'].includes(m)){
  const a=requireRole(c,'admin')
  if(m==='GET')return reply(200,{items:(d.prepare('SELECT id,username,display_name,department,specializations,disabled,created_at FROM users WHERE tenant_id=? ORDER BY created_at').all(a.tenantId) as Row[]).map(r=>adminUser(d,r))})
  only(c.body,['username','password','displayName','department','specializations','roles'])
  const username=ident(c.body.username,'username'),pw=encodePassword(password(c.body.password)),name=str(c.body.displayName,'display name',120),roles=parseRoles(c.body.roles),dept=str(c.body.department,'department',80),sp=parseSpecs(c.body.specializations),id=randomUUID()
  if(!roles.includes('lawyer')&&sp.length)throw new HttpError(422,'Legal specialization requires lawyer grant')
  return tx(d,()=>{
   if(d.prepare('SELECT id FROM users WHERE tenant_id=? AND username=?').get(a.tenantId,username))throw new HttpError(409,'Username already exists')
   d.prepare('INSERT INTO users(id,tenant_id,username,display_name,department,specializations,password_hash,created_at) VALUES(?,?,?,?,?,?,?,?)').run(id,a.tenantId,username,name,dept,JSON.stringify(sp),pw,now())
   for(const r of roles)d.prepare('INSERT INTO user_roles VALUES(?,?)').run(id,r)
   audit(d,a.tenantId,a.userId,id,'user_created');return reply(201,{id,roles})
  })
 }
 const match=p.match(/^\/api\/v2\/admin\/users\/([^/]+)$/)
 if(match&&m==='PATCH'){
  const a=requireRole(c,'admin'),id=match[1];only(c.body,['roles','department','specializations','disabled','displayName'])
  if(id===a.userId)throw new HttpError(403,'Cannot change own grants or disable own account')
  const u=d.prepare('SELECT id,department,specializations,disabled,display_name FROM users WHERE id=? AND tenant_id=?').get(id,a.tenantId) as Row|undefined
  if(!u)throw new HttpError(404,'User not found')
  const oldRoles=grants(d,id);if(oldRoles.includes('admin'))throw new HttpError(403,'Manager account changes require local provisioning')
  const roles=c.body.roles===undefined?oldRoles:parseRoles(c.body.roles)
  if(oldRoles.includes('customer')!==roles.includes('customer'))throw new HttpError(403,'Customer/staff identity boundary cannot be changed')
  const sp=c.body.specializations===undefined?safeJson<string[]>(u.specializations,[]):parseSpecs(c.body.specializations)
  if(!roles.includes('lawyer')&&sp.length)throw new HttpError(422,'Legal specialization requires lawyer grant')
  if(c.body.disabled!==undefined&&typeof c.body.disabled!=='boolean')throw new HttpError(422,'Invalid disabled')
  const disabled=c.body.disabled===undefined?u.disabled:(c.body.disabled?1:0),department=c.body.department===undefined?u.department:str(c.body.department,'department',80),name=c.body.displayName===undefined?u.display_name:str(c.body.displayName,'display name',120)
  return tx(d,()=>{
   d.prepare('UPDATE users SET department=?,specializations=?,disabled=?,display_name=? WHERE id=? AND tenant_id=?').run(department,JSON.stringify(sp),disabled,name,id,a.tenantId)
   d.prepare('DELETE FROM user_roles WHERE user_id=?').run(id);for(const r of roles)d.prepare('INSERT INTO user_roles VALUES(?,?)').run(id,r)
   d.prepare('DELETE FROM sessions WHERE user_id=?').run(id);audit(d,a.tenantId,a.userId,id,'access_changed');return reply(200,{id,roles,disabled:!!disabled})
  })
 }
 if(p.startsWith('/api/v2/admin/')&&p!=='/api/v2/admin/audit'&&!/^\/api\/v2\/admin\/agent-allocations(?:\/|$)/.test(p)){requireRole(c,'admin');return reply(503,{status:'disconnected',detail:'Management capability not implemented'})}
 if(p.startsWith('/api/auth/'))return reply(404,{detail:'Authentication route unavailable'})
 return null
}
