[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Continue"

$repo = Split-Path -Parent $PSScriptRoot
Set-Location $repo

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  Coldice Portfolio - Push to GitHub (main)" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

# Auto-detect Windows active system proxy (e.g. Clash 127.0.0.1:7890)
$proxyArgs = @()
try {
  $reg = Get-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -ErrorAction Stop
  if ($reg.ProxyEnable -eq 1 -and $reg.ProxyServer) {
    $proxyUrl = if ($reg.ProxyServer -match "^https?://") { $reg.ProxyServer } else { "http://$($reg.ProxyServer)" }
    Write-Host "[Proxy] Active system proxy detected: $proxyUrl" -ForegroundColor Yellow
    $proxyArgs = @("-c", "http.proxy=$proxyUrl", "-c", "https.proxy=$proxyUrl")
  } else {
    Write-Host "[Proxy] No system proxy enabled, using direct connection." -ForegroundColor Gray
  }
} catch {
  Write-Host "[Proxy] Direct connection." -ForegroundColor Gray
}

Write-Host ""
Write-Host "[1/3] Checking repository status..." -ForegroundColor White
git status -sb

$dirty = git status --porcelain
if ($dirty) {
  Write-Host ""
  Write-Host "[2/3] Uncommitted changes found -> staging & committing..." -ForegroundColor Yellow
  $msg = Read-Host "Commit message (press Enter for default)"
  if ([string]::IsNullOrWhiteSpace($msg)) {
    $msg = "update: portfolio site polish $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
  }
  git add -A
  git commit -m $msg
} else {
  Write-Host ""
  Write-Host "[2/3] Working tree clean, pushing existing commits..." -ForegroundColor Green
}

Write-Host ""
Write-Host "[3/3] Pushing to GitHub (origin/main)..." -ForegroundColor White
$pushArgs = $proxyArgs + @("-c", "http.version=HTTP/1.1", "-c", "http.postBuffer=524288000", "push", "--progress", "origin", "main")
& git @pushArgs
$code = $LASTEXITCODE

if ($code -ne 0) {
  Write-Host ""
  Write-Host "[Auth] Push failed (exit $code). Refreshing GitHub login via browser..." -ForegroundColor Yellow
  "protocol=https`nhost=github.com`n" | git credential-manager erase 2>$null
  git credential-manager github login --browser --force
  if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "[Retry] Browser auth succeeded -> retrying push to origin/main..." -ForegroundColor Cyan
    & git @pushArgs
    $code = $LASTEXITCODE
  }
}

Write-Host ""
if ($code -eq 0) {
  Write-Host "==================================================" -ForegroundColor Green
  Write-Host "  PUSH SUCCESS! Site will auto-deploy in 1-3 min." -ForegroundColor Green
  Write-Host "==================================================" -ForegroundColor Green
} else {
  Write-Host "==================================================" -ForegroundColor Red
  Write-Host "  PUSH FAILED (exit $code). Check proxy / login." -ForegroundColor Red
  Write-Host "==================================================" -ForegroundColor Red
}
Write-Host ""
