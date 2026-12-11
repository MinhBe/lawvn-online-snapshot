"""Seed public reference data into a running LAWVN cloud instance. Usage: seed.py BASE_URL TOKEN_FILE"""
import json,sqlite3,sys,urllib.request
base,tf=sys.argv[1].rstrip('/'),sys.argv[2]
tok=open(tf,encoding='utf-8-sig').read().strip().split('=')[-1].strip()
src='file:E:/LawVN-Lab/source/lawvn-phase25-unified-20261208/stage.sqlite?mode=ro'
def post(op,body):
    r=urllib.request.Request(base+'/internal/setup/'+op,data=json.dumps(body,ensure_ascii=False).encode(),headers={'content-type':'application/json','x-setup-token':tok,'user-agent':'lawvn-seed/1'})
    with urllib.request.urlopen(r,timeout=120) as x:return json.load(x)
c=sqlite3.connect(src,uri=True)
for t in ['public_corpus_imports','public_corpus_documents','public_corpus_chunks','reference_library','reference_library_versions']:
    rows=c.execute(f'select * from {t}').fetchall();n=0;batch=[];size=0
    def flush():
        global n,batch,size
        if batch:n+=post('seed',{'table':t,'rows':batch})['inserted']
        batch=[];size=0
    for r in rows:
        s=len(json.dumps(r,ensure_ascii=False).encode())
        if batch and (len(batch)>=200 or size+s>700000):flush()
        batch.append(r);size+=s
    flush();print(t,'source',len(rows),'inserted',n,flush=True)
if '--embed' in sys.argv:
    while True:
        r=post('embed',{})
        if r['embedded']%400<40 or not r['done']:print(r,flush=True)
        if not r['done']:break
