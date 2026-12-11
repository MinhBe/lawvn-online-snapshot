param([Parameter(Mandatory=$true)][string]$TypeScriptBin,[Parameter(Mandatory=$true)][string]$NodeTypes,[string]$ReportDir)
$ErrorActionPreference='Stop'
Set-Location (Resolve-Path (Join-Path $PSScriptRoot '../..'))
if (!$ReportDir) {$ReportDir=Join-Path $PWD 'phase2-test-reports'}
New-Item -ItemType Directory -Force $ReportDir | Out-Null
$ReportDir=(Resolve-Path $ReportDir).Path
node $TypeScriptBin --strict --skipLibCheck --target ES2022 --module ES2022 --lib ES2022,DOM,DOM.Iterable --noEmitOnError --outDir product/components --rootDir product/src product/src/phase2-ui.ts
if($LASTEXITCODE -ne 0){throw 'Frontend typecheck failed'}
node $TypeScriptBin --strict --skipLibCheck --target ES2022 --module nodenext --moduleResolution nodenext --noEmit --allowImportingTsExtensions --esModuleInterop --types node --typeRoots $NodeTypes phase2/server.ts phase2/auth.ts phase2/cases.ts phase2/data.ts phase2/integration.ts phase2/governance.ts phase2/contracts.ts
if($LASTEXITCODE -ne 0){throw 'Backend typecheck failed'}
$env:LAWVN_TEST_REPORT=Join-Path $ReportDir 'phase2-api-e2e.json'
$env:LAWVN_SCHEMA_REPORT=Join-Path $PWD 'phase2/migrations/sqlite-schema-observed.sql'
node phase2/verification/api-e2e.mjs
if($LASTEXITCODE -ne 0){throw 'HTTP test failed'}
$env:LAWVN_BROWSER_REPORT=Join-Path $ReportDir 'phase2-browser-e2e.json'
node phase2/verification/browser-unified-e2e.mjs
if($LASTEXITCODE -ne 0){throw 'Browser test failed'}
Write-Output 'PHASE2_VERIFY_PASS'
