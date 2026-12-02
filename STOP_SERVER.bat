@echo off
chcp 65001 >nul
title Tat May Chu To Tinh - Antigravity
color 0C

echo.
echo ========================================================
echo   🛑  ĐANG DỪNG MÁY CHỦ & KHÓA TRANG WEB TỎ TÌNH...
echo ========================================================
echo.

:: Dừng tiến trình Web Server và Đường hầm Cloudflare
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im cloudflared.exe >nul 2>&1

echo [*] Đã tắt Server Web nội bộ (Port 8080).
echo [*] Đã ngắt đường hầm Internet (Cloudflare Tunnel).
echo.
echo --------------------------------------------------------
echo  ✅ ĐÃ TẮT HOÀN TOÀN! Người ngoài không thể truy cập nữa.
echo --------------------------------------------------------
echo.
timeout /t 3
