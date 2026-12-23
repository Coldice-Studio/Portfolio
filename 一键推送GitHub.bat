@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   Coldice Portfolio - 一键推送到 GitHub (main)
echo ==================================================
echo.

:: 1. 自动读取 Windows 当前系统代理（如 Clash 127.0.0.1:7890），未开启则直连
set "PROXY_ARGS="
for /f "tokens=3" %%A in ('reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyEnable 2^>nul ^| find "ProxyEnable"') do set "PROXY_ON=%%A"
if "%PROXY_ON%"=="0x1" (
    for /f "tokens=3" %%B in ('reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyServer 2^>nul ^| find "ProxyServer"') do set "PROXY_SRV=%%B"
)
if defined PROXY_SRV (
    echo [代理] 检测到系统代理: http://%PROXY_SRV%
    set "HTTP_PROXY=http://%PROXY_SRV%"
    set "HTTPS_PROXY=http://%PROXY_SRV%"
    set "PROXY_ARGS=-c http.proxy=http://%PROXY_SRV% -c https.proxy=http://%PROXY_SRV%"
) else (
    echo [代理] 未开启系统代理，将使用直连模式
)

echo.
echo [1/3] 检查仓库状态...
git status -sb

:: 若有未提交改动，自动打包提交
for /f %%I in ('git status --porcelain') do set "HAS_CHANGES=1"
if defined HAS_CHANGES (
    echo.
    echo [2/3] 发现未提交改动，正在自动暂存并提交...
    set /p "MSG=请输入提交说明（直接回车使用默认时间说明）: "
    if "%MSG%"=="" set "MSG=update: portfolio site polish"
    git add -A
    git commit -m "%MSG%"
) else (
    echo.
    echo [2/3] 本地已是最新提交，直接推送...
)

echo.
echo [3/3] 正在推送到 GitHub (origin/main)...
git %PROXY_ARGS% -c http.version=HTTP/1.1 -c http.postBuffer=524288000 push --progress origin main

echo.
if %errorlevel%==0 (
    echo ==================================================
    echo   推送成功！你的域名站点稍后将自动同步更新。
    echo ==================================================
) else (
    echo ==================================================
    echo   推送失败，请检查代理节点或 GitHub 账号登录状态。
    echo ==================================================
)
echo.
pause
