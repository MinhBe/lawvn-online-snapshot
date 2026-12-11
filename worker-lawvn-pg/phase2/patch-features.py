from pathlib import Path
import json,re,hashlib
S=Path(__file__).resolve().parent.parent
def once(s,a,b):
 assert s.count(a)==1,(a[:100],s.count(a));return s.replace(a,b,1)
def edit(rel,f):
 p=S/rel;old=p.read_text(encoding='utf-8');new=f(old);assert new!=old,rel;p.write_text(new,encoding='utf-8');print('PATCH',rel,flush=True)
def scope(s):
 s=once(s," if(!scope)return {contextStatus:'legacy-unavailable',messages:[]}\n","")
 s=once(s,"return {contextStatus:'confirmed-snapshot',capturedAt:scope.captured_at,messageCount:scope.message_count,messages}","return {contextStatus:scope?'confirmed-snapshot':'legacy-unavailable',capturedAt:scope?.captured_at??null,messageCount:scope?.message_count??0,messages}")
 s=once(s," d.prepare('INSERT OR IGNORE INTO case_context_scope VALUES(?,?,0)').run(caseId,now())\n","")
 return s
edit('phase2/case-scope.ts',scope)
def server(s):
 s=once(s,"import {guideAsset} from './guide.ts'","import {guideAsset} from './guide.ts'\nimport {migrateAttachments,handleAttachments} from './attachments.ts'\nimport {migrateBindings,handleBindings} from './workflow.ts'")
 s=once(s,"['case-scope-r2',migrateCaseScope]]","['case-scope-r2',migrateCaseScope],['attachments-r1',migrateAttachments],['bindings-r1',migrateBindings]]")
 s=once(s,"handleGovernance,handleNotifications,handleIntegration","handleGovernance,handleNotifications,handleAttachments,handleBindings,handleIntegration")
 # Reauthenticate after streaming the body to prevent a role revoked during upload from mutating data.
 s=once(s,"const c:Ctx={db,method,path:p,query:url.searchParams,body,actor,cookie,origin,requestId}","const currentActor=read?actor:authenticate(db,cookie)\n    const c:Ctx={db,method,path:p,query:url.searchParams,body,actor:currentActor,cookie,origin,requestId}")
 s=once(s,"if(!actor)throw new HttpError(401,'Authentication required')","if(!currentActor)throw new HttpError(401,'Authentication required')")
 # Raw path traversal must not be normalized into an approved guide URL.
 s=once(s,"const url=new URL(req.url,origin);let p:string;","const rawPath=req.url.split('?')[0];let decodedPath:string;try{decodedPath=decodeURIComponent(rawPath)}catch{throw new HttpError(400,'Invalid URL encoding')}\n   if(decodedPath.split('/').some(x=>x==='.'||x==='..')||decodedPath.includes('\\\\')||decodedPath.includes('\\0'))throw new HttpError(400,'Invalid path')\n   const url=new URL(req.url,origin);let p:string;")
 return s
