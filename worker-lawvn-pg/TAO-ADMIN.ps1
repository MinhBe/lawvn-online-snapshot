# Tạo tài khoản quản trị đầu tiên cho bản online. Mật khẩu chỉ gửi thẳng tới Worker, không lưu ra file.
$ErrorActionPreference = 'Stop'
$base = 'https://lawvn-app.165aminh2001.workers.dev'
$token = ((Get-Content "$PSScriptRoot\keys\setup_token.env" -Raw).Trim() -split '=')[-1]
$tenant = Read-Host 'Ma to chuc (vi du: lawvn)'
$user = Read-Host 'Ten dang nhap (vi du: minh)'
$name = Read-Host 'Ten hien thi'
$s1 = Read-Host 'Mat khau (it nhat 12 ky tu)' -AsSecureString
$s2 = Read-Host 'Nhap lai mat khau' -AsSecureString
$p1 = [Net.NetworkCredential]::new('', $s1).Password
if ($p1 -cne [Net.NetworkCredential]::new('', $s2).Password) { throw 'Hai mat khau khong khop' }
$body = [Text.Encoding]::UTF8.GetBytes((@{ tenantId = $tenant; username = $user; displayName = $name; password = $p1 } | ConvertTo-Json))
try {
  Invoke-RestMethod -Method Post -Uri "$base/internal/setup/provision" -Headers @{ 'x-setup-token' = $token } -ContentType 'application/json; charset=utf-8' -Body $body | Out-Null
  Write-Host "Da tao. Dang nhap tai https://lawvn-app.vercel.app voi ma to chuc '$tenant' va ten '$user'." -ForegroundColor Green
} catch { Write-Host ('Khong tao duoc: ' + $_.ErrorDetails.Message + ' ' + $_.Exception.Message) -ForegroundColor Red }
