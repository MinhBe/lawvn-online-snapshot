// Product contracts are used unchanged; only the transaction primitive maps to Durable Object storage.
import type {DatabaseSync} from 'node:sqlite'
export * from '../../phase2/contracts.ts?original'
export function tx<T>(db:DatabaseSync,fn:()=>T):T{return (db as unknown as {transaction<U>(f:()=>U):U}).transaction(fn)}
