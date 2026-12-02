@echo off
chcp 65001 >nul
title Triển Khai Lên VPS Tự Động - Antigravity
color 0D

echo.
echo ========================================================
echo   💖 TRIỂN KHAI WEB TỎ TÌNH & SINH NHẬT LÊN VPS 24/7 💖
echo   Phát triển bởi: Antigravity
echo ========================================================
echo.

set /p VPS_IP="[*] Nhập địa chỉ IP của VPS (Ví dụ: 103.179.x.x): "
if "%VPS_IP%"=="" (
    echo [!] Địa chỉ IP không được để trống!
    pause
    exit /b
)

set /p VPS_USER="[*] Nhập tài khoản đăng nhập (mặc định: root): "
if "%VPS_USER%"=="" set VPS_USER=root

set REMOTE_DIR=/var/www/confession

echo.
echo [*] Đang chuẩn bị tệp và thư mục trên VPS...
ssh %VPS_USER%@%VPS_IP% "mkdir -p %REMOTE_DIR%"

echo [*] Đang tải mã nguồn lên VPS (%VPS_USER%@%VPS_IP%:%REMOTE_DIR%)...
scp -r index.html style.css script.js server.js sw.js manifest.json deploy_vps.sh assets %VPS_USER%@%VPS_IP%:%REMOTE_DIR%/

echo [*] Đang kích hoạt tiến trình cài đặt tự động trên VPS...
ssh -t %VPS_USER%@%VPS_IP% "chmod +x %REMOTE_DIR%/deploy_vps.sh && bash %REMOTE_DIR%/deploy_vps.sh"

echo.
echo ========================================================
echo   🎉 HOÀN TẤT TRIỂN KHAI LÊN VPS!
echo   👉 Mở trình duyệt xem ngay: http://%VPS_IP%/
echo   👉 Admin Radar: http://%VPS_IP%/admin
echo ========================================================
pause
