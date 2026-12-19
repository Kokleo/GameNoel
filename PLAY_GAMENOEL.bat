@echo off
title GameNoel Server
echo Dang khoi dong GameNoel tai http://localhost:8080 ...
echo (Mo tren dien thoai cung mang Wi-Fi bang dia chi IP may tinh:8080)
start "" http://localhost:8080
"C:\Program Files\Inkscape\bin\python.exe" -m http.server 8080
pause
