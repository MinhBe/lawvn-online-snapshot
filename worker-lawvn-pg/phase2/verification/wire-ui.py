import pathlib
r=pathlib.Path.cwd()
p=r/'product/src/phase2-ui.ts'
s=p.read_text(encoding='utf-8')
if 'export {}' not in s:s='export {}\n'+s
s=s.replace("groupOpen=new Set<string>()","groupOpen=new Set<string>(['work-cases','agent-auto','data-cases'])")
s=s.replace("let toast=N('div')","let toast:HTMLElement=N('div')")
s=s.replace('&&c.messages?.length','')
p.write_text(s,encoding='utf-8')
p=r/'product/index.html'
h=p.read_text(encoding='utf-8')
h=h.replace('</head>','<link rel="stylesheet" href="/components/phase2.css">\n</head>')
h=h.replace('<!-- Standalone UX prototype: no account, AI service or audio transcription backend is implied. -->','<!-- LAWVN Phase 2 local operational shell -->')
h=h.replace('<div class="top-actions">','<input type="search" id="p2-command" class="p2-command hide" aria-label="Command" placeholder="/command">\n      <div class="top-actions">')
h=h.replace('<script src="/components/product-presentation.js"></script>','').replace('<script src="/components/product-renderers.js"></script>','<script type="module" src="/components/phase2-ui.js"></script>')
(r/'product/phase2.html').write_text(h,encoding='utf-8')
p=r/'phase2/server.ts'
s=p.read_text(encoding='utf-8')
a=s.index("   if(p==='/'||p==='/customer'")
b=s.index("   // Legacy capability assets",a)
s=s[:a]+'''   if(p==='/'||p==='/customer'||p==='/customer/'){staticFile(res,req,path.join(root,'product'),'phase2.html');return}
   if(p.startsWith('/components/')){
    if(!/^\\/components\\/(?:v55-[a-z-]+\\.css|theme-tokens\\.css|loading\\.css|phase2\\.css|phase2-ui\\.js)$/.test(p))throw new HttpError(404,'Legacy asset disabled')
    staticFile(res,req,path.join(root,'product'),p.slice(1));return
   }
   if(p==='/workspace'){redirect(res,'/workspace/');return}
   if(p.startsWith('/workspace/')){
    if(!actor||actor.role==='customer'){redirect(res,'/');return}
    const rel=p.slice('/workspace/'.length)
    if(rel.includes('.'))throw new HttpError(404,'Asset unavailable')
    staticFile(res,req,path.join(root,'product'),'phase2.html');return
   }
'''+s[b:]
s=s.replace("const url=new URL(req.url,origin);let p=decodeURIComponent(url.pathname)","const url=new URL(req.url,origin);let p:string;try{p=decodeURIComponent(url.pathname)}catch{throw new HttpError(400,'Invalid URL encoding')}")
p.write_text(s,encoding='utf-8')
