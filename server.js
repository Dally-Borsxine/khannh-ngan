const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { spawn, exec } = require('child_process');

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 8080;
const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const LOG_FILE = path.join(ROOT, 'activity_log.json');
const LETTERS_FILE = path.join(ROOT, 'letters_data.json');
const URL_FILE = path.join(ROOT, 'PUBLIC_URL.txt');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json',
};

// ── In-Memory Activity Log & Statistics ──
let activities = [];
try {
  if (fs.existsSync(LOG_FILE)) {
    activities = JSON.parse(fs.readFileSync(LOG_FILE, 'utf8'));
  }
} catch (e) {
  activities = [];
}

const stats = {
  visits: 0,
  unlocks: 0,
  lettersRead: 0,
  candlesBlown: 0,
  accepted: 0,
  wishes: 0,
  surprisesSent: 0,
  startTime: new Date()
};

// Recalculate stats from existing activities
activities.forEach(item => {
  if (item.type === 'visit') stats.visits++;
  if (item.type === 'unlock_pin') stats.unlocks++;
  if (item.type === 'open_letter') stats.lettersRead++;
  if (item.type === 'blow_candle') stats.candlesBlown++;
  if (item.type === 'accept_confession') stats.accepted++;
  if (item.type === 'wish_star') stats.wishes++;
});

// ── Real-Time SSE Client Connections ──
const adminClients = new Set();
const browserClients = new Set();

function broadcastToAdmins(eventData) {
  const payload = `data: ${JSON.stringify(eventData)}\n\n`;
  for (const client of adminClients) {
    try {
      client.write(payload);
    } catch (e) {
      adminClients.delete(client);
    }
  }
}

function broadcastToBrowsers(actionData) {
  const payload = `data: ${JSON.stringify(actionData)}\n\n`;
  for (const client of browserClients) {
    try {
      client.write(payload);
    } catch (e) {
      browserClients.delete(client);
    }
  }
}

