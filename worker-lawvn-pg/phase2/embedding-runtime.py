"""Offline ONNX inference. Public corpus only for indexing, query stays on machine."""
import sys,json,hashlib,sqlite3,time,pathlib,os,math
import numpy as np
from tokenizers import Tokenizer
import onnxruntime as ort
ROOT=pathlib.Path(os.environ.get("LAWVN_E5_DIR",r"E:\LawVN-Lab\models\semantic-e5-small"))
MODEL_SHA="f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193"
TOK_SHA="0b44a9d7b51c3c62626640cda0e2c2f70fdacdc25bbbd68038369d14ebdf4c39"
VERSION="multilingual-e5-small:q8:"+MODEL_SHA[:12]+":"+TOK_SHA[:12]+":mean-prefix-256-v1"
def sha(p):
 h=hashlib.sha256()
 with p.open("rb") as f:
  for b in iter(lambda:f.read(1024*1024),b""):h.update(b)
 return h.hexdigest()
class E5:
 def __init__(self):
  assert sha(ROOT/"model.onnx")==MODEL_SHA and sha(ROOT/"tokenizer.json")==TOK_SHA
  self.tok=Tokenizer.from_file(str(ROOT/"tokenizer.json"))
  self.tok.enable_truncation(max_length=256)
  self.tok.enable_padding(pad_id=1,pad_token="<pad>")
  o=ort.SessionOptions();o.intra_op_num_threads=4;o.inter_op_num_threads=1
  self.s=ort.InferenceSession(str(ROOT/"model.onnx"),sess_options=o,providers=["CPUExecutionProvider"])
 def embed(self,values,prefix):
  enc=self.tok.encode_batch([prefix+": "+v for v in values])
  ids=np.asarray([e.ids for e in enc],dtype=np.int64)
  mask=np.asarray([e.attention_mask for e in enc],dtype=np.int64)
  feed={"input_ids":ids,"attention_mask":mask,"token_type_ids":np.zeros_like(ids)}
  out=self.s.run(None,{i.name:feed[i.name] for i in self.s.get_inputs()})[0]
  assert out.ndim==3 and out.shape[-1]==384
  v=(out*mask[...,None]).sum(axis=1)/mask.sum(axis=1)[:,None]
  v=v/np.linalg.norm(v,axis=1,keepdims=True)
  assert np.isfinite(v).all()
  return v.astype("<f4")
def build(db_path,report):
 start=time.perf_counter(); e=E5()
 db=sqlite3.connect(db_path)
 db.execute("PRAGMA foreign_keys=ON");db.execute("PRAGMA journal_mode=WAL")
 db.execute("""CREATE TABLE IF NOT EXISTS public_chunk_embeddings(
 chunk_id TEXT PRIMARY KEY REFERENCES public_corpus_chunks(id),model_version TEXT NOT NULL,
 content_sha256 TEXT NOT NULL,dim INTEGER NOT NULL CHECK(dim=384),
 vector BLOB NOT NULL CHECK(length(vector)=1536),created_at TEXT NOT NULL)""")
 db.commit()
 rows=db.execute("""SELECT c.id,p.title,c.provision_ref,c.content,c.content_sha256 FROM public_corpus_chunks c
 JOIN public_corpus_documents p ON p.id=c.document_id
 LEFT JOIN public_chunk_embeddings e ON e.chunk_id=c.id AND e.model_version=? AND e.content_sha256=c.content_sha256
 WHERE e.chunk_id IS NULL ORDER BY length(c.content),c.id""",(VERSION,)).fetchall()
 n=len(rows);print("INDEX_START",n,VERSION,flush=True)
 import datetime
 for i in range(0,n,16):
  batch=rows[i:i+16]
  v=e.embed([r[1]+"\n"+r[2]+"\n"+r[3] for r in batch],"passage")
  with db:
   db.executemany("INSERT OR REPLACE INTO public_chunk_embeddings VALUES(?,?,?,?,?,?)",[(r[0],VERSION,r[4],384,x.tobytes(),datetime.datetime.now(datetime.timezone.utc).isoformat()) for r,x in zip(batch,v)])
  if i==0 or (i+16)%256==0:print("INDEX",min(i+16,n),"/",n,"seconds",round(time.perf_counter()-start,2),flush=True)
 counts=dict(db.execute("""SELECT p.corpus,count(*) FROM public_chunk_embeddings e JOIN public_corpus_chunks c ON c.id=e.chunk_id JOIN public_corpus_documents p ON p.id=c.document_id WHERE e.model_version=? AND e.content_sha256=c.content_sha256 GROUP BY p.corpus""",(VERSION,)))
 assert counts=={"legal":2223,"security":1814},counts
 assert db.execute("pragma quick_check").fetchone()[0]=="ok"
 db.execute("PRAGMA wal_checkpoint(TRUNCATE)");db.close()
 r={"model":VERSION,"model_sha256":MODEL_SHA,"tokenizer_sha256":TOK_SHA,"dim":384,"max_tokens":256,"counts":counts,"elapsed_s":round(time.perf_counter()-start,2),"new_vectors":n,"device":"CPUExecutionProvider","db_bytes":pathlib.Path(db_path).stat().st_size}
 pathlib.Path(report).write_text(json.dumps(r,indent=2),encoding="utf8");print("INDEX_DONE",json.dumps(r),flush=True)
