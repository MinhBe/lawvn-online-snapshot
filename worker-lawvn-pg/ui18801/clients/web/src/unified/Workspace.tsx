import { useCallback,useEffect,useMemo,useState,type ReactNode } from 'react'
import { Link,useLocation,useNavigate } from 'react-router-dom'
import { RESOURCE_LABELS } from '../shell/navigationSchema'
import './workspace.css'
type Rec=Record<string,unknown>
type Revision={Version:number;At:string;Name:string;Description:string;Content:Rec}
type Resource={ID:string;Kind:string;Scope:string;Name:string;Description:string;Source:string;ParentID:string;ParentVersion:number;Version:number;Content:Rec;History:Revision[]}
type Channel={ID:string;Name:string;Topic:string;Goal:string;Keywords:string;URL:string;Publisher:string;Method:string;Filter:string;Interval:number;AlertThreshold:number;Enabled:boolean;Version:number;NextAt:string;LastAt:string;History:Rec[]}
type Brief={ID:string;ChannelID:string;ChannelName:string;Title:string;Summary:string;URL:string;Publisher:string;PublishedAt:string;CollectedAt:string;Relevance:number;Verification:string;VerificationNote:string;Evidence:string;Hash:string;PreviousID:string;Alert:boolean;Method:string;History:Rec[]}
type Collection={ID:string;ChannelID:string;ChannelName:string;At:string;Status:string;NewItems:number;Duplicates:number;Filtered:number;Error:string;Manual:boolean;Method:string}
type Option={id:string;name:string}
type State={data:{Resources:Resource[];Channels:Channel[];Briefs:Brief[];Collections:Collection[];Audit:Rec[]};options:Record<string,Option[]>;simulation:boolean}
const arr=(x:unknown):string[]=>Array.isArray(x)?x.filter((v):v is string=>typeof v==='string'):[]
const txt=(x:unknown)=>typeof x==='string'?x:''
const date=(v:string)=>v?new Date(v).toLocaleString('vi-VN'):'Chưa có thông tin'
const sourceName=(v:string)=>(({autopilot:'Wazuh Autopilot',vigil:'Vigil',core:'LAWVN',v2:'LAWVN V2',personal:'Cá nhân'} as Record<string,string>)[v]??v)
const ref=(r:Resource)=>r.ID+'@'+r.Version
const verifyLabel=(v:string)=>(({unverified:'Chưa kiểm chứng',reviewed:'Đã đối chiếu thủ công',disputed:'Có nghi vấn'} as Record<string,string>)[v]??v)
const statusLabel=(v:string)=>(({ok:'Thành công',error:'Lỗi',partial:'Một phần'} as Record<string,string>)[v]??v)
const allowedLink=(v:string)=>{try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
function useWorkspace(poll=false){
 const [state,setState]=useState<State>(),[error,setError]=useState(''),[busy,setBusy]=useState(false)
 const refresh=useCallback(async()=>{try{const r=await fetch('/api/workspace/state');if(!r.ok)throw Error('Không tải được dữ liệu');setState(await r.json())}catch(e){setError(String(e))}},[])
 useEffect(()=>{void refresh();if(!poll)return;const t=window.setInterval(()=>void refresh(),5000);return()=>clearInterval(t)},[refresh,poll])
 const post=async(path:string,body:Rec)=>{setBusy(true);setError('');try{const r=await fetch('/api/workspace/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const x=await r.json();if(!r.ok)throw Error([x.detail,...(Array.isArray(x.errors)?x.errors:[])].filter(Boolean).join(' · ')||'Thao tác không thành công');await refresh();return x}catch(e){setError(String(e));return null}finally{setBusy(false)}}
 return{state,error,busy,post,refresh}
}
type WorkspaceHook=ReturnType<typeof useWorkspace>
function Panel({title,sub,children,right}:{title:string;sub?:string;children:ReactNode;right?:ReactNode}){return <section className="law-panel v3-panel"><header><div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>{right}</header><div className="law-panel-body">{children}</div></section>}
function Field({label,children}:{label:string;children:ReactNode}){return <label className="law-field"><span>{label}</span>{children}</label>}
function Input({label,value,onChange,disabled=false}:{label:string;value:string;onChange:(s:string)=>void;disabled?:boolean}){return <Field label={label}><input aria-label={label} value={value} disabled={disabled} onChange={e=>onChange(e.target.value)}/></Field>}
function Area({label,value,onChange,disabled=false,rows=4}:{label:string;value:string;onChange:(s:string)=>void;disabled?:boolean;rows?:number}){return <Field label={label}><textarea aria-label={label} value={value} disabled={disabled} rows={rows} onChange={e=>onChange(e.target.value)}/></Field>}
function ErrorLine({error}:{error:string}){return error?<div role="alert" className="law-error">{error}</div>:null}
function Empty({children}:{children:ReactNode}){return <div className="law-empty">{children}</div>}
function Json({value}:{value:unknown}){return <pre className="law-json">{JSON.stringify(value,null,2)}</pre>}
function SelectRefs({label,values,options,onChange,disabled}:{label:string;values:string[];options:Option[];onChange:(v:string[])=>void;disabled?:boolean}){
 const opts=[...options,...values.filter(v=>!options.some(o=>o.id===v)).map(v=>({id:v,name:v+' (phiên bản cũ)'}))]
 return <Field label={label}><select aria-label={label} multiple size={Math.min(5,Math.max(2,opts.length))} disabled={disabled} value={values} onChange={e=>onChange(Array.from(e.target.selectedOptions).map(x=>x.value))}>{opts.map(o=><option key={o.id} value={o.id}>{o.name}</option>)}</select></Field>
}
type Step={id:string;name:string;agent:string;dependsOn:string[];skills:string[];prompts:string[];model:string;mcp:string[];tools:string[];permissions:string}
type Workflow={goal:string;steps:Step[];references:string[];stop:string;approval:string;output:string;maxSteps:number}
function defaultStep(id:string):Step{return{id,name:'Bước mới',agent:'',dependsOn:[],skills:[],prompts:[],model:'',mcp:[],tools:[],permissions:'read-only'}}
function workflow(c:Rec):Workflow{return{goal:txt(c.goal),steps:Array.isArray(c.steps)?c.steps.map((s:Rec,i:number)=>({...defaultStep('step-'+(i+1)),...s,dependsOn:arr(s.dependsOn),skills:arr(s.skills),prompts:arr(s.prompts),mcp:arr(s.mcp),tools:arr(s.tools)})):[],references:arr(c.references),stop:txt(c.stop),approval:txt(c.approval)||'policy',output:txt(c.output),maxSteps:typeof c.maxSteps==='number'?c.maxSteps:20}}
function WorkflowEditor({content,setContent,readonly,state}:{content:Rec;setContent:(c:Rec)=>void;readonly:boolean;state:State}){
 const c=workflow(content),update=(x:Partial<Workflow>)=>setContent({...content,...c,...x})
 const options=(kind:string)=>state.data.Resources.filter(r=>r.Kind===kind).map(r=>({id:ref(r),name:r.Name+' · v'+r.Version+(r.Scope==='custom'?' · Cá nhân':' · Thư viện')}))
 const resources=state.data.Resources.filter(r=>!['workflows','skills','prompts'].includes(r.Kind)).map(r=>({id:ref(r),name:RESOURCE_LABELS[r.Kind]+' / '+r.Name+' · v'+r.Version}))
 const agents=Array.from(new Map([...(state.options.agents??[]),...(state.options.vigilAgents??[])].map(o=>[o.id,o])).values())
 const changeStep=(id:string,change:Partial<Step>)=>update({steps:c.steps.map(s=>s.id===id?{...s,...change}:s)})
 return <div className="v3-editor">
  <Area label="Mục tiêu công việc" value={c.goal} onChange={goal=>update({goal})} disabled={readonly}/>
  <div className="v3-section-title"><h3>Các bước thực thi</h3>{!readonly&&<button className="btn" onClick={()=>{let n=c.steps.length+1;while(c.steps.some(s=>s.id==='step-'+n))n++;update({steps:[...c.steps,defaultStep('step-'+n)]})}}>Thêm bước</button>}</div>
  <div className="v3-step-list">{c.steps.map((s,i)=><details className="v3-step" key={s.id} open={i===0||undefined}><summary>{i+1}. {s.name||s.id}<small>{s.agent||'Chưa chọn Agent'} · {s.dependsOn.length} phụ thuộc</small></summary><div className="v3-step-body">
   <div className="v3-form-grid"><Input label="Tên bước" value={s.name} onChange={name=>changeStep(s.id,{name})} disabled={readonly}/><Field label="Agent thực thi"><select aria-label="Agent thực thi" value={s.agent} disabled={readonly} onChange={e=>changeStep(s.id,{agent:e.target.value})}><option value="">Chọn Agent</option>{s.agent&&!agents.some(a=>a.id===s.agent)&&<option value={s.agent}>{s.agent}</option>}{agents.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></Field>
   <Field label="Model"><input list="v3-models" value={s.model} onChange={e=>changeStep(s.id,{model:e.target.value})} disabled={readonly}/></Field><datalist id="v3-models">{(state.options.models??[]).map(o=><option key={o.id} value={o.id}>{o.name}</option>)}</datalist>
   <Field label="Quyền sử dụng công cụ"><select value={s.permissions} disabled={readonly} onChange={e=>changeStep(s.id,{permissions:e.target.value})}><option value="read-only">Chỉ đọc</option><option value="policy-gated">Theo chính sách và phê duyệt</option></select></Field>
   <SelectRefs label="Kỹ năng" values={s.skills} options={options('skills')} onChange={skills=>changeStep(s.id,{skills})} disabled={readonly}/><SelectRefs label="Lời nhắc" values={s.prompts} options={options('prompts')} onChange={prompts=>changeStep(s.id,{prompts})} disabled={readonly}/>
   <SelectRefs label="Phụ thuộc bước" values={s.dependsOn} options={c.steps.filter(x=>x.id!==s.id).map(x=>({id:x.id,name:x.name||x.id}))} onChange={dependsOn=>changeStep(s.id,{dependsOn})} disabled={readonly}/>
   <SelectRefs label="Công cụ (tham chiếu)" values={s.tools} options={state.options.tools??[]} onChange={tools=>changeStep(s.id,{tools})} disabled={readonly}/>
   <SelectRefs label="MCP (tham chiếu)" values={s.mcp} options={state.options.mcp??[]} onChange={mcp=>changeStep(s.id,{mcp})} disabled={readonly}/></div>
   {!readonly&&<button className="btn" disabled={c.steps.length<=1} onClick={()=>update({steps:c.steps.filter(x=>x.id!==s.id).map(x=>({...x,dependsOn:x.dependsOn.filter(d=>d!==s.id)}))})}>Xóa bước</button>}
  </div></details>)}</div>
  <SelectRefs label="Tài nguyên liên quan: biểu mẫu, chính sách, kịch bản, tiêu chí và tập kiểm thử" values={c.references} options={resources} onChange={references=>update({references})} disabled={readonly}/>
  <div className="v3-form-grid"><Area label="Điều kiện dừng" value={c.stop} onChange={stop=>update({stop})} disabled={readonly}/><Area label="Định dạng kết quả" value={c.output} onChange={output=>update({output})} disabled={readonly}/><Field label="Giới hạn số bước"><input type="number" min="1" max="1000" value={c.maxSteps} disabled={readonly} onChange={e=>update({maxSteps:Number(e.target.value)})}/></Field><Field label="Yêu cầu phê duyệt"><select value={c.approval} disabled={readonly} onChange={e=>update({approval:e.target.value})}><option value="policy">Theo chính sách hiện hành</option><option value="manual">Phê duyệt thủ công</option><option value="always">Luôn yêu cầu phê duyệt</option></select></Field></div>
  <div className="law-callout">Các lựa chọn ở đây là cấu hình phiên bản, không cấp quyền công cụ thực tế. Việc thực thi vẫn phải đi qua chính sách và cơ chế phê duyệt của Core.</div>
 </div>
}
const legacyResources:Record<string,[string,string][]>={skills:[['/cap-skills','Quản lý kỹ năng tương thích'],['/workflows?tab=skills','Kỹ năng nguồn Vigil']],workflows:[['/workflows','Mô-đun quy trình Vigil'],['/cap-workflows','Mô-đun DAG và lịch chạy']],prompts:[['/soc-library','Kho tài nguyên cũ']],policies:[['/soc-policies','Thiết lập sàng lọc hiện hữu'],['/cap-policy','Giới hạn tự chủ hiện hữu']],playbooks:[['/soc-playbooks','Kịch bản nguồn']],tests:[['/cap-evals','Phiên đánh giá hiện hữu']]}
function ResourceEditor({r,state,store,onSelected}:{r:Resource;state:State;store:WorkspaceHook;onSelected:(id:string)=>void}){
 const [name,setName]=useState(r.Name),[desc,setDesc]=useState(r.Description),[content,setContent]=useState<Rec>(r.Content),[version,setVersion]=useState<number>(r.Version),[validation,setValidation]=useState<string[]|null>(null)
 const isLibrary=r.Scope==='library',historical=version!==r.Version,selectedRevision=r.History.find(h=>h.Version===version),readOnly=isLibrary||historical,c=historical?selectedRevision?.Content??r.Content:content
 const doClone=async()=>{const x=await store.post('resource',{operation:'clone',id:r.ID});if(x)onSelected(x.ID)}
 return <Panel title={historical?selectedRevision?.Name??r.Name:r.Name} sub={sourceName(r.Source)+' · Phiên bản '+r.Version+(r.ParentID?' · Bản sao của '+r.ParentID+' @ '+r.ParentVersion:'')} right={<span className="v3-tag">{isLibrary?'Bản mẫu chỉ đọc':'Tài nguyên cá nhân'}</span>}>
 <div className="law-actions">{isLibrary?<button className="btn primary" disabled={store.busy} onClick={()=>void doClone()}>Sao chép sang Tùy chỉnh</button>:<button className="btn" disabled={store.busy} onClick={()=>void doClone()}>Tạo bản sao</button>}
 {!isLibrary&&!historical&&<button className="btn primary" disabled={store.busy} onClick={()=>void store.post('resource',{operation:'save',id:r.ID,version:r.Version,name,description:desc,content})}>Lưu phiên bản mới</button>}
 {r.Kind==='workflows'&&<button className="btn" disabled={store.busy} onClick={async()=>{const x=await store.post('resource',{operation:'validate',content:c});if(x)setValidation(x.errors??[])}}>Kiểm tra cấu hình</button>}
 {!isLibrary&&historical&&<button className="btn primary" disabled={store.busy} onClick={()=>void store.post('resource',{operation:'restore',id:r.ID,version:r.Version,restoreVersion:version})}>Khôi phục thành phiên bản mới</button>}</div>
 {validation&&<div className="law-callout">{validation.length?'Cấu hình chưa đạt: '+validation.join(' · '):'Cấu trúc hợp lệ. Chưa thực thi hoặc đánh giá bằng mô hình.'}</div>}
 <Input label="Tên tài nguyên" value={historical?selectedRevision?.Name??name:name} onChange={setName} disabled={readOnly}/><Area label="Mô tả" value={historical?selectedRevision?.Description??desc:desc} onChange={setDesc} disabled={readOnly} rows={2}/>
 {r.Kind==='workflows'?<WorkflowEditor content={c} setContent={setContent} readonly={readOnly} state={state}/>:<Area label="Nội dung tài nguyên" value={txt(c.text)} onChange={text=>setContent({...content,text})} disabled={readOnly} rows={12}/>}
 {c.sourceRecord!==undefined&&<details className="v3-source"><summary>Bằng chứng nguồn / cấu hình gốc</summary><Json value={c.sourceRecord}/></details>}
 <h3>Lịch sử phiên bản</h3><div className="v3-version-list">{r.History.slice().reverse().map(h=><button className={'btn '+(h.Version===version?'primary':'')} key={h.Version} onClick={()=>setVersion(h.Version)}>v{h.Version} · {date(h.At)}</button>)}</div>
 </Panel>
}
export function ResourceWorkspace(){
 const store=useWorkspace(),loc=useLocation(),nav=useNavigate(),params=new URLSearchParams(loc.search),kind=RESOURCE_LABELS[params.get('kind')??'']?params.get('kind')!:'skills',scope=params.get('scope')==='custom'?'custom':'library'
 const [query,setQuery]=useState(''),[id,setID]=useState(''),[name,setName]=useState('')
 useEffect(()=>{setID('');setQuery('');setName('')},[kind,scope])
 const state=store.state,rows=useMemo(()=>state?.data.Resources.filter(r=>r.Kind===kind&&r.Scope===scope&&[r.Name,r.Description,r.Source].join(' ').toLowerCase().includes(query.toLowerCase()))??[],[state,kind,scope,query])
 const selected=rows.find(r=>r.ID===id)??rows.find(r=>r.ID===params.get('id'))??rows[0]
 const switchScope=(next:string,selectedId?:string)=>nav('/core-resources?kind='+kind+'&scope='+next+(selectedId?'&id='+encodeURIComponent(selectedId):''))
 const selectCustom=(id:string)=>{setID(id);switchScope('custom',id)}
 if(!state)return <div className="law-page v3-page">{store.error?<ErrorLine error={store.error}/>:<Empty>Đang tải tài nguyên…</Empty>}</div>
 const total=state.data.Resources.filter(r=>r.Kind===kind)
 return <div className="law-page v3-page"><ErrorLine error={store.error}/><div className="v3-page-heading"><div><h1>{RESOURCE_LABELS[kind]} — {scope==='library'?'Thư viện':'Tùy chỉnh'}</h1><p>Một danh mục, bản mẫu dùng chung bất biến và phiên bản cá nhân độc lập.</p></div><div className="law-tabs"><button className={scope==='library'?'active':''} onClick={()=>switchScope('library')}>Thư viện ({total.filter(r=>r.Scope==='library').length})</button><button className={scope==='custom'?'active':''} onClick={()=>switchScope('custom')}>Tùy chỉnh ({total.filter(r=>r.Scope==='custom').length})</button></div></div>
 <div className="law-split v3-split"><Panel title={scope==='library'?'Bản mẫu có sẵn':'Tài nguyên của tôi'} right={<input aria-label="Tìm tài nguyên" placeholder="Tìm theo tên…" value={query} onChange={e=>setQuery(e.target.value)}/>}>
 {scope==='custom'&&<div className="law-flex law-wrap"><input aria-label="Tên tài nguyên mới" placeholder="Tên tài nguyên mới" value={name} onChange={e=>setName(e.target.value)}/><button className="btn primary" disabled={store.busy||!name.trim()} onClick={async()=>{const x=await store.post('resource',{operation:'create',kind,name});if(x){setName('');setID(x.ID)}}}>Tạo mới</button></div>}
 {rows.length?rows.map(r=><button className={'law-list-row '+(selected?.ID===r.ID?'active':'')} key={r.ID} onClick={()=>setID(r.ID)}><div><b>{r.Name}</b><small>{sourceName(r.Source)} · v{r.Version} · {r.Description}</small></div><span className="v3-tag">{r.Scope==='library'?'Mẫu':'Cá nhân'}</span></button>):<Empty>{scope==='custom'?'Chưa có tài nguyên cá nhân. Tạo mới hoặc sao chép từ thư viện.':'Không tìm thấy bản mẫu.'}</Empty>}
 {legacyResources[kind]&&<details className="v3-source"><summary>Chức năng nguồn tương thích</summary><p className="law-sub">Các mô-đun cũ được giữ để xem cấu hình và thao tác hiện hữu. Không đồng bộ tự động với phiên bản cá nhân.</p>{legacyResources[kind].map(([url,label])=><Link key={url} className="v3-link" to={url}>{label}</Link>)}</details>}
 </Panel>{selected?<ResourceEditor key={selected.ID+':'+selected.Version} r={selected} state={state} store={store} onSelected={selectCustom}/>:<Panel title="Chi tiết tài nguyên"><Empty>Chọn tài nguyên để xem nội dung và lịch sử.</Empty></Panel>}</div>
 </div>
}
const blankChannel=():Channel=>({ID:'',Name:'',Topic:'',Goal:'',Keywords:'',URL:'',Publisher:'',Method:'fixture',Filter:'',Interval:60,AlertThreshold:50,Enabled:false,Version:0,NextAt:'',LastAt:'',History:[]})
function ChannelEditor({channel,store,onSaved}:{channel:Channel;store:WorkspaceHook;onSaved:(id:string)=>void}){
 const [c,setC]=useState(channel),[authorized,setAuthorized]=useState(false),set=(x:Partial<Channel>)=>setC(v=>({...v,...x}))
 return <Panel title={channel.ID?'Cấu hình kênh':'Tạo kênh thu thập'} sub={channel.ID?'Phiên bản '+channel.Version:'Nguồn công khai hoặc được cấp quyền'}>
 <div className="v3-form-grid">
 <Input label="Tên kênh" value={c.Name} onChange={Name=>set({Name})}/><Input label="Chủ đề" value={c.Topic} onChange={Topic=>set({Topic})}/><Area label="Mục tiêu thu thập" value={c.Goal} onChange={Goal=>set({Goal})}/><Area label="Từ khóa (phân cách dấu phẩy)" value={c.Keywords} onChange={Keywords=>set({Keywords})}/><Input label="URL nguồn" value={c.URL} onChange={URL=>set({URL})}/><Input label="Đơn vị công bố (nếu biết)" value={c.Publisher} onChange={Publisher=>set({Publisher})}/>
 <Field label="Phương thức thu thập"><select aria-label="Phương thức thu thập" value={c.Method} onChange={e=>{set({Method:e.target.value});setAuthorized(false)}}><option value="fixture">Dữ liệu mô phỏng</option><option value="public-https">HTTPS công khai (HTML, RSS, Atom)</option></select></Field>
 <Input label="Bộ lọc (chuỗi phải xuất hiện)" value={c.Filter} onChange={Filter=>set({Filter})}/>
 <Field label="Chu kỳ (phút)"><input type="number" aria-label="Chu kỳ (phút)" min="1" max="43200" value={c.Interval} onChange={e=>set({Interval:Number(e.target.value)})}/></Field>
 <Field label="Ngưỡng cảnh báo liên quan (%)"><input type="number" min="0" max="100" value={c.AlertThreshold} onChange={e=>set({AlertThreshold:Number(e.target.value)})}/></Field>
 </div>
 {c.Method==='public-https'&&<label className="law-check"><input type="checkbox" checked={authorized} onChange={e=>setAuthorized(e.target.checked)}/>Tôi xác nhận nguồn công khai hoặc được phép đọc và đồng ý để kênh truy cập URL định kỳ.</label>}
 <label className="law-check"><input type="checkbox" checked={c.Enabled} onChange={e=>set({Enabled:e.target.checked})}/>Bật tự động hóa</label>
 <div className="law-callout">Mức độ liên quan hiện tính theo tỷ lệ từ khóa khớp, không phải độ tin cậy. Thu thập không đồng nghĩa xác minh. Chỉ gửi GET tới nguồn HTTPS công khai đã cấu hình; không theo chuyển hướng, không dùng tài khoản hay cookie.</div>
 <div className="law-actions"><button className="btn primary" disabled={store.busy||!c.Name.trim()||!c.Topic.trim()||!c.Goal.trim()||!c.URL.trim()||(c.Method==='public-https'&&!authorized)} onClick={async()=>{const x=await store.post('channel',{channel:c,publicAuthorized:authorized});if(x)onSaved(x.ID)}}>Lưu cấu hình</button>{channel.ID&&<button className="btn" disabled={store.busy||!channel.Enabled} onClick={()=>void store.post('collect',{id:channel.ID})}>Thu thập ngay</button>}</div>
 {channel.ID&&<><p className="law-sub">Lần cuối: {date(channel.LastAt)} · Lần tiếp theo: {channel.Enabled?date(channel.NextAt):'Đã tắt'}</p><details className="v3-source"><summary>Lịch sử cấu hình ({channel.History.length})</summary><Json value={channel.History}/></details></>}
 </Panel>
}
function BriefDetail({b,store}:{b:Brief;store:WorkspaceHook}){
 const [note,setNote]=useState(b.VerificationNote??''),[status,setStatus]=useState(b.Verification)
 return <Panel title={b.Title} sub={b.ChannelName+' · '+(b.Method==='fixture'?'Dữ liệu mô phỏng':'Nguồn HTTPS')}>
 <div className="v3-meta"><div><small>Mức độ liên quan</small><b>{b.Relevance<0?'Chưa đánh giá':b.Relevance+'%'}</b></div><div><small>Trạng thái xác minh</small><b>{verifyLabel(b.Verification)}</b></div><div><small>Đơn vị công bố</small><b>{b.Publisher||'Chưa rõ'}</b></div><div><small>Công bố</small><b>{date(b.PublishedAt)}</b></div><div><small>Thu thập</small><b>{date(b.CollectedAt)}</b></div><div><small>Cảnh báo</small><b>{b.Alert?'Có':'Không'}</b></div></div>
 <h3>Tóm tắt nội dung</h3><p>{b.Summary}</p><h3>Nguồn trực tiếp</h3>{allowedLink(b.URL)?<a className="v3-link" target="_blank" rel="noopener noreferrer" href={b.URL}>{b.URL}</a>:<span>{b.URL}</span>}
 <h3>Bằng chứng gốc</h3><pre className="law-json">{b.Evidence}</pre><p className="law-sub">SHA-256: {b.Hash}</p><p className="law-sub">Bản tin trước: {b.PreviousID||'Không có'}</p>
 <Field label="Kết quả đối chiếu"><select aria-label="Kết quả đối chiếu" value={status} onChange={e=>setStatus(e.target.value)}><option value="unverified">Chưa kiểm chứng</option><option value="reviewed">Đã đối chiếu thủ công</option><option value="disputed">Có nghi vấn</option></select></Field><Area label="Ghi chú đối chiếu bằng chứng" value={note} onChange={setNote}/><button className="btn" disabled={!note.trim()||store.busy} onClick={()=>void store.post('verify',{id:b.ID,note,status})}>Lưu kết quả đối chiếu</button>
 <details className="v3-source"><summary>Lịch sử thay đổi trạng thái ({b.History.length})</summary><Json value={b.History}/></details>
 </Panel>
}
export function IntelligenceWorkspace(){
 const store=useWorkspace(true),loc=useLocation(),nav=useNavigate(),view=new URLSearchParams(loc.search).get('view')??'briefs'
 const [id,setID]=useState(''),[search,setSearch]=useState(''),[alerts,setAlerts]=useState(false)
 useEffect(()=>{setID('');setSearch('')},[view])
 if(!store.state)return <div className="law-page v3-page">{store.error?<ErrorLine error={store.error}/>:<Empty>Đang tải thông tin tình báo…</Empty>}</div>
 const {Channels:channels,Briefs:briefs,Collections:runs}=store.state.data
 const filtered=briefs.slice().reverse().filter(b=>(!alerts||b.Alert)&&[b.Title,b.Summary,b.Publisher,b.ChannelName].join(' ').toLowerCase().includes(search.toLowerCase()))
 const brief=filtered.find(b=>b.ID===id)??filtered[0],channel=channels.find(c=>c.ID===id)
 return <div className="law-page v3-page"><ErrorLine error={store.error}/><div className="v3-page-heading"><div><h1>Thông tin tình báo</h1><p>Theo dõi nguồn tin theo mục tiêu chuyên môn; xác minh trước khi kết luận.</p></div><div className="law-tabs">{[['briefs','Bản tin'],['channels','Kênh thu thập'],['history','Lịch sử']].map(([k,label])=><button key={k} className={view===k?'active':''} onClick={()=>nav('/core-intel?view='+k)}>{label}</button>)}</div></div>
 <div className="law-kpis">{[['Kênh đang bật',channels.filter(c=>c.Enabled).length],['Bản tin',briefs.length],['Cảnh báo',briefs.filter(b=>b.Alert).length],['Lượt thu thập',runs.length]].map(([l,n])=><div key={l} className="law-kpi"><small>{l}</small><strong>{n}</strong></div>)}</div>
 {view==='channels'?<div className="law-split v3-split"><Panel title="Kênh thu thập" right={<button className="btn" onClick={()=>setID('new')}>Thêm kênh</button>}>{channels.map(c=><button key={c.ID} className={'law-list-row '+(id===c.ID?'active':'')} onClick={()=>setID(c.ID)}><div><b>{c.Name}</b><small>{c.Topic} · {c.Interval} phút · {c.Method==='fixture'?'Mô phỏng':'HTTPS'}</small></div><span className="v3-tag">{c.Enabled?'Đang bật':'Đã tắt'}</span></button>)}</Panel><ChannelEditor key={channel?channel.ID+':'+channel.Version:'new'} channel={channel??blankChannel()} store={store} onSaved={setID}/></div>:view==='history'?<Panel title="Lịch sử thu thập" sub="Mỗi lượt có kết quả, số bản tin mới, trùng lặp, lọc và lỗi"><div className="law-table-wrap"><table className="law-table"><thead><tr>{['Kênh','Thời điểm','Trạng thái','Mới','Trùng','Đã lọc','Phương thức','Lỗi'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{runs.slice().reverse().map(r=><tr key={r.ID}><td>{r.ChannelName}</td><td>{date(r.At)}</td><td>{statusLabel(r.Status)}</td><td>{r.NewItems}</td><td>{r.Duplicates}</td><td>{r.Filtered}</td><td>{r.Manual?'Thủ công':'Định kỳ'} · {r.Method==='fixture'?'Mô phỏng':'HTTPS'}</td><td>{r.Error||'—'}</td></tr>)}</tbody></table></div>{!runs.length&&<Empty>Chưa ghi nhận lượt thu thập.</Empty>}</Panel>:<div className="law-split v3-split"><Panel title="Bản tin tình báo" right={<button className="btn" onClick={()=>setAlerts(v=>!v)}>{alerts?'Hiện tất cả':'Chỉ cảnh báo'}</button>}><input aria-label="Tìm bản tin" placeholder="Tìm nội dung, chủ đề…" value={search} onChange={e=>setSearch(e.target.value)}/>{filtered.map(b=><button key={b.ID} className={'law-list-row '+(brief?.ID===b.ID?'active':'')} onClick={()=>setID(b.ID)}><div><b>{b.Title}</b><small>{b.ChannelName} · {date(b.CollectedAt)} · {verifyLabel(b.Verification)}</small></div><span className="v3-tag">{b.Relevance<0?'—':b.Relevance+'%'}</span></button>)}{!filtered.length&&<Empty>Chưa có bản tin phù hợp.</Empty>}<details className="v3-source"><summary>Dữ liệu tham chiếu V2</summary><Link className="v3-link" to="/soc-intel">Bản tin mô phỏng cũ</Link></details></Panel>{brief?<BriefDetail key={brief.ID+':'+brief.History.length} b={brief} store={store}/>:<Panel title="Chi tiết bản tin"><Empty>Chọn bản tin để kiểm tra nguồn và bằng chứng.</Empty></Panel>}</div>}
 </div>
}
type Event={id:string;caseId:string;stage:string;actor:string;at:string;summary:string;data:Rec}
export function ExecutionHistory(){const [events,setEvents]=useState<Event[]>([]),[err,setErr]=useState(''),[selected,setSelected]=useState<Event>();useEffect(()=>{fetch('/api/lawvn/state').then(r=>{if(!r.ok)throw Error('Không tải được sự kiện');return r.json()}).then(s=>setEvents(s.events??[])).catch(e=>setErr(String(e)))},[]);const rows=events.slice().reverse().filter(e=>['execute','verify','approval','policy','investigate','evidence','verdict','triage'].includes(e.stage))
 return <div className="law-page v3-page"><ErrorLine error={err}/><Panel title="Lịch sử thực thi" sub="Nhật ký từ Core hiện hữu · không tạo thêm kết quả thực thi"><div className="law-table-wrap"><table className="law-table"><thead><tr>{['Sự kiện','Hồ sơ','Bước','Tác nhân','Thời điểm','Chi tiết'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{rows.map(e=><tr key={e.id}><td>{e.id}</td><td><Link to={'/soc-cases?case='+encodeURIComponent(e.caseId)}>{e.caseId}</Link></td><td>{e.stage}</td><td>{e.actor}</td><td>{date(e.at)}</td><td><button className="btn" onClick={()=>setSelected(e)}>Xem bằng chứng</button></td></tr>)}</tbody></table></div></Panel>{selected&&<Panel title={selected.id}><p>{selected.summary}</p><Json value={selected.data}/><Link className="v3-link" to={'/soc-flow?case='+encodeURIComponent(selected.caseId)}>Xem luồng thực thi</Link></Panel>}</div>
}
const RELATED:Record<string,[string,string][]>={
 overview:[['/cap-command','Trung tâm điều phối']], 'cap-command':[['/overview','Tổng quan hoạt động']],
 'soc-review':[['/cap-approvals','Chi tiết phê duyệt nguồn']], 'cap-approvals':[['/soc-review','Phê duyệt hợp nhất']],
 settings:[['/cap-settings','Cấu hình Agent']], 'cap-settings':[['/settings','Cấu hình hệ thống']],
 'cap-users':[['/cap-roles','Vai trò'],['/cap-api-tokens','Token API'],['/cap-account','Tài khoản']], 'cap-roles':[['/cap-users','Người dùng']], 'cap-api-tokens':[['/cap-users','Người dùng']], 'cap-account':[['/cap-users','Người dùng']],
 'cap-agents':[['/workflows?tab=agents','Agent nguồn Vigil'],['/workflows?tab=commands','Lệnh Agent']], 
 'cap-audit':[['/core-events','Lịch sử thực thi']]
}
export function RelatedViews({route}:{route:string}){const links=RELATED[route];return links?<div className="v3-related">{links.map(([url,label])=><Link className="btn" key={url} to={url}>{label}</Link>)}</div>:null}
