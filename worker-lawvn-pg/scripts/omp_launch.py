"""OMP component dispatcher. Never overlap the same profile with an existing Pi/OMP session."""
import ctypes,datetime,json,os,subprocess,time,re
from pathlib import Path
R=Path(__file__).resolve().parent.parent/'omp-run'
BIN=Path(r'C:\Users\Admin\Documents\pi-dev\bin')
LANES=['b1','b2','b3','b4','b5','personal']
MODEL='openai-codex/gpt-6.2-sol'
def now():return datetime.datetime.now(datetime.timezone.utc).isoformat()
def save(p,x):
    t=p.with_suffix('.tmp');t.write_text(json.dumps(x,indent=2,ensure_ascii=False),encoding='utf-8');os.replace(t,p)
class Mem(ctypes.Structure):
    _fields_=[('length',ctypes.c_ulong),('load',ctypes.c_ulong),('total',ctypes.c_ulonglong),('avail',ctypes.c_ulonglong),('page_total',ctypes.c_ulonglong),('page_avail',ctypes.c_ulonglong),('vtotal',ctypes.c_ulonglong),('vavail',ctypes.c_ulonglong),('ext',ctypes.c_ulonglong)]
def memory():
    x=Mem();x.length=ctypes.sizeof(x);ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(x));return round(x.avail/2**30,2)
def cpu():
    def t():
        a,b,c=(ctypes.c_ulonglong() for _ in range(3));ctypes.windll.kernel32.GetSystemTimes(ctypes.byref(a),ctypes.byref(b),ctypes.byref(c));return a.value,b.value+c.value
    a,b=t();time.sleep(.3);c,d=t();return round(100*(1-(c-a)/max(1,d-b)),1)
def processes():
    ps=r"""$p=@(Get-CimInstance Win32_Process | Where-Object {($_.Name -eq 'node.exe' -and $_.CommandLine -match 'pi-coding-agent') -or $_.Name -eq 'omp.exe'} | ForEach-Object {$c=[string]$_.CommandLine; $m=[regex]::Match($c,'(?i)(?:sessions[\\/]worker-|omp-run[\\/]lanes[\\/])(b[1-5]|personal)'); [pscustomobject]@{pid=$_.ProcessId;lane=$m.Groups[1].Value;ours=$c.Contains('lawvn-phase25-cloud-20261208');kind=$_.Name}}); ConvertTo-Json -InputObject $p -Compress"""
    r=subprocess.run(['powershell','-NoProfile','-Command',ps],capture_output=True,text=True,timeout=20)
    if r.returncode:raise RuntimeError('process inventory failed')
    return json.loads(r.stdout)
def records(f):
    try:
        with f.open(encoding='utf-8',errors='replace') as fp:
            for l in fp:
                try:yield json.loads(l)
                except ValueError:pass
    except OSError:return
def observed(l):
    d=R/'lanes'/l/'evidence'
    models=set();efforts=set();reads=set();tasks=0;waits=0;ends=0;messages=0;usage={};errors=0
    for e in records(d/'events.jsonl'):
        if not isinstance(e,dict):continue
        t=e.get('type');m=e.get('message') or {}
        if t=='tool_execution_start' and e.get('toolName')=='task':tasks+=1
        if t=='tool_execution_end' and e.get('toolName')=='task':ends+=1
        if t=='tool_execution_start' and e.get('toolName')=='wait':waits+=1
        if t!='message_end' or m.get('role')!='assistant':continue
        messages+=1
        if m.get('model'):models.add(str(m.get('provider'))+'/'+str(m['model']))
        if m.get('thinkingLevel'):efforts.add(m['thinkingLevel'])
        if m.get('stopReason')=='error':errors+=1
        for c in m.get('content',[]):
            if c.get('type')=='toolCall' and c.get('name')=='read':
                a=c.get('arguments') or {};p=a.get('path') or a.get('file_path')
                if isinstance(p,str) and ('SKILL.md' in p or 'catalog-parts' in p):reads.add(p)
        for k in ('input','output','cacheRead','cacheWrite','totalTokens'):
            v=(m.get('usage') or {}).get(k)
            if isinstance(v,(int,float)):usage[k]=usage.get(k,0)+v
    sessions=list((d/'sessions').rglob('*.jsonl')) if (d/'sessions').exists() else []
    return dict(assistant_messages=messages,task_starts=tasks,task_ends=ends,wait_calls=waits,models=sorted(models),efforts=sorted(efforts),skill_read_paths=sorted(reads),session_files=len(sessions),usage_parent_messages=usage,error_messages=errors)
