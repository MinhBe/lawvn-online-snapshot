import path from 'node:path'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {openDatabase} from './server.ts'
import {installReferenceLibrary} from './reference-library.ts'
const dbPath=process.argv[2]
if(!dbPath||!fs.existsSync(dbPath))throw Error('Explicit existing database path required')
const d=openDatabase(path.resolve(dbPath))
try{console.log(JSON.stringify(installReferenceLibrary(d,fileURLToPath(new URL('./reference-catalog.json',import.meta.url)),'11fbd478de9130a94f6a400132ed3cf7c32ff8311c6d47d73a75fef6d5edc341')));if(d.prepare('PRAGMA quick_check').get()?.quick_check!=='ok'||d.prepare('PRAGMA foreign_key_check').all().length)throw Error('Database integrity failure')}finally{d.close()}
