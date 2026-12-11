// Direct role selection for the public demo: no password screen, the product's own role grid opens first.
// Every visitor shares one tenant holding one account per role. These accounts have no usable password,
// and tenants created through setup are never reachable from here.
import type {DatabaseSync} from 'node:sqlite'
import {createHash, randomBytes} from 'node:crypto'
import {ROLES, role, type Actor, type Role} from '../phase2/contracts.ts'

const TENANT = 'demo-public', SESSION_MS = 8 * 3600 * 1000
const NAMES: Record<Role, [string, string]> = {
 customer: ['Khách demo', 'customer'], lawyer: ['Luật sư demo 1', 'legal'], admin: ['Quản lý demo', 'management'],
 audit: ['Kiểm thử demo', 'audit'], soc: ['SOC demo', 'soc'], dev: ['Dữ liệu demo', 'data'],
}
const sha = (s: string) => createHash('sha256').update(s).digest('hex')
const userId = (r: Role) => TENANT + '-' + r

export const isDemo = (a: Actor | null) => a?.tenantId === TENANT
export const allRoles = () => [...ROLES]
export const parseRole = role

// Re-run on every entry so that a visitor acting as manager cannot lock a role for the next visitor.
const EXTRA_LAWYERS: [string, string][] = [['2', 'Luật sư demo 2'], ['3', 'Luật sư demo 3']]
function ensure(db: DatabaseSync, r: Role, id = userId(r), name = NAMES[r][0]) {
 const at = new Date().toISOString(), dept = NAMES[r][1]
 const specs = r === 'lawyer' ? '["insurance","maternity","labor"]' : '[]'
 db.prepare('INSERT OR IGNORE INTO tenants(id,name) VALUES(?,?)').run(TENANT, 'Demo')
 db.prepare(`INSERT INTO users(id,tenant_id,username,display_name,department,specializations,password_hash,created_at) VALUES(?,?,?,?,?,?,?,?)
  ON CONFLICT(id) DO UPDATE SET disabled=0,display_name=excluded.display_name,department=excluded.department,specializations=excluded.specializations`).run(id, TENANT, id, name, dept, specs, '!no-password', at)
 db.prepare('DELETE FROM user_roles WHERE user_id=? AND role<>?').run(id, r)
 db.prepare('INSERT OR IGNORE INTO user_roles VALUES(?,?)').run(id, r)
}
export const demoLawyers = (db: DatabaseSync) => db.prepare("SELECT u.id,u.display_name AS name FROM users u JOIN user_roles g ON g.user_id=u.id WHERE u.tenant_id=? AND g.role='lawyer' AND u.disabled=0 ORDER BY u.id").all(TENANT) as {id: string; name: string}[]
export function enter(db: DatabaseSync, r: Role, cookie: string, as = userId(r)): string {
 for (const x of ROLES) ensure(db, x)
 for (const [n, name] of EXTRA_LAWYERS) ensure(db, 'lawyer', userId('lawyer') + '-' + n, name)
 const old = cookie.match(/(?:^|;\s*)lawvn_phase2=([a-f0-9]{64})(?:;|$)/)?.[1], token = randomBytes(32).toString('hex')
 if (old) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(sha(old))
 db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(Date.now())
 db.prepare('INSERT INTO sessions(token_hash,user_id,active_role,expires_at,created_at) VALUES(?,?,?,?,?)').run(sha(token), as, r, Date.now() + SESSION_MS, new Date().toISOString())
 return 'lawvn_phase2=' + token + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + SESSION_MS / 1000
}