RERANK_SHA="912fc1215c2dbff6499700534bd8d31253af01573861abbfc43afd1fab6cce5d"
RERANK_TOK_SHA="8bf8afbfd11306bd872018c53bfdf2e160a56f8edbcf49933324404791c148d3"
RERANK_VERSION="bge-reranker-v2-m3:q8:"+RERANK_SHA[:12]+":max256"
class Reranker:
 def __init__(self):
  root=pathlib.Path(os.environ["LAWVN_RERANK_DIR"])
  assert sha(root/"model.onnx")==RERANK_SHA and sha(root/"tokenizer.json")==RERANK_TOK_SHA
  self.tok=Tokenizer.from_file(str(root/"tokenizer.json"))
  self.tok.enable_truncation(max_length=256)
  self.tok.enable_padding(pad_id=1,pad_token="<pad>")
  o=ort.SessionOptions();o.intra_op_num_threads=4;o.inter_op_num_threads=1
  self.s=ort.InferenceSession(str(root/"model.onnx"),sess_options=o,providers=["CPUExecutionProvider"])
 def score(self,q,passages):
  scores=[]
  for i in range(0,len(passages),4):
   enc=self.tok.encode_batch([(q,x) for x in passages[i:i+4]])
   ids=np.asarray([e.ids for e in enc],dtype=np.int64);mask=np.asarray([e.attention_mask for e in enc],dtype=np.int64)
   feed={"input_ids":ids,"attention_mask":mask,"token_type_ids":np.zeros_like(ids)}
   v=self.s.run(None,{i.name:feed[i.name] for i in self.s.get_inputs()})[0].reshape(-1)
   assert len(v)==len(enc) and np.isfinite(v).all()
   scores.extend(v.astype(float).tolist())
  return scores
def serve():
 e=E5();rr=None
 print(json.dumps({"ready":True,"model":VERSION}),flush=True)
 for l in sys.stdin:
  r={}
  try:
   r=json.loads(l);q=r["query"]
   if not isinstance(q,str) or not q.strip() or len(q)>4000:raise ValueError("invalid query")
   if r.get("op","embed")=="embed":
    v=e.embed([q],"query")[0]
    res={"vector":v.tolist(),"model":VERSION}
   elif r.get("op")=="rerank":
    docs=r.get("passages")
    if not isinstance(docs,list) or not 1<=len(docs)<=24 or any(not isinstance(x,str) or len(x)>12000 for x in docs):raise ValueError("invalid passages")
    if rr is None:rr=Reranker()
    res={"scores":rr.score(q,docs),"model":RERANK_VERSION}
   else:raise ValueError("invalid operation")
   print(json.dumps({"id":r["id"],**res},separators=(",",":")),flush=True)
  except Exception as exc:print(json.dumps({"id":r.get("id"),"error":type(exc).__name__}),flush=True)
if __name__=="__main__":
 if sys.argv[1]=="build":build(sys.argv[2],sys.argv[3])
 elif sys.argv[1]=="serve":serve()
 else:raise SystemExit("bad command")