edit('phase2/server.ts',server)
def data(s):
 s=once(s,"import {randomUUID,createHash} from 'node:crypto'","import {randomUUID,createHash} from 'node:crypto'\nimport {validateResourceContent} from './workflow.ts'")
 s=once(s,"const content=c.body.content===undefined&&parent?(resView(d,parent,true) as Row).content:str(c.body.content,'content',100000)\n","const content=c.body.content===undefined&&parent?(resView(d,parent,true) as Row).content:str(c.body.content,'content',100000)\n   validateResourceContent(k,content)\n")
 s=once(s,"content=str(c.body.content,'template content',100000),id=randomUUID(),t=now()\n","content=str(c.body.content,'template content',100000),id=randomUUID(),t=now()\n  validateResourceContent(k,content)\n")
 s=once(s,"next=expected+1,t=now()\n","next=expected+1,t=now()\n   validateResourceContent(r.kind,content)\n")
 # Return bounded excerpts in retrieval, no unbounded corpus read into JS.
 s=once(s,'const rows=d.prepare("SELECT * FROM documents WHERE tenant_id=? AND corpus=? AND (?=\'dev\' AND owner_id=? OR classification=\'public-approved\' AND verification_status=\'verified\') AND (instr(lower(title),lower(?))>0 OR instr(lower(content),lower(?))>0) ORDER BY created_at DESC LIMIT 50")','const rows=d.prepare("SELECT id,corpus,title,source_url,substr(content,1,20000) AS content,length(content) AS content_length,classification,verification_status,effective_status,content_sha256,metadata_json,source_type,created_at FROM documents WHERE tenant_id=? AND corpus=? AND (?=\'dev\' AND owner_id=? OR classification=\'public-approved\' AND verification_status=\'verified\') AND (instr(lower(title),lower(?))>0 OR instr(lower(content),lower(?))>0) ORDER BY created_at DESC LIMIT 50")')
 s=once(s,"items:rows.map(r=>docView(r,true)),count:rows.length","items:rows.map(r=>({...docView(r,true),excerptOnly:r.content_length>20000})),count:rows.length")
 # Metadata-only list; no full corpus content transferred into JS.
 s=once(s,'const rows=d.prepare("SELECT * FROM documents WHERE tenant_id=? AND corpus=? AND (?=\'dev\' AND owner_id=? OR classification=\'public-approved\' AND verification_status=\'verified\') ORDER BY created_at DESC LIMIT 500")','const rows=d.prepare("SELECT id,corpus,title,source_url,classification,verification_status,effective_status,content_sha256,metadata_json,source_type,created_at FROM documents WHERE tenant_id=? AND corpus=? AND (?=\'dev\' AND owner_id=? OR classification=\'public-approved\' AND verification_status=\'verified\') ORDER BY created_at DESC LIMIT 500")')
 # Multi-role identities must not use historical traces of a forbidden corpus.
 s=once(s,"FROM retrieval_traces WHERE tenant_id=? AND actor_id=? ORDER BY created_at DESC LIMIT 500').all(a.tenantId,a.userId)","FROM retrieval_traces WHERE tenant_id=? AND actor_id=? AND (?=\\'dev\\' OR corpus=?) ORDER BY created_at DESC LIMIT 500').all(a.tenantId,a.userId,a.role,a.role==='soc'?'security':'legal')")
 return s
