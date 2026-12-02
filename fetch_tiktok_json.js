const https = require('https');

function fetchInfo(path, label) {
  const options = {
    hostname: 'www.tiktok.com',
    path: path,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'vi-VN,vi;q=0.9,en;q=0.8'
    }
  };

  https.get(options, res => {
    let data = '';
    res.on('data', d => data += d);
    res.on('end', () => {
      console.log('=== ' + label + ' ===');
      const titleM = data.match(/<title>([^<]*)<\/title>/i);
      console.log('Title:', titleM ? titleM[1] : 'none');
      
      const jsonM = data.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/);
      if (jsonM) {
        try {
          const j = JSON.parse(jsonM[1]);
          const item = j.__DEFAULT_SCOPE__?.['webapp.video-detail']?.itemInfo?.itemStruct;
          if (item) {
            console.log('Description:', item.desc);
            console.log('Author:', item.author?.nickname);
            console.log('Music:', item.music?.title);
          }
        } catch(e) {
          console.log('JSON parse error:', e.message);
        }
      }
    });
  }).on('error', e => console.error(label, e.message));
}

fetchInfo('/@longledesign/video/7617460706182581511', 'LongLeDesign');
fetchInfo('/@fluffora_graphics/video/7601880694809316628', 'Fluffora');
fetchInfo('/@mayz.love/video/7605527669798751518', 'MayzLove');