function showWindowsNotification(title, message) {
  try {
    // Windows PowerShell Beep & Toast Notification
    const safeTitle = (title || '').replace(/"/g, '`"');
    const safeMsg = (message || '').replace(/"/g, '`"');
    const psScript = `
      [console]::beep(1100, 250); [console]::beep(1500, 350);
      try {
        [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] > $null
        $template = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02)
        $textNodes = $template.GetElementsByTagName('text')
        $textNodes.Item(0).AppendChild($template.CreateTextNode("${safeTitle}")) > $null
        $textNodes.Item(1).AppendChild($template.CreateTextNode("${safeMsg}")) > $null
        $toast = [Windows.UI.Notifications.ToastNotification]::new($template)
        [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier('Antigravity Love Server').Show($toast)
      } catch {}
    `;
    exec(`powershell -NoProfile -ExecutionPolicy Bypass -Command "${psScript.replace(/\n/g, ' ')}"`, () => {});
  } catch (err) {}
}

function logActivity(type, device, details = {}) {
  const time = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  const entry = { id: Date.now() + Math.random().toString(36).substring(2, 6), time, type, device, details };
  
  activities.unshift(entry);
  if (activities.length > 300) activities.pop();

  // Update in-memory counters
  if (type === 'visit') stats.visits++;
  if (type === 'unlock_pin') stats.unlocks++;
  if (type === 'open_letter') stats.lettersRead++;
  if (type === 'blow_candle') stats.candlesBlown++;
  if (type === 'accept_confession') stats.accepted++;
  if (type === 'wish_star') stats.wishes++;

  try {
    fs.writeFileSync(LOG_FILE, JSON.stringify(activities, null, 2), 'utf8');
  } catch (e) {}

  // Format log message
  let emoji = '🔔';
  let title = 'Có hoạt động mới từ bạn gái';
  let important = false;

  if (type === 'visit') { emoji = '👀'; title = 'Bạn gái vừa truy cập trang web!'; }
  if (type === 'unlock_dob') { emoji = '📅'; title = 'Bạn gái đã chọn đúng ngày sinh!'; }
  if (type === 'unlock_pin') { emoji = '🔑'; title = 'BẠN GÁI ĐÃ NHẬP ĐÚNG MẬT MÃ 1314!'; important = true; }
  if (type === 'open_letter') { emoji = '💌'; title = 'Bạn gái đang mở đọc thư sinh nhật!'; important = true; }
  if (type === 'blow_candle') { emoji = '🎂'; title = 'BẠN GÁI VỪA THỔI TẮT NẾN SINH NHẬT!'; important = true; }
  if (type === 'accept_confession') { emoji = '💖'; title = '🎉 BẠN GÁI ĐÃ BẤM ĐỒNG Ý YÊU THƯƠNG!'; important = true; }
  if (type === 'wish_star') { emoji = '🌠'; title = `Bạn gái gửi điều ước: "${details.wish || ''}"`; important = true; }
  if (type === 'scratch_card') { emoji = '🎰'; title = 'Bạn gái vừa cào vé trúng thưởng!'; }
  if (type === 'photobooth_download') { emoji = '📸'; title = 'Bạn gái vừa lưu dải ảnh Photobooth!'; }
  if (type === 'cert_download') { emoji = '💍'; title = 'Bạn gái vừa tải Giấy chứng nhận tình yêu!'; }
  if (type === 'receipt_download') { emoji = '🧾'; title = 'Bạn gái vừa lưu Hóa đơn tình yêu!'; }
  if (type === 'lock_padlock') { emoji = '🔒'; title = 'Bạn gái vừa khóa chặt Khóa Tình Yêu 1314!'; }
  if (type === 'girlfriend_reply') { emoji = '💌'; title = `BẠN GÁI NHẮN: "${details.text || ''}"`; important = true; }

  console.log(`\n${'='.repeat(65)}`);
  console.log(`  ${emoji} [${time}] ${title.toUpperCase()}`);
  console.log(`     Thiết bị: ${device || 'Không xác định'}`);
  if (details && Object.keys(details).length) {
    console.log(`     Chi tiết: ${JSON.stringify(details)}`);
  }
  console.log(`${'='.repeat(65)}\n`);

  // Broadcast to connected admin dashboard via SSE
  broadcastToAdmins({
    entry,
    stats,
    currentPublicUrl
  });

  // Windows Desktop Alert for Important Milestones
  if (important || type === 'visit') {
    showWindowsNotification(`💖 ${title}`, `Thiết bị: ${device || 'Điện thoại'}`);
  }
}

// ── Embed Admin Dashboard HTML ──
function getAdminDashboardHtml() {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Dashboard - Giám Sát Tình Yêu & Sinh Nhật</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --pink-base: #ec4899;
      --pink-dark: #be185d;
      --mint-base: #10b981;
      --bg-dark: #121016;
      --card-bg: rgba(26, 22, 34, 0.85);
      --border-color: rgba(236, 72, 153, 0.25);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Quicksand', sans-serif;
      background: radial-gradient(circle at top, #241429 0%, var(--bg-dark) 100%);
      color: #fce7f3;
      min-height: 100vh;
      padding: 24px 16px;
    }
    .dashboard-container {
      max-width: 900px;
      margin: 0 auto;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border-color);
      flex-wrap: wrap;
      gap: 12px;
    }
    .logo-box h1 {
      font-size: 1.5rem;
      color: #f472b6;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid #10b981;
      color: #34d399;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 0.82rem;
      font-weight: 700;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      background: #10b981;
      border-radius: 50%;
      box-shadow: 0 0 10px #10b981;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(1.3); } }

    /* URL Banner */
    .url-banner {
      background: linear-gradient(135deg, rgba(236, 72, 153, 0.18), rgba(16, 185, 129, 0.12));
      border: 1.5px solid rgba(244, 114, 182, 0.4);
      border-radius: 16px;
      padding: 16px 20px;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .url-info label { font-size: 0.78rem; text-transform: uppercase; color: #f9a8d4; font-weight: 700; display: block; margin-bottom: 4px; }
    .url-info a { color: #fff; font-size: 1.05rem; font-weight: 700; text-decoration: none; word-break: break-all; }
    .url-info a:hover { text-decoration: underline; color: #f472b6; }
    .copy-btn {
      background: var(--pink-base);
      color: white;
      border: none;
      padding: 8px 18px;
      border-radius: 12px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.2s;
    }
    .copy-btn:hover { background: var(--pink-dark); transform: translateY(-1px); }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 14px;
      margin-bottom: 24px;
    }
    .stat-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 14px;
      padding: 16px;
      text-align: center;
      backdrop-filter: blur(8px);
    }
    .stat-icon { font-size: 1.8rem; margin-bottom: 6px; }
    .stat-value { font-size: 1.6rem; font-weight: 800; color: #fff; }
    .stat-label { font-size: 0.75rem; color: #f9a8d4; margin-top: 4px; }

    /* Remote Actions */
    .control-panel {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 24px;
    }
    .panel-title { font-size: 1.05rem; font-weight: 700; color: #f472b6; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
    .control-buttons { display: flex; gap: 10px; flex-wrap: wrap; }
    .remote-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      padding: 10px 18px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 0.85rem;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .remote-btn:hover {
      background: linear-gradient(135deg, var(--pink-base), var(--pink-dark));
      border-color: transparent;
      transform: translateY(-2px);
    }

    /* Live Feed */
    .feed-panel {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      padding: 20px;
    }
    .feed-list {
      list-style: none;
      max-height: 480px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 14px;
      padding-right: 6px;
    }
    .feed-item {
      background: rgba(255, 255, 255, 0.04);
      border-left: 4px solid var(--pink-base);
      border-radius: 8px;
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      animation: fadeIn 0.4s ease;
      font-size: 0.88rem;
    }
    .feed-item.milestone {
      border-left-color: #f59e0b;
      background: rgba(245, 158, 11, 0.1);
    }
    .feed-item.accepted {
      border-left-color: #10b981;
      background: rgba(16, 185, 129, 0.12);
    }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
    .feed-text { font-weight: 600; color: #fff; }
    .feed-device { font-size: 0.75rem; color: #f472b6; margin-top: 4px; }
    .feed-time { font-size: 0.75rem; color: #a1a1aa; white-space: nowrap; }

    /* Custom Scrollbar */
    .feed-list::-webkit-scrollbar { width: 6px; }
    .feed-list::-webkit-scrollbar-thumb { background: rgba(236, 72, 153, 0.3); border-radius: 4px; }
  </style>
</head>
<body>
  <div class="dashboard-container">
    <header>
      <div class="logo-box">
        <h1>💖 Live Radar Tình Yêu</h1>
        <p style="font-size: 0.82rem; color: #a1a1aa; margin-top: 4px;">Giám sát tự động 24/7 — Sinh nhật & Tỏ tình</p>
      </div>
      <div class="status-badge">
        <span class="pulse-dot"></span>
        <span id="live-indicator">Đang kết nối Real-Time...</span>
      </div>
    </header>

    <div class="url-banner">
      <div class="url-info">
        <label>🌐 Đường link online cho bạn gái (Cloudflare Tunnel):</label>
        <a id="public-link" href="#" target="_blank">Đang cập nhật...</a>
      </div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <button class="copy-btn" id="copy-btn">📋 Sao Chép Link</button>
        <button class="copy-btn" id="qr-btn" style="background: #3b82f6;">📱 Mã QR</button>
      </div>
    </div>
    <div id="qr-modal" style="display: none; text-align: center; background: rgba(0,0,0,0.5); padding: 16px; border-radius: 14px; margin-bottom: 24px; border: 1px dashed #ec4899;">
      <p style="font-size: 0.85rem; color: #f9a8d4; margin-bottom: 10px;">Quét mã bằng Camera điện thoại để mở trực tiếp:</p>
      <img id="qr-img" src="" alt="QR Code" style="background: #fff; padding: 10px; border-radius: 12px; width: 160px; height: 160px; display: inline-block;">
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">👀</div>
        <div class="stat-value" id="stat-visits">0</div>
        <div class="stat-label">Lượt Truy Cập</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🔑</div>
        <div class="stat-value" id="stat-unlocks">0</div>
        <div class="stat-label">Mở Khóa PIN 1314</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">💌</div>
        <div class="stat-value" id="stat-letters">0</div>
        <div class="stat-label">Đọc Thư Sinh Nhật</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🎂</div>
        <div class="stat-value" id="stat-candles">0</div>
        <div class="stat-label">Thổi Tắt Nến</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">💖</div>
        <div class="stat-value" id="stat-accepted">0</div>
        <div class="stat-label">Đồng Ý Yêu</div>
      </div>
    </div>

    <!-- Remote Surprise Trigger Panel -->
    <div class="control-panel">
      <div class="panel-title">🎮 Bảng Điều Khiển Bất Ngờ (Gửi Trực Tiếp Lên Màn Hình Bạn Gái)</div>
      <div class="control-buttons">
        <button class="remote-btn" onclick="sendSurprise('fireworks', 'Bão pháo hoa sinh nhật!')">🎆 Bắn Pháo Hoa Tức Thì</button>
        <button class="remote-btn" onclick="sendSurprise('hearts', 'Cơn mưa trái tim ngập tràn!')">💕 Mưa Trái Tim</button>
        <button class="remote-btn" onclick="sendSurprise('chime', 'Chuông tình yêu')">🔔 Rung Chuông Hạnh Phúc</button>
        <button class="remote-btn" onclick="promptCustomMessage()">💬 Gửi Lời Nhắn Tức Thì</button>
      </div>
    </div>

    <!-- Live Telemetry Feed -->
    <div class="feed-panel">
      <div class="panel-title">⚡ Dòng Thời Gian Hoạt Động Của Em Bé (Cập Nhật Real-time)</div>
      <ul class="feed-list" id="feed-list">
        <!-- Live items will be prepended here -->
      </ul>
    </div>
  </div>

  <script>
    // Copy URL handler
    document.getElementById('copy-btn').addEventListener('click', () => {
      const url = document.getElementById('public-link').href;
      if (url && url !== '#' && !url.includes('Đang')) {
        navigator.clipboard.writeText(url).then(() => {
          alert('Đã copy link gửi bạn gái: ' + url);
        });
      } else {
        alert('Đang tạo đường link, vui lòng đợi vài giây!');
      }
    });

    // QR Code Modal handler
    document.getElementById('qr-btn').addEventListener('click', () => {
      const url = document.getElementById('public-link').href;
      const modal = document.getElementById('qr-modal');
      const img = document.getElementById('qr-img');
      if (!url || url === '#' || url.includes('Đang')) {
        alert('Đang tạo đường link, vui lòng chờ vài giây để quét QR!');
        return;
      }
      if (modal.style.display === 'none') {
        img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(url);
        modal.style.display = 'block';
      } else {
        modal.style.display = 'none';
      }
    });

    function promptCustomMessage() {
      const msg = prompt('Nhập lời nhắn muốn hiện ngay trên màn hình bạn gái:', 'Anh yêu em nhiều lắm, sinh nhật vui vẻ nhé! 🎂💖');
      if (msg) {
        sendSurprise('live_message', msg);
      }
    }

    function sendSurprise(action, message) {
      fetch('/api/admin/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, message })
      }).then(r => r.json()).then(res => {
        alert('✨ Đã gửi hiệu ứng bất ngờ thành công sang máy bạn gái!');
      }).catch(err => {
        alert('Lỗi gửi hiệu ứng: ' + err.message);
      });
    }

    function renderFeedItem(item) {
      const li = document.createElement('li');
      li.className = 'feed-item';
      if (['unlock_pin', 'blow_candle', 'wish_star'].includes(item.type)) li.classList.add('milestone');
      if (item.type === 'accept_confession') li.classList.add('accepted');

      let title = item.type;
      if (item.type === 'visit') title = '👀 Bạn gái vừa truy cập trang web!';
      if (item.type === 'unlock_pin') title = '🔑 Bạn gái vừa nhập đúng mã PIN 1314!';
      if (item.type === 'unlock_dob') title = '📅 Bạn gái đã chọn đúng ngày sinh!';
      if (item.type === 'open_letter') title = '💌 Bạn gái đang mở bức thư tỏ tình & sinh nhật!';
      if (item.type === 'blow_candle') title = '🎂 BẠN GÁI VỪA THỔI TẮT NẾN SINH NHẬT!';
      if (item.type === 'accept_confession') title = '💖 BẠN GÁI ĐÃ BẤM ĐỒNG Ý YÊU THƯƠNG!';
      if (item.type === 'wish_star') title = '🌠 Điều ước: "' + (item.details?.wish || '') + '"';
      if (item.type === 'scratch_card') title = '🎰 Bạn gái vừa cào trúng thưởng!';
      if (item.type === 'photobooth_download') title = '📸 Bạn gái vừa lưu dải ảnh Photobooth!';
      if (item.type === 'cert_download') title = '💍 Bạn gái vừa tải Giấy chứng nhận tình yêu!';

      li.innerHTML = \`
        <div>
          <div class="feed-text">\${title}</div>
          <div class="feed-device">Thiết bị: \${item.device || 'Điện thoại'}</div>
        </div>
        <div class="feed-time">\${item.time || ''}</div>
      \`;
      return li;
    }

    // Connect SSE stream
    const evtSource = new EventSource('/api/admin/stream');
    evtSource.onopen = () => {
      document.getElementById('live-indicator').textContent = 'Real-Time Radar: Đang Giám Sát';
    };
    evtSource.onerror = () => {
      document.getElementById('live-indicator').textContent = 'Mất kết nối — Đang thử lại...';
    };
    evtSource.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
        if (data.currentPublicUrl) {
          const linkEl = document.getElementById('public-link');
          linkEl.href = data.currentPublicUrl;
          linkEl.textContent = data.currentPublicUrl;
        }
        if (data.stats) {
          document.getElementById('stat-visits').textContent = data.stats.visits || 0;
          document.getElementById('stat-unlocks').textContent = data.stats.unlocks || 0;
          document.getElementById('stat-letters').textContent = data.stats.lettersRead || 0;
          document.getElementById('stat-candles').textContent = data.stats.candlesBlown || 0;
          document.getElementById('stat-accepted').textContent = data.stats.accepted || 0;
        }
        if (data.entry) {
          const list = document.getElementById('feed-list');
          list.prepend(renderFeedItem(data.entry));
        }
      } catch (err) {}
    };

    // Initial fetch of status
    fetch('/api/status').then(r => r.json()).then(data => {
      if (data.publicUrl) {
        const linkEl = document.getElementById('public-link');
        linkEl.href = data.publicUrl;
        linkEl.textContent = data.publicUrl;
      }
      if (data.stats) {
        document.getElementById('stat-visits').textContent = data.stats.visits || 0;
        document.getElementById('stat-unlocks').textContent = data.stats.unlocks || 0;
        document.getElementById('stat-letters').textContent = data.stats.lettersRead || 0;
        document.getElementById('stat-candles').textContent = data.stats.candlesBlown || 0;
        document.getElementById('stat-accepted').textContent = data.stats.accepted || 0;
      }
      if (data.recentActivities) {
        const list = document.getElementById('feed-list');
        list.innerHTML = '';
        data.recentActivities.forEach(item => {
          list.appendChild(renderFeedItem(item));
        });
      }
    });
  </script>
</body>
</html>`;
}

// ── HTTP Server Request Handler ──
const server = http.createServer((req, res) => {
  const urlParts = req.url.split('?');
  const pathname = urlParts[0];

  // 1. Live Admin Dashboard
  if (req.method === 'GET' && (pathname === '/admin' || pathname === '/dashboard' || pathname === '/radar')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(getAdminDashboardHtml());
    return;
  }

  // 2. SSE: Admin Stream
  if (req.method === 'GET' && pathname === '/api/admin/stream') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    res.write(`data: ${JSON.stringify({ type: 'init', stats, currentPublicUrl })}\n\n`);
    adminClients.add(res);

    req.on('close', () => {
      adminClients.delete(res);
    });
    return;
  }

  // 3. SSE: Client Stream (Girlfriend's browser connection for remote surprises)
  if (req.method === 'GET' && pathname === '/api/client/stream') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    res.write(`data: ${JSON.stringify({ type: 'connected', time: Date.now() })}\n\n`);
    browserClients.add(res);

    req.on('close', () => {
      browserClients.delete(res);
    });
    return;
  }

  // 4. API: Admin Trigger Remote Action
  if (req.method === 'POST' && pathname === '/api/admin/trigger') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        broadcastToBrowsers(payload);
        stats.surprisesSent++;
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ status: 'ok', sentToClients: browserClients.size }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }

  // 5. API: Receive Client Events from Girlfriend's Device
  if (req.method === 'POST' && pathname === '/api/event') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        logActivity(data.type, data.device, data.details);
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ status: 'ok', received: true }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'invalid json' }));
      }
    });
    return;
  }

  // 6. API: Get Server Status & Recent Logs
  if (req.method === 'GET' && pathname === '/api/status') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify({
      status: 'online',
      time: new Date().toISOString(),
      publicUrl: currentPublicUrl,
      stats: stats,
      activeAdmins: adminClients.size,
      activeBrowsers: browserClients.size,
      recentActivities: activities.slice(0, 30)
    }));
    return;
  }

  // 7. API: Healthcheck Endpoint
  if (req.method === 'GET' && pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify({
      status: 'healthy',
      uptimeSec: Math.floor(process.uptime()),
      memory: process.memoryUsage(),
      activeAdmins: adminClients.size,
      activeBrowsers: browserClients.size,
      publicUrl: currentPublicUrl
    }));
    return;
  }

  // 8. API: Download History
  if (req.method === 'GET' && pathname === '/api/history') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': 'attachment; filename="activity_history.json"',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(JSON.stringify(activities, null, 2));
    return;
  }

  // 9. API: Free Music Search API (iTunes / Apple Music Preview Proxy)
  if (req.method === 'GET' && pathname === '/api/music/search') {
    const params = new URLSearchParams(urlParts[1] || '');
    const term = params.get('q') || 'love acoustic';
    const limit = parseInt(params.get('limit') || '15');
    const apiUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&limit=${limit}`;

    https.get(apiUrl, (apiRes) => {
      let data = '';
      apiRes.on('data', chunk => data += chunk);
      apiRes.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const results = (parsed.results || []).map(item => ({
            id: item.trackId,
            title: item.trackName,
            artist: item.artistName,
            album: item.collectionName,
            artwork: item.artworkUrl100 ? item.artworkUrl100.replace('100x100bb', '300x300bb') : '',
            previewUrl: item.previewUrl,
            durationMs: item.trackTimeMillis
          }));
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
          res.end(JSON.stringify({ status: 'ok', query: term, results }));
        } catch (e) {
          res.writeHead(500, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
          res.end(JSON.stringify({ status: 'error', message: e.message }));
        }
      });
    }).on('error', (err) => {
      res.writeHead(500, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ status: 'error', message: err.message }));
    });
    return;
  }

  // 9.5 API: Two-way Letters (Ngân -> Đăng)
  if (req.method === 'GET' && pathname === '/api/letters') {
    let letters = { nganToDang: null };
    try {
      if (fs.existsSync(LETTERS_FILE)) {
        letters = JSON.parse(fs.readFileSync(LETTERS_FILE, 'utf8'));
      }
    } catch (e) {}
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify(letters));
    return;
  }

  if (req.method === 'POST' && pathname === '/api/letters') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const text = String(payload.text || '').trim().slice(0, 2000);
        if (!text) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
          res.end(JSON.stringify({ status: 'error', message: 'Empty letter' }));
          return;
        }
        const entry = {
          text,
          updatedAt: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })
        };
        let letters = {};
        try {
          if (fs.existsSync(LETTERS_FILE)) {
            letters = JSON.parse(fs.readFileSync(LETTERS_FILE, 'utf8'));
          }
        } catch (e) {}
        letters.nganToDang = entry;
        fs.writeFileSync(LETTERS_FILE, JSON.stringify(letters, null, 2), 'utf8');
        logActivity('ngan_letter_saved', req.headers['user-agent'] || 'Browser', { length: text.length });
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ status: 'ok', nganToDang: entry }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ status: 'error', message: e.message }));
      }
    });
    return;
  }

  // 9.6 API: Free AI Guide (Pollinations.ai + Smart Local Fallback)
  if (req.method === 'POST' && pathname === '/api/ai-guide') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const userPrompt = String(payload.prompt || 'Giới thiệu trang web này').trim().slice(0, 500);
        const currentSection = String(payload.currentSection || 'chung');

        const systemPrompt = [
          'Bạn là Antigravity, trợ lý hướng dẫn dễ thương và ấm áp trên trang web kỷ niệm dành riêng cho Nguyễn Mỹ Khánh Ngân (sinh 23/11/2007, cung Nhân Mã, nón hồng pastel, tóc râu tôm).',
          'Chủ nhân tạo trang web là Nguyễn Ngọc Khánh Đăng (sinh 06/09/2007, cung Xử Nữ, chạy xe Sirius đen, quê Phan Rí Cửa).',
          'Ngày kỷ niệm của hai đứa là 05/10/2024. Mã PIN mở khóa là 1314 (dự phòng 0510).',
          'Hãy trả lời ngắn gọn (2-4 câu), ngọt ngào bằng tiếng Việt, xưng hô thân thiện với Ngân và hướng dẫn cô ấy khám phá các góc trên web.',
          `Vị trí hiện tại của người dùng: ${currentSection}.`
        ].join(' ');

        const postData = JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          model: 'openai',
          seed: 1314
        });

        let responded = false;
        const sendFallback = () => {
          if (responded) return;
          responded = true;
          const lower = userPrompt.toLowerCase();
          let reply = 'Chào Khánh Ngân 🌸! Đây là thế giới nhỏ mà Khánh Đăng tạo riêng cho em — có phim kỷ niệm, thư tay, vòng quay, trò chơi và cả góc ôm từ xa nữa đó!';
          if (lower.includes('mở khóa') || lower.includes('pin')) {
            reply = 'Để mở khóa nhé: Anh sinh 06/09/2007, Em sinh 23/11/2007 (hoặc bấm nút Chạm 1 Cái Tự Chọn Ngày Sinh), sau đó nhập mật mã tình yêu 1314 nha 🔑💚';
          } else if (lower.includes('phim')) {
            reply = 'Để Antigravity mở ngay Rạp Chiếu Phim Kỷ Niệm 6 chương kể lại hành trình của hai đứa từ chiều Phan Rí đến đêm bờ kè 05/10/2024 cho em xem nhé 🎬✨';
          } else if (lower.includes('05/10') || lower.includes('kỷ niệm')) {
            reply = 'Ngày 05/10/2024 là đêm định mệnh tại bờ kè biển Phan Rí — nơi chàng trai Sirius đen trao chiếc ví mã QR 1314 và nhận được cái gật đầu hạnh phúc của Ngân 💖';
          } else if (lower.includes('vui') || lower.includes('góc')) {
            reply = 'Góc "🌸 Dành Cho Ngân" có rất nhiều điều thú vị: nút Chạm Giữ Để Ôm Đăng, Vòng Quay Hôm Nay Ăn Gì, Chuyến Xe Sirius, Bói Bài Tarot 3D và Mưa Quà Tặng đó!';
          }
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
          res.end(JSON.stringify({ status: 'ok', source: 'smart-local-guide', reply }));
        };

        const apiReq = https.request({
          hostname: 'text.pollinations.ai',
          path: '/',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
          },
          timeout: 6500
        }, (apiRes) => {
          let aiData = '';
          apiRes.on('data', c => aiData += c);
          apiRes.on('end', () => {
            if (responded) return;
            const clean = aiData.trim();
            if (apiRes.statusCode === 200 && clean && !clean.startsWith('<')) {
              responded = true;
              res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
              res.end(JSON.stringify({ status: 'ok', source: 'pollinations-ai', reply: clean }));
            } else {
              sendFallback();
            }
          });
        });

        apiReq.on('timeout', () => { apiReq.destroy(); sendFallback(); });
        apiReq.on('error', sendFallback);
        apiReq.write(postData);
        apiReq.end();
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ status: 'error', message: e.message }));
      }
    });
    return;
  }

  // 10. Static File Serving
  let filePath = pathname === '/' ? '/index.html' : pathname;
  const safePath = path.normalize(filePath).replace(/^(\.\.[\/\\])+/, '');
  const fullPath = path.join(ROOT, safePath);

  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>404 Không Tìm Thấy</h1><p><a href="/">Quay về trang chủ</a></p>');
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
      'Access-Control-Allow-Origin': '*',
    });
    fs.createReadStream(fullPath).pipe(res);
  });
});

let currentPublicUrl = 'Đang khởi tạo đường link...';

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n' + '━'.repeat(65));
  console.log('   💖 MÁY CHỦ TỰ ĐỘNG - CONFESSION & BIRTHDAY RADAR SERVER 💖');
  console.log('   Phát triển bởi: Antigravity');
  console.log('━'.repeat(65));
  console.log(`   🏠 Mạng nội bộ (Local):      http://localhost:${PORT}`);
  console.log(`   📊 Live Radar Dashboard:    http://localhost:${PORT}/admin`);
  console.log(`   ⏳ Đang kết nối Cloudflare Tunnel để tạo link online...`);
  console.log('━'.repeat(65) + '\n');

  startCloudflareTunnel();
  startFileWatcher();
  startNetworkWatchdog();

  // Tự động mở trình duyệt xem Admin Radar (nếu trên Windows)
  if (process.platform === 'win32' && !process.env.NO_AUTO_OPEN && !process.env.TEST_MODE) {
    setTimeout(() => {
      exec(`start http://localhost:${PORT}/admin`, () => {});
    }, 1200);
  }
});