edit('phase2/data.ts',data)
def ui(s):
 s=once(s,"const pathIcons:Record<string,string>={","const pathIcons:Record<string,string>={help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.8-12a3 3 0 1 1 4.1 2.7c-.9.4-1.3 1.1-1.3 2.3M12 17h.01',bell:'M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9M10 21h4',")
 s=once(s,"const titleMap:Record<string,string>={","const titleMap:Record<string,string>={notifications:'Thông báo',attachments:'Tài liệu cá nhân',")
 s=once(s,"if(r===session.role){closeMenus();return}","if(r===session.role){location.assign(pathFor(r));return}")
 s=once(s,"account();navigation()\n}","account();navigation();void updateNotificationBadge()\n}")
 # Keep user-visible history management on the same sidebar.
 s=once(s,"for(const c of d.items)n.append(B(c.title,()=>{chatId=c.id;go('chat')},'recent-link'))","""for(const c of d.items){
  const row=N('div','p2-recent-row'),open=B(c.title,()=>{chatId=c.id;go('chat')},'recent-link')
  const edit=B('…',()=>{const p=panel('Quản lý hội thoại',form([{key:'title',label:'Tên hội thoại',value:c.title}],'Đổi tên',async x=>{await api('/api/v2/conversations/'+c.id,'PATCH',x);void render()}),B('Xóa hội thoại',async()=>{if(!confirm('Xóa hội thoại này? Hội thoại đã liên kết CASE không thể xóa.'))return;await api('/api/v2/conversations/'+c.id,'DELETE',{confirmed:true});if(chatId===c.id)chatId='';go('chat')}));el('workspacePage').classList.remove('hide');el('chatShell').classList.add('hide');clear(el('workspacePage')).append(p)},'p2-recent-more')
  edit.setAttribute('aria-label','Quản lý '+c.title);row.append(open,edit);n.append(row)
 }""")
 s=once(s,"Thông tin chỉ được cấp cho luật sư đúng chuyên môn sau khi tiếp nhận thành công.","Nội dung yêu cầu và tối đa 1.000 tin nhắn gần nhất hiện có trong hội thoại chỉ được cấp cho luật sư đúng chuyên môn sau khi tiếp nhận. Tin nhắn phát sinh sau đó không tự động được chia sẻ.")
 s=once(s,"label:'Tôi xác nhận gửi yêu cầu'","label:'Tôi xác nhận gửi yêu cầu và phạm vi hội thoại hiện tại'")
 s=once(s," if(session?.role==='customer')return\n const ev="," if(c.contextStatus==='legacy-unavailable')s.append(notice('Hồ sơ cũ chưa có snapshot hội thoại được cấp phép. Không tự động mở lịch sử hội thoại.'))\n if(c.recipientRole==='lawyer'&&(session?.role==='customer'||session?.role==='lawyer'))await caseFiles(page,id)\n if(session?.role==='customer')return\n const ev=")
 s=once(s,"if(session.role==='customer'&&!['research','contract','draft','calc','watch','mycases','escalate','case'].includes(view))","if(session.role==='customer'&&!['research','contract','draft','calc','watch','mycases','escalate','case','notifications','attachments'].includes(view))")
 s=once(s,"  if(view==='escalate')await escalation(body)","  if(view==='notifications')await notifications(body)\n  else if(view==='attachments')await attachments(body)\n  else if(view==='escalate')await escalation(body)")
 s=once(s," el('themeBtn').onclick=()=>setTheme"," clear(el('systemGuideBtn')).append(icon('help'));el('systemGuideBtn').onclick=()=>location.assign('/hieu-he-thong/?view=execution#/flow-redecision/1')\n clear(el('notificationBtn')).append(icon('bell'));el('notificationBtn').onclick=()=>go('notifications')\n el('themeBtn').onclick=()=>setTheme")
 s=once(s," for(const id of ['attachBtn','toolBtn','micBtn'])"," clear(el('attachBtn')).append(icon('doc'));el('attachBtn').onclick=()=>go('attachments');el('attachBtn').title='Tài liệu cá nhân'\n for(const id of ['toolBtn','micBtn'])")
 s=once(s,"if(!session)return\n const n=++seq;navigation();","if(!session)return\n void updateNotificationBadge()\n const n=++seq;navigation();")
 # Add role-specific actions; keep accepted shell/grid unchanged.
 a="async function status(page:HTMLElement)"
 b="""const notificationLabels:Record<string,string>={CASE_CREATED:'CASE mới',CASE_ASSIGNED:'CASE được phân công',CASE_ACCEPTED:'CASE đã tiếp nhận',CASE_WAITING_REVIEW:'CASE chờ duyệt',CASE_COMPLETED:'CASE hoàn tất',TASK_CREATED:'Yêu cầu nội bộ mới',TASK_APPROVED:'TASK đã được duyệt',TASK_REJECTED:'TASK bị từ chối',GUEST_MESSAGE_SENT:'Có phản hồi từ luật sư'}
async function updateNotificationBadge(){if(!session)return;try{const d=await api('/api/v2/notifications');const b=el('notificationBtn');b.dataset.unread=d.unread?String(d.unread):'';b.setAttribute('aria-label','Thông báo'+(d.unread?' · '+d.unread+' chưa đọc':''))}catch{el('notificationBtn').dataset.unread=''}}
async function notifications(page:HTMLElement){
 const d=await api('/api/v2/notifications'),p=panel('Thông báo',notice('Thông báo từ sự kiện nghiệp vụ đã lưu. Đánh dấu đọc không thay đổi CASE hay TASK.'))
 if(!d.items.length)p.append(empty())
 for(const x of d.items)p.append(record(notificationLabels[x.eventType]||x.eventType,(x.readAt?'Đã đọc':'Chưa đọc')+' · '+new Date(x.createdAt).toLocaleString('vi-VN'),[B('Mở',()=>go(x.objectType==='case'?(session?.role==='customer'?'mycases':'kanban'):'tasks')), ...(!x.readAt?[B('Đánh dấu đã đọc',async()=>{await api('/api/v2/notifications/'+x.id+'/read','POST',{});void render()})]:[])]))
 page.append(p)
}
async function downloadFile(endpoint:string){const x=await api(endpoint),raw=atob(x.base64),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));const url=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));const a=N('a');a.href=url;a.download=x.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function attachments(page:HTMLElement){
 const d=await api('/api/v2/attachments'),p=panel('Tài liệu cá nhân',notice('Tệp riêng tư, chưa xác minh nội dung. Không tự gửi sang Model, RAG hoặc CASE. PDF/DOCX/TXT/MD, tối đa 512 KiB/tệp.'))
 const f=N('input');f.type='file';f.accept='.pdf,.docx,.txt,.md';f.setAttribute('aria-label','Chọn tài liệu')
 p.append(f,B('Tải lên',async()=>{const file=f.files?.[0];if(!file||file.size<1||file.size>d.maxFileBytes)throw Error('Chọn tệp hợp lệ không quá 512 KiB');const b=new Uint8Array(await file.arrayBuffer());let raw='';for(let i=0;i<b.length;i+=8192)raw+=String.fromCharCode(...b.subarray(i,i+8192));await api('/api/v2/attachments','POST',{name:file.name,base64:btoa(raw)});void render()}))
 for(const x of d.items)p.append(record(x.name,x.sizeBytes+' byte · '+x.sha256,[B('Tải xuống',()=>downloadFile('/api/v2/attachments/'+x.id)),B('Xóa',async()=>{if(confirm('Xóa tài liệu chưa liên kết CASE?')){await api('/api/v2/attachments/'+x.id,'DELETE',{confirmed:true});void render()}})]))
 if(!d.items.length)p.append(empty());page.append(p)
}
async function caseFiles(page:HTMLElement,id:string){
 const d=await api('/api/v2/case-files/'+id).catch(()=>null);if(!d)return
 const p=panel('Tài liệu được cấp trong CASE',notice('Chỉ chia sẻ tài liệu đã xác nhận. Không kế thừa quyền khi chuyển tiếp CASE.'))
 for(const x of d.items)p.append(record(x.name,x.sizeBytes+' byte · Chưa xác minh',[B('Tải xuống',()=>downloadFile('/api/v2/case-files/'+id+'/'+x.id))]))
 if(!d.items.length)p.append(empty())
 if(session?.role==='customer'){const own=await api('/api/v2/attachments'),granted=new Set(d.items.map((x:Row)=>x.id));const opts=own.items.filter((x:Row)=>!granted.has(x.id)).map((x:Row)=>[x.id,x.name] as [string,string]);p.append(B('Quản lý tài liệu',()=>go('attachments')));if(opts.length)p.append(form([{key:'attachmentId',label:'Tài liệu',type:'select',options:opts},{key:'confirmed',label:'Xác nhận cấp tài liệu cho luật sư được giao CASE',type:'checkbox'}],'Chia sẻ tài liệu',async x=>{await api('/api/v2/case-files/'+id,'POST',x);void render()}))}
 page.append(p)
}
"""+a
 s=once(s,a,b)
 # Existing agent profile list now offers version-pinned configuration.
 s=once(s,"for(const x of d.items)p.append(record(x.name,x.agent_type+' · v'+x.version+'\\n'+x.instructions));","""for(const x of d.items)p.append(record(x.name,x.agent_type+' · v'+x.version+'\\n'+x.instructions,[B('Gắn tài nguyên',async()=>{const [v,r]=await Promise.all([api('/api/v2/profile-bindings/'+x.id),api('/api/v2/resources')]);const box=panel('Tài nguyên đã gắn · '+x.name,notice('Ghim phiên bản cấu hình; không cấp quyền thực thi.'));const selected=new Map<string,number>(v.items.map((y:Row)=>[y.resourceId,y.resourceVersion]));for(const y of r.items){const l=N('label','p2-binding-option'),ck=N('input');ck.type='checkbox';ck.checked=selected.has(y.id);ck.onchange=()=>ck.checked?selected.set(y.id,y.version):selected.delete(y.id);l.append(ck,N('span','',y.name+' · '+y.kind+' · v'+(selected.get(y.id)??y.version)));box.append(l)}box.append(B('Lưu phiên bản tài nguyên',async()=>{await api('/api/v2/profile-bindings/'+x.id,'PUT',{expectedVersion:v.profileVersion,bindings:[...selected].map(([resourceId,resourceVersion])=>({resourceId,resourceVersion}))});void render()},'p2-btn primary'));page.prepend(box)})]));""")
 # Workflow graph builder creates actual versioned resource, not executable run.
 s=once(s," if(scope==='custom')s.append(form([{key:'name',label:'Tên tài nguyên'}"," if(scope==='custom'&&k==='workflows')s.append(workflowBuilder());\n if(scope==='custom')s.append(form([{key:'name',label:'Tên tài nguyên'}")
 a="async function resources(page:HTMLElement)"
 b="""function workflowBuilder(){
 const p=panel('Thiết kế Workflow',notice('Cấu hình các bước, dependency và tiêu chí; chưa kết nối Runtime.'))
 const steps:Array<{id:string;title:string;instructions:string;dependsOn:string[];criteria:string[]}>=[]
 const list=N('div');const draw=()=>{clear(list);for(const [i,x] of steps.entries())list.append(record(x.id+' · '+x.title,'Dependency: '+(x.dependsOn.join(', ')||'Không')+'\\\\nTiêu chí: '+x.criteria.join('; '),[B('Bỏ bước',()=>{steps.splice(i,1);draw()})]))}
 p.append(list,form([{key:'id',label:'Mã bước (không dấu, không khoảng trắng)'},{key:'title',label:'Tên bước'},{key:'instructions',label:'Hướng dẫn',type:'textarea'},{key:'dependsOn',label:'Mã bước phụ thuộc, cách nhau bởi dấu phẩy',required:false},{key:'criteria',label:'Tiêu chí nghiệm thu, mỗi dòng một tiêu chí',type:'textarea'}],'Thêm bước',async x=>{if(steps.some(y=>y.id===x.id))throw Error('Mã bước đã tồn tại');steps.push({...x,dependsOn:x.dependsOn.split(',').map((y:string)=>y.trim()).filter(Boolean),criteria:x.criteria.split('\\\\n').map((y:string)=>y.trim()).filter(Boolean)});draw()}),form([{key:'name',label:'Tên Workflow'},{key:'description',label:'Mô tả',required:false}],'Lưu Workflow',async x=>{if(!steps.length)throw Error('Chưa có bước');await api('/api/v2/resources','POST',{kind:'workflows',...x,content:JSON.stringify({format:'lawvn-workflow-v1',steps})});void render()}))
 return p
}
"""+a
 s=once(s,a,b)
 # Add authenticated sidebar link without altering top-level frame hierarchy.
 a="navLink('mycases','Hồ sơ của tôi','folder')"
 if a in s:s=s.replace(a,a+",navLink('attachments','Tài liệu cá nhân','doc')",1)
 # Add a guide link in the authenticated and unauthenticated account flows.
 s=once(s,"if(message)n.append(notice(message))","n.append(B('Tìm hiểu về hệ thống Agentic',()=>location.assign('/hieu-he-thong/?view=execution#/flow-redecision/1'),'p2-btn'));if(message)n.append(notice(message))")
 return s
