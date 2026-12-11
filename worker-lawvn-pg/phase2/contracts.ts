import type { DatabaseSync } from 'node:sqlite'
export type Role='customer'|'lawyer'|'admin'|'soc'|'audit'|'dev'
export const ROLES:readonly Role[]=['customer','lawyer','admin','soc','audit','dev']
export type Actor={userId:string;tenantId:string;username:string;displayName:string;role:Role;roles:Role[];department:string;specializations:string[]}
export type Ctx={db:DatabaseSync;method:string;path:string;query:URLSearchParams;body:Record<string,unknown>;actor:Actor|null;cookie:string;origin:string;requestId:string;signal?:AbortSignal}
export type Reply={status:number;body:unknown;headers?:Record<string,string>}
export class HttpError extends Error {status:number;constructor(status:number,message:string){super(message);this.status=status}}
export function reply(status:number,body:unknown,headers?:Record<string,string>):Reply{return {status,body,...(headers?{headers}:{})}}
export function requireActor(c:Ctx):Actor{if(!c.actor)throw new HttpError(401,'Authentication required');return c.actor}
export function requireRole(c:Ctx,...roles:Role[]):Actor{const a=requireActor(c);if(!roles.includes(a.role))throw new HttpError(403,'Permission denied');return a}
export function str(v:unknown,label:string,max=5000,optional=false):string{if(optional&&(v==null||v===''))return '';if(typeof v!=='string'||!v.trim()||v.length>max)throw new HttpError(422,'Invalid '+label);return v.trim()}
export function tx<T>(db:DatabaseSync,fn:()=>T):T{db.exec('BEGIN IMMEDIATE');try{const x=fn();db.exec('COMMIT');return x}catch(e){db.exec('ROLLBACK');throw e}}
export function now():string{return new Date().toISOString()}
export function role(v:unknown):Role{if(typeof v!=='string'||!ROLES.includes(v as Role))throw new HttpError(422,'Invalid role');return v as Role}
export function safeJson<T>(v:unknown,fallback:T):T{if(typeof v!=='string')return fallback;try{return JSON.parse(v) as T}catch{return fallback}}
export function only(body:Record<string,unknown>,keys:string[]){for(const k of Object.keys(body))if(!keys.includes(k))throw new HttpError(422,'Unexpected field '+k)}