// ── Network Ping Watchdog (Self-Healing Tunnel) ──
function startNetworkWatchdog() {
  setInterval(() => {
    require('dns').lookup('cloudflare.com', (err) => {
      if (!err && (!tunnelProcess || tunnelProcess.exitCode !== null)) {
        console.log('🔄 [Network Watchdog] Đảm bảo đường hầm Cloudflare luôn trực tuyến...');
        startCloudflareTunnel();
      }
    });
  }, 30000);
}

// ── Cloudflare Tunnel Auto Supervisor ──
let tunnelProcess = null;
let tunnelRestartTimer = null;

function startCloudflareTunnel() {
  if (process.env.DISABLE_TUNNEL === 'true') {
    console.log('ℹ️ [Cloudflare Tunnel] Bị vô hiệu hóa bởi biến môi trường DISABLE_TUNNEL.');
    return;
  }

  let cloudflaredExe = path.join(ROOT, 'cloudflared.exe');
  if (!fs.existsSync(cloudflaredExe)) {
    cloudflaredExe = 'cloudflared';
  }

  console.log('🚀 Đang khởi động đường hầm bảo mật Cloudflare Tunnel...');
  try {
    tunnelProcess = spawn(cloudflaredExe, ['tunnel', '--url', `http://localhost:${PORT}`, '--no-autoupdate'], {
      windowsHide: true,
    });
  } catch (err) {
    console.log(`ℹ️ [Cloudflare Tunnel] Không thể khởi chạy (${err.message}).`);
    return;
  }

  function handleLog(data) {
    const text = data.toString();
    const match = text.match(/https:\/\/[a-zA-Z0-9\-]+\.trycloudflare\.com/);
    if (match) {
      currentPublicUrl = match[0];
      fs.writeFileSync(URL_FILE, currentPublicUrl, 'utf8');

      console.log('\n' + '═'.repeat(65));
      console.log('  🌐 ĐƯỜNG LINK ONLINE CHO BẠN GÁI (MỞ 24/7):');
      console.log(`  👉  ${currentPublicUrl}`);
      console.log('═'.repeat(65));
      console.log(`  📊 Admin Live Radar:        ${currentPublicUrl}/admin`);
      console.log(`  📁 Link đã được lưu tự động vào file: PUBLIC_URL.txt`);
      console.log(`  💬 Bạn hãy copy link trên gửi qua Messenger/Zalo cho người ấy nha!`);
      console.log(`  🔔 Hệ thống sẽ tự động thông báo tại đây khi cô ấy truy cập & mở thư.`);
      console.log('═'.repeat(65) + '\n');

      broadcastToAdmins({ currentPublicUrl });
    }
  }

  if (tunnelProcess.stdout) tunnelProcess.stdout.on('data', handleLog);
  if (tunnelProcess.stderr) tunnelProcess.stderr.on('data', handleLog);

  tunnelProcess.on('error', (err) => {
    console.log(`ℹ️ [Cloudflare Tunnel] Bỏ qua tunnel (${err.message}). Máy chủ vẫn phục vụ trực tiếp tại cổng ${PORT}.`);
  });

  tunnelProcess.on('exit', (code) => {
    if (code !== 0 && code !== null) {
      console.log(`⚠️ Cloudflare Tunnel bị ngắt (code ${code}). Tự động kết nối lại sau 5s...`);
      clearTimeout(tunnelRestartTimer);
      tunnelRestartTimer = setTimeout(startCloudflareTunnel, 5000);
    }
  });
}

