from pathlib import Path
p=Path('phase2/auth.ts')
s=p.read_text(encoding='utf-8').replace('user_id:a.userId,username:a.username,full_name','user_id:a.userId,full_name').replace("if(p.startsWith('/api/v2/admin/'))","if(p.startsWith('/api/v2/admin/')&&p!=='/api/v2/admin/audit')")
p.write_text(s,encoding='utf-8')
