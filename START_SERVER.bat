@echo off
chcp 65001 >nul
title May Chu Sinh Nhat & To Tinh Tu Dong - Antigravity
color 0D

echo.
echo ========================================================
echo   💖  MÁY CHỦ SINH NHẬT & TỎ TÌNH TỰ ĐỘNG - ANTIGRAVITY  💖
echo ========================================================
echo.

:: 1. Dọn dẹp tiến trình cũ nếu còn sót lại
taskkill /f /im cloudflared.exe >nul 2>&1
taskkill /f /im node.exe >nul 2>&1

:: 2. Khởi động Web Server + Giám sát Cloudflare Tunnel tự động
echo [*] Đang khởi động Server và kết nối Cloudflare Tunnel...
echo [*] Mọi hoạt động của bạn gái (xem thư, thổi nến, đồng ý) sẽ hiện trực tiếp tại đây!
echo.

node server.js