// ── Automatic File Sync Watcher to dist/ ──
function startFileWatcher() {
  const watchFiles = ['index.html', 'style.css', 'script.js', 'sw.js', 'manifest.json'];
  watchFiles.forEach(file => {
    const src = path.join(ROOT, file);
    const dest = path.join(DIST, file);
    if (!fs.existsSync(DIST)) fs.mkdirSync(DIST, { recursive: true });

    try {
      fs.watch(src, (eventType) => {
        if (eventType === 'change') {
          setTimeout(() => {
            try {
              fs.copyFileSync(src, dest);
              console.log(`🔄 [Auto-Sync] Đã tự động cập nhật ${file} sang dist/`);
            } catch (e) {}
          }, 300);
        }
      });
    } catch (e) {}
  });
}

// ── Self-Healing Guards ──
process.on('uncaughtException', (err) => {
  console.error('🛡️ [Self-Healing] Đã ngăn chặn lỗi crash máy chủ:', err.message);
});
process.on('unhandledRejection', (reason) => {
  console.error('🛡️ [Self-Healing] Đã ngăn chặn unhandled rejection:', reason);
});

// Handle Process Exit Gracefully
process.on('SIGINT', () => {
  console.log('\n🛑 Đang dừng server và đóng đường hầm...');
  if (tunnelProcess) {
    try { tunnelProcess.kill(); } catch (e) {}
  }
  process.exit(0);
});
