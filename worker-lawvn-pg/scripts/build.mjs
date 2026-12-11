// Bundles the untouched product (phase2/) with the integration layer (cloud/).
// Files in cloud/overrides replace the same-named product module at bundle time; phase2/ is never edited.
import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
const root = path.resolve(import.meta.dirname, '..'), over = path.join(root, 'cloud/overrides'), prod = path.join(root, 'phase2')
const names = new Set(fs.readdirSync(over))
await build({
 entryPoints: [path.join(root, 'cloud/worker.ts')], outfile: path.join(root, 'dist/worker.js'), bundle: true, format: 'esm', target: 'es2024', platform: 'neutral',
 loader: {'.client.js': 'text'}, external: ['cloudflare:*', 'node:*', 'pg'], inject: [path.join(root, 'cloud/node-globals.ts')], logLevel: 'info',
 plugins: [{name: 'overrides', setup(b) {
  b.onResolve({filter: /^\.{1,2}\//}, a => {
   if (a.path.endsWith('?original')) return {path: path.resolve(a.resolveDir, a.path.slice(0, -9))}
   const base = path.basename(a.path), dir = path.resolve(a.resolveDir, path.dirname(a.path))
   if (dir !== prod && dir !== over) return
   return {path: path.join(names.has(base) ? over : prod, base)}
  })
 }}]
})
