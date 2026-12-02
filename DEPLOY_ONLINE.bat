@echo off
chcp 65001 >nul
title Trien Khai Trang Web Online Mien Phi - Antigravity
color 0B

echo.
echo =======================================================================
echo   🚀  HỆ THỐNG TRIỂN KHAI TRANG WEB ONLINE MIỄN PHÍ 24/7 - ANTIGRAVITY
echo =======================================================================
echo.
echo Trang web sẽ được đưa lên Cloud Server miễn phí vĩnh viễn:
echo - Bạn gái bạn có thể xem online bất cứ lúc nào trên điện thoại/máy tính
echo - Máy tính của bạn TẮT thì trang web VẪN HOẠT ĐỘNG 24/7
echo - Hỗ trợ bảo mật HTTPS, tốc độ cao toàn cầu!
echo.
echo -----------------------------------------------------------------------
echo HÃY CHỌN PHƯƠNG THỨC BẠN MUỐN:
echo -----------------------------------------------------------------------
echo  [1] Tự động deploy SIÊU TỐC qua Surge.sh (Chỉ 15 giây, có link HTTPS ngay)
echo  [2] Deploy qua Vercel (Hạ tầng Edge CDN toàn cầu cực mượt)
echo  [3] Kéo thả qua Netlify Drop (Không cần gõ lệnh, kéo thư mục dist là xong)
echo  [4] Chạy máy chủ Cloudflare Tunnel trên máy (Cần mở máy tính)
echo -----------------------------------------------------------------------
echo.
set /p choice="Nhập số lựa chọn của bạn (1, 2, 3 hoặc 4): "

if "%choice%"=="1" (
    echo.
    echo [*] Đang đồng bộ các tài nguyên mới nhất vào thư mục dist...
    if not exist dist mkdir dist
    if not exist dist\assets mkdir dist\assets
    xcopy /E /I /Y assets dist\assets >nul
    copy /Y index.html dist\index.html >nul
    copy /Y style.css dist\style.css >nul
    copy /Y script.js dist\script.js >nul
    copy /Y sw.js dist\sw.js >nul
    copy /Y manifest.json dist\manifest.json >nul
    echo [*] Bắt đầu đẩy lên Surge Cloud Server...
    echo (Lưu ý: Nếu chạy lần đầu, hãy nhập email và đặt mật khẩu bất kỳ để tạo tài khoản miễn phí)
    echo.
    npx --yes surge dist
    echo.
    echo =======================================================================
    echo 🎉 ĐÃ TRIỂN KHAI THÀNH CÔNG! Hãy copy đường link ở trên gửi cho cô ấy nhé!
    echo =======================================================================
    pause
    exit /b
)

if "%choice%"=="2" (
    echo.
    echo [*] Đang triển khai lên Vercel...
    npx --yes vercel dist --prod
    pause
    exit /b
)

if "%choice%"=="3" (
    echo.
    echo [*] Đang mở Netlify Drop trong trình duyệt và mở thư mục dist...
    echo.
    echo >> HƯỚNG DẪN: Kéo cả thư mục "dist" đang mở thả vào ô tròn trên trang web Netlify Drop.
    echo >> Bạn sẽ nhận được đường link online vĩnh viễn ngay lập tức!
    echo.
    start https://app.netlify.com/drop
    explorer "%~dp0dist"
    pause
    exit /b
)

if "%choice%"=="4" (
    call START_SERVER.bat
    exit /b
)
