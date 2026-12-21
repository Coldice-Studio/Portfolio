@echo off
chcp 65001 >nul
echo 正在启动《烟雨江南》3D 作品集本地预览服务 (http://127.0.0.1:8765/)...
echo 浏览器打开后请勿关闭本窗口；预览结束直接关掉本窗口即可。
start /b "" python -m http.server 8765 --directory "%~dp0"
timeout /t 1 /nobreak >nul
start "" "http://127.0.0.1:8765/"
echo 服务已运行中，按任意键可关闭本地预览服务。
pause >nul
