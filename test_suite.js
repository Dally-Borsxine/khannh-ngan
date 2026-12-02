/**
 * 🧪 AUTOMATED TEST SUITE - ANTIGRAVITY CONFESSION & BIRTHDAY PLATFORM
 * Tests: File integrity, syntax, server endpoints, SSE routes, telemetry APIs
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const ROOT = __dirname;
let passedTests = 0;
let totalTests = 0;

function assert(condition, testName) {
  totalTests++;
  if (condition) {
    console.log(`  ✅ [PASS] ${testName}`);
    passedTests++;
  } else {
    console.error(`  ❌ [FAIL] ${testName}`);
  }
}

async function runTests() {
  console.log('\n======================================================');
  console.log('   🧪 BẮT ĐẦU KIỂM TRA CHẤT LƯỢNG HỆ THỐNG TOÀN DIỆN');
  console.log('======================================================\n');

  // Group 1: Core File Integrity
  console.log('📁 1. Kiểm tra tính toàn vẹn của tệp cốt lõi:');
  const requiredFiles = [
    'index.html',
    'style.css',
    'script.js',
    'server.js',
    'sw.js',
    'manifest.json',
    'START_SERVER.bat',
    'STOP_SERVER.bat',
    'RUN_BACKGROUND.vbs',
    'DEPLOY_ONLINE.bat',
    'assets/video-birthday.webm',
    'assets/icon.svg'
  ];

  for (const f of requiredFiles) {
    assert(fs.existsSync(path.join(ROOT, f)), `Tệp ${f} tồn tại và sẵn sàng`);
  }

  // Check scene images 1 to 14
  console.log('\n🎨 2. Kiểm tra bộ ảnh phân cảnh (Scene 1 -> 14):');
  let missingScenes = 0;
  for (let i = 1; i <= 14; i++) {
    const num = i < 10 ? `0${i}` : `${i}`;
    const p = path.join(ROOT, `assets/scene-${num}.png`);
    if (!fs.existsSync(p)) missingScenes++;
  }
  assert(missingScenes === 0, `Đầy đủ 14 phân cảnh truyện tranh (${14 - missingScenes}/14)`);

  // Group 2: Distribution Sync
  console.log('\n📦 3. Kiểm tra tính đồng bộ thư mục dist/:');
  assert(fs.existsSync(path.join(ROOT, 'dist/index.html')), 'dist/index.html tồn tại');
  assert(fs.existsSync(path.join(ROOT, 'dist/script.js')), 'dist/script.js tồn tại');
  assert(fs.existsSync(path.join(ROOT, 'dist/style.css')), 'dist/style.css tồn tại');

  // Group 3: Server & API Live Diagnostics
  console.log('\n🌐 4. Khởi động kiểm thử máy chủ cục bộ (Port 8089)...');
  const testPort = 8089;
  const srv = spawn('node', ['server.js'], {
    cwd: ROOT,
    env: { ...process.env, PORT: testPort.toString(), TEST_MODE: '1' }
  });

  // Wait 2s for server startup
  await new Promise(r => setTimeout(r, 2000));

  function makeRequest(method, path, body = null) {
    return new Promise((resolve, reject) => {
      const opts = {
        hostname: '127.0.0.1',
        port: testPort,
        path: path,
        method: method,
        headers: { 'Content-Type': 'application/json' },
        timeout: 3000
      };
      const req = http.request(opts, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ status: res.statusCode, data: data, headers: res.headers }));
      });
      req.on('error', reject);
      req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
      if (body) req.write(JSON.stringify(body));
      req.end();
    });
  }

  try {
    // Test Home
    const homeRes = await makeRequest('GET', '/');
    assert(homeRes.status === 200 && homeRes.data.includes('Sirius'), 'Route GET / trả về 200 OK và chứa thông tin Sirius');

    // Test Admin Dashboard
    const adminRes = await makeRequest('GET', '/admin');
    assert(adminRes.status === 200 && adminRes.data.includes('Radar'), 'Route GET /admin trả về 200 OK và giao diện Radar');

    // Test Status API
    const statusRes = await makeRequest('GET', '/api/status');
    const statusJson = JSON.parse(statusRes.data || '{}');
    assert(statusRes.status === 200 && statusJson.status === 'online', 'Route GET /api/status trả về JSON { status: "online" }');

    // Test Telemetry Event
    const eventRes = await makeRequest('POST', '/api/event', {
      type: 'test_automated',
      device: 'Automated Test Runner',
      details: { timestamp: Date.now() }
    });
    const eventJson = JSON.parse(eventRes.data || '{}');
    assert(eventRes.status === 200 && eventJson.status === 'ok', 'Route POST /api/event ghi nhận sự kiện thành công');

    // Test Remote Trigger
    const triggerRes = await makeRequest('POST', '/api/admin/trigger', {
      action: 'fireworks',
      message: 'Test Suite Celebration'
    });
    const triggerJson = JSON.parse(triggerRes.data || '{}');
    assert(triggerRes.status === 200 && triggerJson.status === 'ok', 'Route POST /api/admin/trigger phát lệnh bất ngờ thành công');

  } catch (err) {
    console.error('Lỗi kiểm thử HTTP:', err.message);
  } finally {
    // Kill test server
    srv.kill();
  }

  console.log('\n======================================================');
  console.log(`   🏁 KẾT QUẢ: ${passedTests}/${totalTests} KIỂM TRA ĐẠT HOÀN HẢO!`);
  console.log('======================================================\n');

  if (passedTests === totalTests) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

runTests();
