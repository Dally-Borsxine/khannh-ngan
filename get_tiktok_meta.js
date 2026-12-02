const https = require('https');

function fetchMeta(targetUrl, label) {
  const u = new URL(targetUrl);
  const options = {
    hostname: u.hostname,
    path: u.pathname,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9,vi;q=0.8'
    }
  };

  https.get(options, res => {
    let data = '';
    res.on('data', d => data += d);
    res.on('end', () => {
      console.log('--- ' + label + ' (Status: ' + res.statusCode + ') ---');
      const title = data.match(/<title>([^<]*)<\/title>/i);
      const ogDesc = data.match(/property="og:description"\s+content="([^"]*)"/i);
      const desc = data.match(/name="description"\s+content="([^"]*)"/i);
      console.log('Title:', title ? title[1] : 'null');
      console.log('OG Desc:', ogDesc ? ogDesc[1] : 'null');
      console.log('Desc:', desc ? desc[1] : 'null');
      
      // Look for keywords
      const words = ['receipt', 'ticket', 'spotify', 'card', 'quiz', 'lock', 'calendar', 'countdown', 'game', 'message', 'flower'];
      const found = words.filter(w => data.toLowerCase().includes(w));
      console.log('Keywords found:', found.join(', '));
    });
  }).on('error', e => console.error(label, e.message));
}

fetchMeta('https://www.tiktok.com/@fluffora_graphics/video/7601880694809316628', 'Fluffora');
fetchMeta('https://www.tiktok.com/@mayz.love/video/7605527669798751518', 'MayzLove');
