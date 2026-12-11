import {openPgClient} from './pg-store.ts'

export type PgVectorEnv = {HYPERDRIVE: {connectionString: string}}
export type VectorHit = {id: string; score: number; contentSha256: string}

const SEARCH = `
 SELECT e.chunk_id AS id, e.content_sha256, 1 - (e.vector OPERATOR(public.<=>) $1::public.vector) AS score
 FROM lawvn_phase25.public_chunk_embeddings e
 JOIN lawvn_phase25.public_corpus_chunks c ON c.id=e.chunk_id AND c.content_sha256=e.content_sha256
 JOIN lawvn_phase25.public_corpus_documents d ON d.id=c.document_id
 WHERE d.corpus=$2 AND e.model_version=$3 AND e.dim=1024
 ORDER BY e.vector OPERATOR(public.<=>) $1::public.vector
 LIMIT $4`

function vectorLiteral(values: ArrayLike<number>): string {
 if (values.length !== 1024) throw new RangeError('Expected a 1024-dimensional vector')
 const vector = values instanceof Float32Array ? values : Float32Array.from(values)
 let nonzero = false
 for (const value of vector) {
  if (!Number.isFinite(value)) throw new RangeError('Expected finite vector components')
  if (value !== 0) nonzero = true
 }
 if (!nonzero) throw new RangeError('Cosine search requires a nonzero vector')
 return `[${vector.join(',')}]`
}

export function createPgVectorStore(env: PgVectorEnv, modelVersion: string, openPg = openPgClient) {
 return {
  async searchVectors(corpus: string, queryVector: ArrayLike<number>, limit: number): Promise<VectorHit[]> {
   if (!Number.isSafeInteger(limit) || limit < 0) throw new RangeError('Expected a nonnegative integer limit')
   if (!limit) return []
   const vector = vectorLiteral(queryVector)
   try {
    const pg = await openPg(env.HYPERDRIVE.connectionString)
    try {
     const {rows} = await pg.query(SEARCH, [vector, corpus, modelVersion, limit])
     return rows.flatMap(({id, score, content_sha256}) => typeof score === 'number' && Number.isFinite(score)
      ? [{id: id as string, score, contentSha256: content_sha256 as string}] : [])
    } finally { await pg.end() }
   } catch { throw new Error('PostgreSQL vector search unavailable') }
  },
 }
}