edit('product/src/phase2-ui.ts',ui)
edit('product/phase2.html',lambda s:once(s,'<div class="top-actions"><button class="round-btn" id="themeBtn"','<div class="top-actions"><button type="button" class="round-btn" id="systemGuideBtn" title="Tìm hiểu về hệ thống" aria-label="Tìm hiểu về hệ thống"></button><button type="button" class="round-btn" id="notificationBtn" title="Thông báo" aria-label="Thông báo"></button><button class="round-btn" id="themeBtn"'))
edit('product/components/phase2.css',lambda s:s+'''
/* Phase 2 real-data additions; existing design tokens and role grid retained. */
#notificationBtn{position:relative}
#notificationBtn[data-unread]:not([data-unread=""])::after{content:attr(data-unread);position:absolute;top:-3px;right:-3px;min-width:16px;height:16px;padding:0 3px;border-radius:99px;background:var(--text,#171717);color:var(--bg,#fff);font-size:10px;line-height:16px}
.p2-recent-row{display:flex;align-items:center;min-width:0;gap:3px}
.p2-recent-row .recent-link{flex:1;min-width:0;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
.p2-recent-more{border:0;background:transparent;color:inherit;border-radius:7px;width:28px;min-height:28px;cursor:pointer}
.p2-binding-option{display:flex;align-items:center;gap:8px;padding:8px;overflow-wrap:anywhere}
''')
print('FEATURES_PATCHED',flush=True)
