import type { IconName } from '../shared/icons'
export type Leaf={id:string;route:string;label:string;icon:IconName;search?:string}
export type Group={id:string;label:string;icon:IconName;leaves:Leaf[]}
export type Workspace={id:string;label:string;icon:IconName;groups:Group[]}
const leaf=(route:string,label:string,icon:IconName,search?:string):Leaf=>({id:route+(search??''),route,label,icon,search})
const group=(id:string,label:string,icon:IconName,leaves:Leaf[]):Group=>({id,label,icon,leaves})
const resource=(id:string,label:string,icon:IconName)=>group(id,label,icon,[leaf('core-resources','Thư viện','doc','?kind='+id+'&scope=library'),leaf('core-resources','Tùy chỉnh','edit','?kind='+id+'&scope=custom')])
export const NAV_TREE:Workspace[]=[
 {id:'hitl',label:'Khung làm việc',icon:'shield',groups:[
  group('requests','Khách hàng','user',[leaf('law-cases','Yêu cầu luật sư','cases')]),
  group('approvals','Phê duyệt','check',[leaf('soc-review','Chờ phê duyệt','check'),leaf('soc-ready','Sẵn sàng thực thi','play'),leaf('soc-evidence','Cần bổ sung bằng chứng','search')]),
  group('monitor','Giám sát','eye',[leaf('home','Giám sát trực tiếp','home'),leaf('review','Xem xét lại quyết định','refresh')]),
  group('history','Lịch sử','clock',[leaf('soc-history','Lịch sử quyết định','clock'),leaf('core-events','Lịch sử thực thi','flow'),leaf('cap-audit','Nhật ký hoạt động','doc')])
 ]},
 {id:'autopilot',label:'Tự động hóa',icon:'bot',groups:[
  group('overview','Hoạt động','graph',[leaf('overview','Tổng quan hoạt động','graph')]),
  group('intelligence','Thông tin tình báo','globe',[leaf('core-intel','Bản tin tình báo','doc','?view=briefs'),leaf('core-intel','Thiết lập kênh thu thập','gear','?view=channels'),leaf('core-intel','Lịch sử thu thập','clock','?view=history')]),
  group('intake','Tiếp nhận và sàng lọc','target',[leaf('triage','Hàng đợi','clock'),leaf('cap-alerts','Cảnh báo','bell'),leaf('detections','Phát hiện','target'),leaf('dashboard','Kết quả ghi nhận','grid')]),
  group('agents','Agent và điều phối','brain',[leaf('cap-swarm','Sơ đồ điều phối','flow')]),
  group('execution','Phiên chạy và truy vết','play',[leaf('soc-flow','Luồng thực thi','flow'),leaf('cap-runs','Phiên chạy','play')]),
  group('metrics','Chỉ số','bars',[leaf('metrics','Chỉ số hồ sơ','bars'),leaf('cap-metrics','Chỉ số vận hành','chart')]),
  group('health','Sức khỏe và điểm mù','eye',[leaf('health','Sức khỏe hệ thống','eye'),leaf('cap-health','Sức khỏe Agent','graph'),leaf('medic','Giám sát điểm mù','shield')]),
  group('playground','Thử nghiệm và đánh giá','bolt',[leaf('cap-playground','Môi trường thử nghiệm','play'),leaf('cap-evals','Kết quả đánh giá','check')]),
  group('operations','Vận hành','gear',[leaf('report','Báo cáo vận hành','doc'),leaf('supervisory','Đề xuất hiệu chỉnh','sliders'),leaf('soc-assistant','Trợ lý cá nhân','bot')])
 ]},
 {id:'data',label:'Khung dữ liệu',icon:'folder',groups:[
  group('cases','Hồ sơ và lịch sử','cases',[leaf('soc-cases','Hồ sơ công việc','cases'),leaf('cases','Hồ sơ điều tra','folder'),leaf('cap-cases','Hồ sơ sự kiện','doc')]),
  group('agents','Agent','brain',[leaf('cap-agents','Danh sách Agent','user')]),
  resource('skills','Kỹ năng','sparkle'),resource('workflows','Quy trình','flow'),resource('prompts','Lời nhắc','comment'),resource('forms','Biểu mẫu','doc'),resource('policies','Chính sách','shield'),resource('playbooks','Kịch bản phản ứng','bolt'),resource('criteria','Tiêu chí đánh giá','check'),resource('tests','Tập kiểm thử','target'),
  group('standards','Tiêu chuẩn','doc',[leaf('cap-standards','Danh mục tiêu chuẩn','doc')]),
  group('settings','Tài nguyên','gear',[leaf('settings','Cấu hình và nguồn lực','gear'),leaf('cap-users','Người dùng và phân quyền','user')])
 ]}
]
export const ALIASES:Record<string,{route:string;search?:string}>={
 'workflows':{route:'core-resources',search:'?kind=workflows&scope=library'},'cap-workflows':{route:'core-resources',search:'?kind=workflows&scope=library'},'cap-skills':{route:'core-resources',search:'?kind=skills&scope=library'},'soc-library':{route:'core-resources',search:'?kind=prompts&scope=custom'},'soc-policies':{route:'core-resources',search:'?kind=policies&scope=library'},'cap-policy':{route:'core-resources',search:'?kind=policies&scope=library'},'soc-playbooks':{route:'core-resources',search:'?kind=playbooks&scope=library'},'soc-intel':{route:'core-intel',search:'?view=briefs'},'cap-command':{route:'overview'},'cap-approvals':{route:'soc-review'},'cap-settings':{route:'settings'},'cap-roles':{route:'cap-users'},'cap-api-tokens':{route:'cap-users'},'cap-account':{route:'cap-users'}
}
export function isActive(l:Leaf,route:string,search:string){
 const alias=ALIASES[route];if(alias){if(route==='cap-skills'&&new URLSearchParams(search).get('scope')==='custom')search='?kind=skills&scope=custom';else search=alias.search??'';route=alias.route}
 if(l.route!==route)return false
 if(!l.search)return true
 const p=new URLSearchParams(search),q=new URLSearchParams(l.search)
 for(const [k,v] of q.entries()){const actual=p.get(k)??(k==='scope'?'library':k==='view'?'briefs':k==='kind'?'skills':'');if(actual!==v)return false}
 return true
}
export const TREE_PREFS='lawvn.navigation.v3'
export const RESET_TREE='lawvn:navigation-reset'
export const RESOURCE_LABELS:Record<string,string>={skills:'Kỹ năng',workflows:'Quy trình',prompts:'Lời nhắc',forms:'Biểu mẫu',policies:'Chính sách',playbooks:'Kịch bản phản ứng',criteria:'Tiêu chí đánh giá',tests:'Tập kiểm thử'}
