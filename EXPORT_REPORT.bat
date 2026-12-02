@echo off
chcp 65001 >nul
title Xuat Bao Cao Ngay Hen Ho & To Tinh - Antigravity
color 0D

echo.
echo ========================================================
echo   📜  XUẤT BÁO CÁO KỶ NIỆM NGÀY SINH NHẬT & TỎ TÌNH  📜
echo ========================================================
echo.

node -e "
const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'activity_log.json');
let logs = [];
try {
  logs = JSON.parse(fs.readFileSync(logFile, 'utf8'));
} catch (e) {
  console.log('Chua co nhat ky hoat dong nao!');
  process.exit(0);
}

let visits = logs.filter(l => l.type === 'visit').length;
let unlocks = logs.filter(l => l.type === 'unlock_pin');
let candles = logs.filter(l => l.type === 'blow_candle');
let accepts = logs.filter(l => l.type === 'accept_confession');
let wishes = logs.filter(l => l.type === 'wish_star');
let replies = logs.filter(l => l.type === 'girlfriend_reply');

let html = \`<!DOCTYPE html>
<html lang='vi'>
<head>
  <meta charset='UTF-8'>
  <title>Báo Cáo Kỷ Niệm Tình Yêu & Sinh Nhật</title>
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #fff5f8; color: #4a2838; padding: 30px; }
    .report-card { max-width: 750px; margin: 0 auto; background: white; border-radius: 20px; padding: 30px; box-shadow: 0 10px 30px rgba(236,72,153,0.15); border: 2px solid #fbcfe8; }
    h1 { color: #db2777; text-align: center; margin-bottom: 8px; }
    .subtitle { text-align: center; color: #9d7b8e; margin-bottom: 25px; }
    .stat-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 25px; }
    .stat-box { background: #fdf2f8; border-radius: 12px; padding: 15px; text-align: center; border: 1px solid #f9a8d4; }
    .stat-num { font-size: 1.8rem; font-weight: bold; color: #db2777; }
    .stat-lbl { font-size: 0.85rem; color: #704d60; margin-top: 4px; }
    .timeline { list-style: none; padding: 0; }
    .timeline-item { padding: 12px 16px; border-left: 3px solid #f472b6; background: #faf5f8; margin-bottom: 10px; border-radius: 0 10px 10px 0; }
    .item-title { font-weight: bold; color: #be185d; }
    .item-time { font-size: 0.8rem; color: #a1a1aa; float: right; }
    .item-details { font-size: 0.85rem; color: #555; margin-top: 4px; }
  </style>
</head>
<body>
  <div class='report-card'>
    <h1>💖 BÁO CÁO KỶ NIỆM TÌNH YÊU & SINH NHẬT</h1>
    <p class='subtitle'>Sirius (06/09/2007) & Em Bé Nón Hồng (23/11/2007) ✦ Kỷ niệm 05/10/2024</p>
    
    <div class='stat-row'>
      <div class='stat-box'><div class='stat-num'>\${visits}</div><div class='stat-lbl'>Lượt Truy Cập</div></div>
      <div class='stat-box'><div class='stat-num'>\${candles.length}</div><div class='stat-lbl'>Thổi Nến Sinh Nhật</div></div>
      <div class='stat-box'><div class='stat-num'>\${accepts.length > 0 ? 'ĐÃ ĐỒNG Ý 💕' : 'CHỜ ĐÓN'}</div><div class='stat-lbl'>Trạng Thái Tỏ Tình</div></div>
    </div>

    <h3>⚡ Dòng Thời Gian Kỷ Niệm Chi Tiết</h3>
    <ul class='timeline'>
      \${logs.map(l => \`
        <li class='timeline-item'>
          <span class='item-time'>\${l.time}</span>
          <div class='item-title'>\${l.type === 'accept_confession' ? '🎉 BẠN GÁI ĐÃ ĐỒNG Ý YÊU THƯƠNG!' : (l.type === 'blow_candle' ? '🎂 Thổi tắt nến sinh nhật 19 tuổi' : (l.type === 'unlock_pin' ? '🔑 Mở khóa thành công mã PIN 1314' : (l.type === 'open_letter' ? '💌 Đang đọc thư tình yêu' : (l.type === 'girlfriend_reply' ? '💬 Phản hồi cho bạn: ' + l.details?.text : l.type))))}</div>
          <div class='item-details'>Thiết bị: \${l.device || 'Di động'} \${l.details?.wish ? '✦ Điều ước: ' + l.details.wish : ''}</div>
        </li>
      \`).join('')}
    </ul>
  </div>
</body>
</html>\`;

fs.writeFileSync(path.join(__dirname, 'DATE_REPORT.html'), html, 'utf8');
console.log('✅ Da xuat bao cao thanh cong vao file: DATE_REPORT.html');
"

if exist DATE_REPORT.html (
  start DATE_REPORT.html
)

timeout /t 3
