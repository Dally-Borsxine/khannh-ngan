#!/usr/bin/env bash
# ========================================================
#  💖 SCRIPT TỰ ĐỘNG TRIỂN KHAI LÊN VPS LINUX (UBUNTU/DEBIAN) 💖
#  Phát triển bởi: Antigravity
# ========================================================

set -e

echo ""
echo "========================================================"
echo "  🚀 BẮT ĐẦU CÀI ĐẶT WEB TỎ TÌNH & SINH NHẬT LÊN VPS..."
echo "========================================================"
echo ""

# 1. Cập nhật hệ thống
echo "[1/5] Cập nhật danh sách gói hệ thống..."
if command -v apt-get &> /dev/null; then
    sudo apt-get update -y
elif command -v yum &> /dev/null; then
    sudo yum check-update -y || true
fi

# 2. Cài đặt Node.js nếu chưa có
if ! command -v node &> /dev/null; then
    echo "[2/5] Đang cài đặt Node.js LTS..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs || sudo yum install -y nodejs
else
    echo "[2/5] Node.js đã được cài đặt: $(node -v)"
fi

# 3. Cài đặt PM2 (Trình quản lý tiến trình 24/7)
if ! command -v pm2 &> /dev/null; then
    echo "[3/5] Đang cài đặt PM2 toàn cục..."
    sudo npm install -g pm2
else
    echo "[3/5] PM2 đã sẵn sàng."
fi

# 4. Mở tường lửa (UFW) nếu có
if command -v ufw &> /dev/null; then
    echo "[4/5] Mở cổng 80 & 443 trên tường lửa UFW..."
    sudo ufw allow 80/tcp || true
    sudo ufw allow 443/tcp || true
    sudo ufw allow 8080/tcp || true
fi

# 5. Khởi động ứng dụng với PM2 chạy cổng 80
echo "[5/5] Khởi động máy chủ với PM2 trên cổng 80..."
cd "$(dirname "$0")"

# Dừng tiến trình cũ nếu có
pm2 delete confession-server 2>/dev/null || true

# Chạy server với biến môi trường PORT=80 và tắt tunnel nội bộ
PORT=80 DISABLE_TUNNEL=true pm2 start server.js --name "confession-server"

# Thiết lập tự khởi động cùng VPS khi reboot
pm2 startup -u $(whoami) --hp $HOME 2>/dev/null || true
pm2 save

echo ""
echo "========================================================"
echo "  🎉 TRIỂN KHAI VPS THÀNH CÔNG RỰC RỠ! 💖"
echo "========================================================"
echo "  👉 Địa chỉ web: http://$(curl -s ifconfig.me)/"
echo "  👉 Admin Radar: http://$(curl -s ifconfig.me)/admin"
echo "  📌 Ứng dụng đang chạy ngầm 24/7 với PM2 và tự mở lại khi VPS reboot!"
echo "========================================================"
echo ""