def main():
    if (R/'RUN_STARTED.json').exists():raise SystemExit('already started; no duplicate')
    save(R/'RUN_STARTED.json',{'utc':now(),'runtime':'OMP','goal':'LAWVN Phase2.5 online at lawvn-app','model':MODEL,'effort':'medium'})
    state={'state':'RUNNING','lanes':{l:{'state':'READY'} for l in LANES}}
    active={};pending=list(LANES);last=0;start=time.monotonic();low=0;no_admission_since=None
    try:
        while pending or active:
            pi=processes();external=[x for x in pi if not x['ours']]
            # Unknown OMP profile or Pi driver: fail closed for new admissions.
            unknown=any(not x['lane'] for x in external)
            busy={x['lane'] for x in external};ram=memory();load=cpu()
            for l,(p,o,e,t) in list(active.items()):
                s=state['lanes'][l];s['observed']=observed(l)
                if p.poll() is not None:
                    o.close();e.close();del active[l]
                    report=R/'lanes'/l/'ws'/'RESULT.md'
                    s.update(state='VERIFYING' if p.returncode==0 and report.is_file() else 'BLOCKED_OR_FAILED',exit=p.returncode,wall_s=round(time.monotonic()-t,1),report_exists=report.is_file(),finished=now())
                    print('EXIT',l,s['state'],p.returncode,flush=True)
            can=[l for l in pending if l not in busy] if not unknown else []
            admitted=False
            if can and len(external)+len(active)<6 and ram>=3.2 and load<95:
                l=can[0];pending.remove(l);d=R/'lanes'/l;ev=d/'evidence';sess=ev/'sessions';sess.mkdir(exist_ok=True)
                o=(ev/'events.jsonl').open('wb');e=(ev/'stderr.log').open('wb')
                prompt='Read GOAL_CONTRACT.md and TASK.md in full. Execute the native OMP headless Goal Contract. Read every catalog part and selected verified skill bodies and use native task/wait as specified. Implement and verify exact owned deliverables. All source work stays in ws/out; no external/production data or network actions. Do not overwrite another workspace or source baseline. Collect all child results and record real evidence in RESULT.md.'
                args=['cmd.exe','/d','/c',str(BIN/f'omp-{l}.cmd'),'--config',str(R/'concurrency.yml'),'--mode','json','-p','--wait-async','--session-dir',str(sess),'--no-context-files','--no-rules','--no-title','--no-tools','--tools','read,grep,glob,edit,write,bash,task,wait','--no-lsp',prompt]
                allowed=('SystemRoot','WINDIR','TEMP','TMP','SYSTEMDRIVE','COMSPEC','PATH','USERPROFILE','LOCALAPPDATA','APPDATA','PATHEXT','HOMEDRIVE','HOMEPATH','NUMBER_OF_PROCESSORS','PROCESSOR_ARCHITECTURE')
                env={k:os.environ[k] for k in allowed if k in os.environ}
                env['SystemRoot']=os.environ.get('SystemRoot',r'C:\Windows')
                env['PYTHONUTF8']='1'
                try:
                    p=subprocess.Popen(args,cwd=d/'ws',env=env,stdout=o,stderr=e,stdin=subprocess.DEVNULL,creationflags=subprocess.BELOW_NORMAL_PRIORITY_CLASS)
                    active[l]=(p,o,e,time.monotonic());state['lanes'][l].update(state='RUNNING',pid=p.pid,started=now());admitted=True
                    print('LAUNCH',l,'pid',p.pid,'external',len(external),'ram',ram,flush=True)
                except OSError:
                    o.close();e.close();state['lanes'][l].update(state='BLOCKED_LAUNCH')
            if pending and not admitted:
                for l in pending:state['lanes'][l]['state']='WAITING_PROFILE' if l in busy or unknown else 'WAITING_RESOURCE'
                if not active:
                    if no_admission_since is None:no_admission_since=time.monotonic()
                    elif time.monotonic()-no_admission_since>=30:
                        for l in pending:state['lanes'][l]['state']='BLOCKED_ADMISSION'
                        pending=[]
            else:no_admission_since=None
            low=low+1 if ram<2.1 else 0
            if low>=3 and active:
                l=next(reversed(active));p=active[l][0]
                subprocess.run(['taskkill','/PID',str(p.pid),'/T','/F'],capture_output=True)
                state['lanes'][l]['resource_abort']=True;low=0
            state.update(utc=now(),elapsed_s=round(time.monotonic()-start,1),ram_free_gib=ram,cpu_percent=load,external_sessions=external,active_leaders=len(active),pending=pending.copy())
            save(R/'status.json',state)
            if time.monotonic()-last>=600:
                with (R/'heartbeat.jsonl').open('a',encoding='utf-8') as h:h.write(json.dumps(state,ensure_ascii=False)+'\n')
                last=time.monotonic()
            if pending or active:time.sleep(4)
        state['state']='VERIFYING' if all(s['state']=='VERIFYING' for s in state['lanes'].values()) else 'BLOCKED_OR_FAILED'
    finally:
        state['finished']=now();save(R/'status.json',state);print('TERMINAL',state['state'],flush=True)
if __name__=='__main__':main()
