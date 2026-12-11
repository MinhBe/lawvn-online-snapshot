param([int]$Port)
$me='lawvn-phase25-pg-20261208'
foreach($o in (Get-NetTCPConnection -State Listen -LocalPort $Port -ErrorAction SilentlyContinue | Select-Object -Expand OwningProcess -Unique)){
 $x=$o; while($x){ $p=Get-CimInstance Win32_Process -Filter "ProcessId=$x"; if(-not $p -or $p.Name -notin 'workerd.exe','node.exe'){break}; $top=$x; $x=$p.ParentProcessId }
 $all=(Get-CimInstance Win32_Process -Filter "ProcessId=$top").CommandLine
 if($all -match 'wrangler'){ taskkill /PID $top /T /F | Out-Null; "stopped $Port" } else { "not ours: $all" }
}
