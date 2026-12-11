// Builds the 18801 staff UI (ui18801/, original source plus the "Yêu cầu luật sư" screen) and puts it next to the untouched assets in dist/site.
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
const root = path.resolve(import.meta.dirname, '..'), web = path.join(root, 'ui18801/clients/web'), site = path.join(root, 'dist/site')
const env = {...process.env, VITE_DEV_MODE: 'false', VIGIL_CONTEXT_PATH: '', EXTENSION_CONNECTOR_ALLOWLIST: ''}
execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '--noEmit'], {cwd: web, env, stdio: 'inherit'})
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--mode', 'production', '--logLevel', 'error'], {cwd: web, env, stdio: 'inherit'})
fs.rmSync(site, {recursive: true, force: true})
fs.cpSync(path.join(root, 'assets'), site, {recursive: true})
fs.cpSync(path.join(web, 'build'), path.join(site, 'ui18801'), {recursive: true})
console.log('ui ready', fs.readdirSync(path.join(site, 'ui18801/assets')).length, 'files')
