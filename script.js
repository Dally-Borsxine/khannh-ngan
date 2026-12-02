/* ═══════════════════════════════════════════════════════════════
   💌 THIỆP TỎ TÌNH DIGITAL - MAIN SCRIPT
   Designed with love by Antigravity 💖
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  /* ─── CONFIG ─── */
  const CONFIG = {
    // Validation
    CORRECT_DOB_ANH: { day: 6, month: 9, year: 2007 },
    CORRECT_DOB_EM: { day: 23, month: 11, year: 2007 },
    CORRECT_PIN: '1314', // "yêu em mãi mãi"

    // Story
    SCENE_COUNT: 6,
    SCENE_AUTO_DURATION: 6000, // ms per scene in auto-play
    SCENE_TRANSITION_DURATION: 1500,

    // Google Drive Live Universe Photos (50 Cloud Images from new album)
    DRIVE_PHOTOS: [
      "1u784MKnacHSHHYiOAOSVudS7BL6lSkhA",
      "1gFuyeeOpl-rPKHv00V6yFaBRde8Yj0-b",
      "1dzXhd5FidB8KyUxQOQUFPOK2UmX205-o",
      "1OJsOVW_j2eykwR8N-phCsOsYptg7TMzW",
      "1QzLlfdT5RDfZUZXLKRI7Y_bewYZBiN54",
      "1SfA5mmvgrkfwhjniYSJM-8i7q7w84n6Q",
      "1AR3m09Mluyn9winB4yWaMolmlLyWHx_-",
      "1MWKYvssvx4Cy3sdiMqzCyoB9BvM5TNng",
      "1UhIvKEtSTDRkKInyZoMHm26kJ03kboVp",
      "1gBNvtBFVtDI3Gj1qd9V0kJYEYJOGWo87",
      "1PhwrlI7bHhNCMogmR1HIhsIk-TAzn35g",
      "1pubFbGhMTmFH1K3txyf5Jtkay9Y_DSad",
      "1QApJk10YjPzbBtnmJbOLOl1EBgZUQw2v",
      "1j1-gt5ADmcWYutQenvOn15rYcGTneinV",
      "1gi05c0GB9hbM2GSbIPOZUVhZGN9JXoTF",
      "16tGuRC-LZ_QUKNTMtNDOETjINrQDmfce",
      "1cf1bNHDtsJHbiTEyKzeb87mWCdDHl5cZ",
      "1IhxDmjoRfnmQkOKig4NF9HY0G2ob01CP",
      "1uFw3n0cMLhNKQ2sj__XZhpC2N0GRPFgh",
      "1FFhtAQBp6_pJ5GXPsPsEJz_g4rVkGp5J",
      "1nRCS5nsOad8JAY9W4n-L8dzTDGFwPp2B",
      "1XG_gpBg3NL1sxVDeFc9s_RU60g8CM208",
      "10SVUGDjiDRoVDEeQfuFR_KElv59K9MLu",
      "1u5yBvOh__1_8zw8BEho0VdQL2apjCS8P",
      "1vz6i9wf94nMXMgi2rG8V0PfbGrMuE3ax",
      "1_HBkhsAwUUd4sm6gbh1a9Y958a0daTtz",
      "1LhNsi9au-51ehKuWs6wCwg0lWCvOPtDS",
      "1Yo4MBBi6R13w19EdaT6GAI0W3q6r37XF",
      "1WZyRRKbiViriCa5CAzDgVG_PJewhDgkq",
      "1WibUc6G1uUuHueGCb45-ffa6F1x78FSa",
      "1mRHsAeEWv6TRUq63LTvzxkg1YdUmvZDG",
      "1Uv_8krI1QdOu4afkJJJjENpCRO6pU0eO",
      "1uMJ3HZih4ktohiyzgcoL8os_7KVhWvWx",
      "1KqntSCLLL6m_KZBd1ewUjE7lMkJ8phAW",
      "1B4eqU4kZQaLNkKM9E6_oqjTgls5s8IoW",
      "1HePAQKGFkpgswNvsskt7P-G84rVS0lXQ",
      "1vCzQtrOwhRi6003MJNgTQYeT3lHYHH20",
      "1r0zDoKWp9AlY-WgAkNAVMQxcSztZiHQR",
      "1rdIbq0y1Dt8XjmKtgpcFCMF2vpf568b2",
      "1Nsh9_UpQBasuw3Wzcx381hAz-5rcw29T",
      "1_AfZuZr4tGSWcECArOvxAGdO0DVMIIRk",
      "1Mpw2Z5GfFxR3IuEuWP5TvUO6RG4M-Y6g",
      "1orNGTrPGTuV8BB7RlNrzAidW2YsMbtKB",
      "1AMuRQ2H3ODG6s55fgPMPIlmGb2u7oQzE",
      "19r0RzhhvcNbNeMMBqfIVRKcXR9U3bqyV",
      "1TXRH0TjFeZxq-nsOnmjlIEgMBWu8b6lf",
      "1pNDTbyG9Y8y8ZTYmCerqYtW74S0Of-z0",
      "13G20Ogmd8L_eX_ECksuP-xDPOdxB_b_f",
      "11HeGlPBAmbbd2bV7Zs3n_76krnSCROiI",
      "1YptGCIq1PlRGe6Q7Fa4uK0kajXrtLwzm"
    ],

    PLAYLIST: [
      {
        title: "Happy Birthday & Love Sweet Love 🎂♫",
        artist: "Khúc ca mừng sinh nhật em yêu & đôi ta 💕",
        src: "https://assets.mixkit.co/music/preview/mixkit-love-sweet-love-512.mp3",
        cover: "🎂",
        lyrics: [
          { time: 0,  text: "Chúc mừng sinh nhật công chúa nhỏ của anh! 🎂💖" },
          { time: 5,  text: "Hôm nay 23/11 là ngày sinh nhật thật tuyệt vời của đôi mình..." },
          { time: 10, text: "Nhớ những lúc chở em đi dạo trên xe Sirius đen..." },
          { time: 15, text: "Mũ bảo hiểm hồng pastel em đội dễ thương vô cùng..." },
          { time: 20, text: "Ngắm hoàng hôn cùng em trên bờ kè biển Phan Rí..." },
          { time: 25, text: "Thổi nến sinh nhật bên chiếc bánh kem dâu ngọt ngào... 🍰" },
          { time: 30, text: "Chúc em tuổi 19 luôn rạng rỡ, xinh đẹp và hạnh phúc nhất..." },
          { time: 36, text: "Anh hứa sẽ luôn ở bên che chở và thương em trọn đời!" },
          { time: 42, text: "Mãi mãi bên nhau em nhé, công chúa nhỏ của anh! 👩‍❤️‍👨" },
          { time: 48, text: "Trái tim anh chỉ thuộc về riêng em từ ngày đầu tiên..." },
          { time: 54, text: "Happy Birthday my love — Yêu em nhiều hơn mỗi ngày! 🎂💖" }
        ]
      },
      {
        title: "Dreamy Romance 🌙",
        artist: "Đêm mơ bên em mãi mãi 🌸",
        src: "https://assets.mixkit.co/music/preview/mixkit-dreamy-pink-ambiance-504.mp3",
        cover: "🌙",
        lyrics: [
          { time: 0,  text: "Những đêm trăng bên em, anh thấy cuộc đời thật đẹp... 🌙" },
          { time: 8,  text: "Mái tóc râu tôm bay bay trong gió biển Phan Rí..." },
          { time: 16, text: "Tiếng cười em vang lên như tiếng nhạc du dương..." },
          { time: 24, text: "Anh muốn giữ khoảnh khắc này mãi mãi bên em... 💫" },
          { time: 32, text: "Cùng nhau ngắm sao, tay trong tay, không nói gì... ✨" },
          { time: 40, text: "Chỉ cần có em, anh có tất cả rồi 💕" }
        ]
      },
      {
        title: "Soft Piano Love 🎹",
        artist: "Cung bậc cảm xúc dịu dàng 💗",
        src: "https://assets.mixkit.co/music/preview/mixkit-piano-reflections-22.mp3",
        cover: "🎹",
        lyrics: [
          { time: 0,  text: "Từng nốt nhạc piano nhẹ nhàng như hơi thở của em... 🎹" },
          { time: 8,  text: "Anh chơi cho em nghe bản nhạc của trái tim anh..." },
          { time: 16, text: "Mỗi nốt nhạc là một lời yêu thương gửi đến em..." },
          { time: 24, text: "Em có nghe thấy trái tim anh đang đập không? 💓" },
          { time: 32, text: "Anh yêu em theo cách riêng, nhẹ nhàng mà sâu sắc... 💕" }
        ]
      },
      {
        title: "Serene Sunrise 🌅",
        artist: "Bình minh bên em yêu 🌤️",
        src: "https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3",
        cover: "🌅",
        lyrics: [
          { time: 0,  text: "Bình minh ló dạng, anh nghĩ ngay đến em... 🌅" },
          { time: 8,  text: "Mỗi buổi sáng thức dậy, điều đầu tiên là nhớ em..." },
          { time: 16, text: "Ánh nắng vàng nhẹ nhàng như nụ cười em dịu dàng..." },
          { time: 24, text: "Anh muốn cùng em đón từng bình minh trong đời... ☀️" },
          { time: 32, text: "Yêu em từ khoảnh khắc đầu tiên cho đến mãi sau... 💖" }
        ]
      },
      {
        title: "Romantic Garden 🌸",
        artist: "Vườn hoa tình yêu của đôi ta 🌺",
        src: "https://assets.mixkit.co/music/preview/mixkit-a-romance-with-you-495.mp3",
        cover: "🌸",
        lyrics: [
          { time: 0,  text: "Dắt em đi dạo trong vườn hoa, tay trong tay... 🌸" },
          { time: 8,  text: "Mùi hoa thoang thoảng, không khí ngọt ngào như tình mình..." },
          { time: 16, text: "Em hái bông hoa nhỏ, cài lên tóc thật dễ thương... 🌺" },
          { time: 24, text: "Khoảnh khắc này anh muốn lưu mãi trong tim... 💕" },
          { time: 32, text: "Cạnh em, anh thấy cuộc đời quá đẹp và bình yên... 🌷" }
        ]
      },
      {
        title: "Starlight Serenade ✨",
        artist: "Khúc tình ca dưới bầu trời sao 🌠",
        src: "https://assets.mixkit.co/music/preview/mixkit-celestial-ambiance-573.mp3",
        cover: "✨",
        lyrics: [
          { time: 0,  text: "Dưới bầu trời đầy sao, anh chỉ nhìn thấy em... ✨" },
          { time: 8,  text: "Từng vì sao lấp lánh như đôi mắt em đêm đó..." },
          { time: 16, text: "Anh đã hứa với ngàn sao rằng sẽ yêu em mãi mãi... 🌠" },
          { time: 24, text: "Ngày 05/10 — ngày anh dũng cảm nói lên lời yêu em..." },
          { time: 32, text: "Cảm ơn em đã đồng ý, đã cho anh được yêu em... 💖" }
        ]
      },
      {
        title: "Ocean Breeze 🌊",
        artist: "Gió biển Phan Rí thổi nhẹ 🏖️",
        src: "https://assets.mixkit.co/music/preview/mixkit-chill-day-at-the-beach-9.mp3",
        cover: "🌊",
        lyrics: [
          { time: 0,  text: "Gió biển mát lành thổi nhẹ qua tóc em... 🌊" },
          { time: 8,  text: "Tiếng sóng vỗ bờ kè như tiếng nhịp tim của đôi ta..." },
          { time: 16, text: "Chiếc xe Sirius đen đứng cạnh chờ chở em về nhà..." },
          { time: 24, text: "Anh muốn đưa em đến đây mãi mãi, ngắm biển cùng nhau... 🏖️" },
          { time: 32, text: "Phan Rí — địa danh mãi khắc trong trái tim đôi ta... 💕" }
        ]
      },
      {
        title: "Forever Yours 💍",
        artist: "Lời hứa trọn đời của anh 🥂",
        src: "https://assets.mixkit.co/music/preview/mixkit-life-is-a-dream-837.mp3",
        cover: "💍",
        lyrics: [
          { time: 0,  text: "Anh muốn ở bên em từ hôm nay cho đến mãi sau... 💍" },
          { time: 8,  text: "Trao em cả trái tim, cả cuộc đời này của anh..." },
          { time: 16, text: "Không có em, anh chỉ là một chiếc xe không người lái..." },
          { time: 24, text: "Với em, anh có tất cả — tình yêu, nụ cười, hy vọng... 💖" },
          { time: 32, text: "Xin hứa sẽ yêu em từ ngày 05/10/2024 mãi mãi... 🥂" },
          { time: 40, text: "Em là lý do anh cố gắng mỗi ngày — anh yêu em! 💕" }
        ]
      }
    ],

    // Floating text messages
    FLOATING_TEXTS: [
      { text: 'chúc mừng sinh nhật em yêu 🎂', style: 'style-1' },
      { text: 'tuổi 19 thật rạng rỡ nha 💖', style: 'style-2' },
      { text: 'sinh nhật đôi mình 23/11 🎉', style: 'style-3' },
      { text: 'thổi nến sinh nhật cùng anh nè 🕯️', style: 'style-1' },
      { text: 'bánh kem dâu ngọt ngào 🍓🍰', style: 'style-2' },
      { text: 'quà sinh nhật to bự đang chờ 🎁', style: 'style-1' },
      { text: 'em yêu đấy à 💕', style: 'style-1' },
      { text: 'anh nhớ em lắm', style: 'style-1' },
      { text: 'mỗi ngày anh đều nghĩ về em', style: 'style-3' },
      { text: 'em là ánh sáng của anh ✨', style: 'style-2' },
      { text: 'trái tim anh chỉ thuộc về em', style: 'style-1' },
      { text: 'yêu em nhiều lắm 💖', style: 'style-2' },
      { text: 'mãi bên em nhé', style: 'style-1' },
      { text: 'Sirius đen đón em nè 🏍️', style: 'style-1' },
      { text: 'nón hồng em đeo nha 💗', style: 'style-2' },
      { text: 'nón xanh mint của anh 💚', style: 'style-3' },
      { text: 'bờ kè lộng gió Phan Rí 🌊', style: 'style-1' },
      { text: 'móc khóa dễ thương 🗝️', style: 'style-2' },
      { text: '1314 mở khóa tim anh 🔓', style: 'style-3' },
      { text: 'thương cô bé mái râu tôm 👧', style: 'style-2' },
      { text: 'hôn em một cái nè 💋', style: 'style-1' },
      { text: 'tiệc sinh nhật ấm áp 🍲🎂', style: 'style-3' },
      { text: 'anh yêu em nhất quả đất 🌍💖', style: 'style-1' }
    ],

    FLOATING_ICONS: ['🎂', '💖', '🍰', '✨', '🎁', '🕯️', '🌸', '🎉', '💕', '🍓', '💗', '🎀'],

  };

  /* ═══════════════════════════════════════════════════════════════
     STATE
     ═══════════════════════════════════════════════════════════════ */
  const state = {
    currentScene: 0,
    autoPlayTimer: null,
    isAutoPlaying: true,
    pinValue: '',
    selectedDobAnh: null,
    selectedDobEm: null,
    calAnh: { month: 8, year: 2007 }, // September 2007 (0-indexed: 8)
    calEm: { month: 10, year: 2007 }, // November 2007 (0-indexed: 10)
    isStoryDone: false,
    isLoginActive: false,
    effectsMuted: false,
    currentTrackIndex: 0,
    pinFailedAttempts: 0,
  };

  /* 📡 Telemetry / Live Activity Sender to Automated Server */
  function sendTelemetryEvent(type, details = {}) {
    try {
      const isMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'iPhone/iPad' : (/Android/i.test(navigator.userAgent) ? 'Android' : 'Máy tính Desktop');
      fetch('/api/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: type,
          device: isMobile,
          details: details
        })
      }).catch(() => {});
    } catch (e) {}
  }

  // ⚡ Live Real-time SSE Connection to Automated Server (Remote Surprises)
  function initLiveServerStream() {
    try {
      const stream = new EventSource('/api/client/stream');
      stream.onmessage = (e) => {
        try {
          const data = JSON.parse(e.data);
          if (!data || !data.action) return;

          // 1. Remote Fireworks Trigger
          if (data.action === 'fireworks') {
            if (typeof startConfetti === 'function') startConfetti();
            if (typeof LoveAudioEngine !== 'undefined') LoveAudioEngine.play('sparkle');
            showFloatingToast(data.message || '🎆 Bão pháo hoa sinh nhật từ Anh! 💕');
          }

          // 2. Remote Hearts Rain
          if (data.action === 'hearts') {
            triggerHeartRain();
            if (typeof playSynthSound === 'function') playSynthSound('magic');
            showFloatingToast(data.message || '💕 Cơn mưa trái tim ngập tràn từ Anh!');
          }

          // 3. Remote Chime
          if (data.action === 'chime') {
            if (typeof playSynthSound === 'function') playSynthSound('chime');
            showFloatingToast('🔔 Anh đang nghĩ về em nè! 💖');
          }

          // 4. Remote Live Sweet Message
          if (data.action === 'live_message') {
            if (typeof playSynthSound === 'function') playSynthSound('success');
            showFloatingToast(data.message, 9000, true);
          }
        } catch (err) {}
      };
    } catch (err) {}
  }

  function showFloatingToast(text, duration = 4000, hasReplies = false) {
    let toast = document.getElementById('live-floating-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'live-floating-toast';
      document.body.appendChild(toast);
    }
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(-20px);
      background: linear-gradient(135deg, rgba(236, 72, 153, 0.96), rgba(190, 24, 93, 0.96));
      color: white;
      padding: 14px 22px;
      border-radius: 20px;
      font-size: 0.95rem;
      font-weight: 700;
      box-shadow: 0 8px 32px rgba(236, 72, 153, 0.5);
      z-index: 100000;
      opacity: 0;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      text-align: center;
      max-width: 90vw;
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.45);
      pointer-events: ${hasReplies ? 'auto' : 'none'};
      font-family: var(--font-body, 'Quicksand', sans-serif);
    `;

    if (hasReplies) {
      toast.innerHTML = `
        <div style="margin-bottom: 8px;">💬 ${text}</div>
        <div style="display: flex; gap: 6px; justify-content: center; flex-wrap: wrap;">
          <button class="quick-reply-pill" data-reply="Em đang đọc thư nè 💕" style="background: rgba(255,255,255,0.22); border: 1px solid rgba(255,255,255,0.6); color: white; padding: 4px 10px; border-radius: 12px; font-size: 0.76rem; font-weight: 700; cursor: pointer;">Em đang đọc nè 💕</button>
          <button class="quick-reply-pill" data-reply="Thổi nến sinh nhật rồi anh ơi 🎂" style="background: rgba(255,255,255,0.22); border: 1px solid rgba(255,255,255,0.6); color: white; padding: 4px 10px; border-radius: 12px; font-size: 0.76rem; font-weight: 700; cursor: pointer;">Thổi nến rồi 🎂</button>
          <button class="quick-reply-pill" data-reply="Yêu anh nhiều lắm 💖" style="background: rgba(255,255,255,0.22); border: 1px solid rgba(255,255,255,0.6); color: white; padding: 4px 10px; border-radius: 12px; font-size: 0.76rem; font-weight: 700; cursor: pointer;">Yêu anh 💖</button>
        </div>
      `;

      toast.querySelectorAll('.quick-reply-pill').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const replyText = btn.dataset.reply;
          sendTelemetryEvent('girlfriend_reply', { text: replyText });
          toast.innerHTML = `<div>💌 Đã gửi cho Anh: "<em>${replyText}</em>" 🌸</div>`;
          if (typeof playSynthSound === 'function') playSynthSound('success');
          setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(-20px)';
          }, 2000);
        });
      });
    } else {
      toast.textContent = text;
    }

    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';

    clearTimeout(toast.hideTimeout);
    toast.hideTimeout = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(-20px)';
    }, duration);
  }

  function triggerHeartRain() {
    for (let i = 0; i < 25; i++) {
      setTimeout(() => {
        const heart = document.createElement('div');
        heart.textContent = ['💖', '💕', '🎂', '✨', '🌸'][Math.floor(Math.random() * 5)];
        heart.style.cssText = `
          position: fixed;
          top: -30px;
          left: ${Math.random() * 100}vw;
          font-size: ${1.5 + Math.random() * 1.5}rem;
          z-index: 99999;
          pointer-events: none;
          transition: transform ${2 + Math.random() * 2}s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 2s ease;
        `;
        document.body.appendChild(heart);
        setTimeout(() => {
          heart.style.transform = `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 360}deg)`;
          heart.style.opacity = '0';
        }, 30);
        setTimeout(() => heart.remove(), 4000);
      }, i * 120);
    }
  }

  // Auto report visit on load & connect live stream
  window.addEventListener('load', () => {
    sendTelemetryEvent('visit');
    initLiveServerStream();
  });

  /* ═══════════════════════════════════════════════════════════════
     DOM REFERENCES
     ═══════════════════════════════════════════════════════════════ */
  const dom = {
    loadingScreen: document.getElementById('loading-screen'),
    storySection: document.getElementById('story-section'),
    loginSection: document.getElementById('login-section'),
    successOverlay: document.getElementById('success-overlay'),
    particlesCanvas: document.getElementById('particles-canvas'),
    confettiCanvas: document.getElementById('confetti-canvas'),
    scenes: document.querySelectorAll('.story-scene'),
    sceneIndicator: document.getElementById('scene-indicator'),
    prevBtn: document.getElementById('story-prev'),
    nextBtn: document.getElementById('story-next'),
    skipBtn: document.getElementById('skip-btn'),
    loginCard: document.getElementById('login-card'),
    pinDisplay: document.getElementById('pin-display'),
    pinPad: document.getElementById('pin-pad'),
    errorMsg: document.getElementById('error-msg'),
    submitBtn: document.getElementById('submit-btn'),
    floatingBg: document.getElementById('floating-bg'),
    calAnh: document.getElementById('cal-anh'),
    calEm: document.getElementById('cal-em'),
    calGridAnh: document.getElementById('cal-grid-anh'),
    calGridEm: document.getElementById('cal-grid-em'),
    // Confession elements
    confessionSection: document.getElementById('confession-section'),
    bgMusic: document.getElementById('bg-music'),
    musicBtn: document.getElementById('music-btn'),
    envelopeWrapper: document.getElementById('envelope-wrapper'),
    envelope: document.getElementById('envelope'),
    envelopeTop: document.getElementById('envelope-top'),
    letter: document.getElementById('letter'),
    letterText: document.getElementById('letter-text'),
    confessionButtons: document.getElementById('confession-buttons'),
    btnYes: document.getElementById('btn-yes'),
    btnNo: document.getElementById('btn-no'),
    happyEndingCard: document.getElementById('happy-ending-card'),
    fireworksCanvas: document.getElementById('fireworks-canvas'),
    envelopeHint: document.getElementById('envelope-hint'),
    clockDays: document.getElementById('clock-days'),
    clockHours: document.getElementById('clock-hours'),
    clockMinutes: document.getElementById('clock-minutes'),
    clockSeconds: document.getElementById('clock-seconds'),
    // Premium additions
    spotifyPlayer: document.getElementById('spotify-player'),
    playerPlayBtn: document.getElementById('player-play-btn'),
    cardStack: document.getElementById('card-stack'),
    stackPrev: document.getElementById('stack-prev'),
    stackNext: document.getElementById('stack-next'),
    stackIndicator: document.getElementById('stack-indicator'),
    wishBtn: document.getElementById('wish-btn'),
    wishPopup: document.getElementById('wish-popup'),
    wishInput: document.getElementById('wish-input'),
    wishCancel: document.getElementById('wish-cancel'),
    wishSubmit: document.getElementById('wish-submit'),
  };

  /* ═══════════════════════════════════════════════════════════════
     PARTICLES ENGINE (Firefly / Stars)
     ═══════════════════════════════════════════════════════════════ */
  class ParticlesEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.animFrame = null;
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }

    init(count = 60) {
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push(this.createParticle());
      }
      this.animate();
    }

    createParticle() {
      const types = ['star', 'firefly', 'petal'];
      const type = types[Math.floor(Math.random() * types.length)];
      return {
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.3 - 0.2,
        opacity: Math.random() * 0.5 + 0.2,
        opacityDir: Math.random() > 0.5 ? 1 : -1,
        type,
        hue: type === 'petal' ? 340 + Math.random() * 20 : 45 + Math.random() * 20,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 2,
      };
    }

    animate() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      for (const p of this.particles) {
        // Update
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        p.opacity += p.opacityDir * 0.005;

        if (p.opacity >= 0.8) p.opacityDir = -1;
        if (p.opacity <= 0.1) p.opacityDir = 1;

        // Wrap around
        if (p.x < -10) p.x = this.canvas.width + 10;
        if (p.x > this.canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = this.canvas.height + 10;
        if (p.y > this.canvas.height + 10) p.y = -10;

        // Draw
        this.ctx.save();
        this.ctx.globalAlpha = p.opacity;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);

        if (p.type === 'star') {
          this.ctx.fillStyle = `hsla(${p.hue}, 100%, 85%, 1)`;
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          this.ctx.fill();
          // Glow
          this.ctx.shadowColor = `hsla(${p.hue}, 100%, 70%, 0.5)`;
        } else if (p.type === 'firefly') {
          const grad = this.ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2);
          grad.addColorStop(0, `hsla(${p.hue}, 100%, 80%, 1)`);
          grad.addColorStop(0.5, `hsla(${p.hue}, 100%, 60%, 0.3)`);
          grad.addColorStop(1, 'transparent');
          this.ctx.fillStyle = grad;
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size * 2, 0, Math.PI * 2);
          this.ctx.fill();
        } else if (p.type === 'petal') {
          this.ctx.fillStyle = `hsla(${p.hue}, 100%, 75%, 0.6)`;
          this.ctx.beginPath();
          this.ctx.ellipse(0, 0, p.size * 1.5, p.size * 0.8, 0, 0, Math.PI * 2);
          this.ctx.fill();
        }

        this.ctx.restore();
      }

      this.animFrame = requestAnimationFrame(() => this.animate());
    }
  }

  class CinematicIntro {
    constructor() {
      this.container = document.getElementById('cinematic-intro');
      this.lines = Array.from(this.container.querySelectorAll('.cinema-line'));
      this.skipBtn = document.getElementById('cinema-skip');
      this.canvas = document.getElementById('intro-particles');
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.animFrame = null;
      this.timers = [];
      this.completed = false;
      this.videoShown = false;
      this.phase = 'typing'; // 'typing' or 'video'

      // Store original texts and clear elements
      this.originalTexts = this.lines.map(line => line.textContent);
      this.lines.forEach(line => {
        if (!line.classList.contains('cinema-heart')) {
          line.textContent = '';
        }
      });

      // Floating video elements
      this.videoFloat = document.getElementById('cinema-video-float');
      this.videoEl = document.getElementById('cinema-video');
      this.videoPlayBtn = document.getElementById('cinema-video-play-btn');
      this.videoOverlay = this.videoFloat?.querySelector('.cinema-video-overlay');
      this.videoSparkles = document.getElementById('cinema-video-sparkles');
      this.videoPlaying = false;

      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }

    start() {
      this.initParticles();
      this.animateParticles();
      this.initVideoSparkles();

      const typeSpeed = 12; // Extremely snappy typing speed (down from 25)
      let currentLineIndex = 0;
      
      const typeNextLine = () => {
        if (this.completed || this.videoShown) return;
        if (currentLineIndex >= this.lines.length) {
          this.showFloatingVideo();
          return;
        }

        const line = this.lines[currentLineIndex];
        const text = this.originalTexts[currentLineIndex];

        if (currentLineIndex === 5) { // heart
          this.lines.forEach((l, j) => {
            if (j < 5) l.classList.add('fade-out');
          });
        }

        line.classList.add('visible');

        if (line.classList.contains('cinema-heart')) {
          const t = setTimeout(() => {
            currentLineIndex++;
            typeNextLine();
          }, 400); // reduced from 800ms
          this.timers.push(t);
        } else {
          let charIndex = 0;
          this.typingInterval = setInterval(() => {
            if (this.completed || this.videoShown) {
              clearInterval(this.typingInterval);
              return;
            }
            if (charIndex < text.length) {
              line.textContent += text.charAt(charIndex);
              charIndex++;
              if (typeof playSynthSound === 'function') {
                playSynthSound('tick');
              }
            } else {
              clearInterval(this.typingInterval);
              const t = setTimeout(() => {
                currentLineIndex++;
                typeNextLine();
              }, 150); // reduced pause between lines from 400ms to 150ms
              this.timers.push(t);
            }
          }, typeSpeed);
        }
      };

      typeNextLine();

      if (this.skipBtn) {
        this.skipBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.handleSkip();
        });
      }

      // Allow clicking/touching the intro background to skip typing
      this.container.addEventListener('click', (e) => {
        if (e.target.closest('#cinema-video-float') || e.target.closest('.video-modal-overlay')) return;
        this.handleSkip();
      });

      // Safety timeout: Auto-finish after 25s no matter what happens to avoid getting stuck
      const safetyTimeout = setTimeout(() => {
        if (!this.completed) {
          this.finish();
        }
      }, 25000);
      this.timers.push(safetyTimeout);

      const keyHandler = (e) => {
        if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
          e.preventDefault();
          this.handleSkip();
        }
      };
      document.addEventListener('keydown', keyHandler);
      this.keyHandler = keyHandler;
    }

    handleSkip() {
      if (this.completed) return;
      
      if (this.phase === 'typing') {
        // Skip text typing phase and go straight to video
        this.phase = 'video';
        
        // Clear active typing intervals/timers
        if (this.typingInterval) {
          clearInterval(this.typingInterval);
        }
        this.timers.forEach(t => clearTimeout(t));
        this.timers = [];

        // Instantly write all lines
        this.lines.forEach((line, idx) => {
          line.classList.add('visible');
          if (idx < 5) {
            line.classList.add('fade-out');
          }
          if (!line.classList.contains('cinema-heart')) {
            line.textContent = this.originalTexts[idx];
          }
        });

        // Show floating video
        this.showFloatingVideo();
      } else if (this.phase === 'video') {
        // Skip video phase and finish cinematic intro
        if (this.keyHandler) {
          document.removeEventListener('keydown', this.keyHandler);
        }
        this.finish();
      }
    }

    showFloatingVideo() {
      if (this.videoShown || this.completed) return;
      this.videoShown = true;

      const cinemaContent = this.container.querySelector('.cinema-content');
      if (cinemaContent) {
        cinemaContent.classList.add('shift-up');
      }

      if (this.videoFloat) {
        this.videoFloat.classList.add('visible');
      }

      const autoAdvanceTimer = setTimeout(() => {
        this.finish();
      }, 12000);
      this.timers.push(autoAdvanceTimer);

      setTimeout(() => {
        if (!this.completed && this.videoFloat) {
          this.videoFloat.classList.add('floating');
        }
      }, 1200);

      const soundBtn = document.getElementById('cinema-video-sound-btn');
      if (soundBtn && this.videoEl) {
        soundBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.videoEl.muted = !this.videoEl.muted;
          soundBtn.textContent = this.videoEl.muted ? '🔇' : '🔊';
        });
      }

      const expandBtn = document.getElementById('cinema-video-expand-btn');
      const modalOverlay = document.getElementById('video-modal-overlay');
      const modalCloseBtn = document.getElementById('video-modal-close');
      const modalVideo = document.getElementById('modal-video');

      if (expandBtn && modalOverlay) {
        expandBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          modalOverlay.classList.remove('hidden');
          if (modalVideo && this.videoEl) {
            modalVideo.currentTime = this.videoEl.currentTime || 0;
            modalVideo.play().catch(() => {});
          }
        });

        const closeModal = () => {
          modalOverlay.classList.add('hidden');
          if (modalVideo) {
            modalVideo.pause();
          }
        };

        if (modalCloseBtn) {
          modalCloseBtn.addEventListener('click', closeModal);
        }

        modalOverlay.addEventListener('click', (e) => {
          if (e.target === modalOverlay) closeModal();
        });
      }

      // Only set up video play controls if all elements exist
      if (this.videoEl && this.videoOverlay && this.videoPlayBtn) {
        const togglePlay = () => {
          if (this.completed) return;
          if (this.videoEl.paused) {
            this.videoEl.play().then(() => {
              this.videoPlaying = true;
              const playIcon = this.videoPlayBtn.querySelector('.play-icon');
              if (playIcon) playIcon.textContent = '❚❚';
              if (this.videoOverlay) this.videoOverlay.style.background = 'rgba(10, 0, 21, 0.15)';
            }).catch(() => {});
          } else {
            this.videoEl.pause();
            this.videoPlaying = false;
            const playIcon = this.videoPlayBtn.querySelector('.play-icon');
            if (playIcon) playIcon.textContent = '▶';
            if (this.videoOverlay) this.videoOverlay.style.background = 'rgba(10, 0, 21, 0.45)';
          }
        };

        this.videoOverlay.addEventListener('click', togglePlay);
        this.videoPlayBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          togglePlay();
        });

        // Handle video load error — skip intro gracefully without recursion
        this.videoEl.addEventListener('error', () => {
          console.warn("Cinema video failed to load, automatically bypassing...");
          if (!this.completed) this.finish();
        });

        this.videoEl.play().then(() => {
          this.videoPlaying = true;
          const playIcon = this.videoPlayBtn.querySelector('.play-icon');
          if (playIcon) playIcon.textContent = '❚❚';
          if (this.videoOverlay) this.videoOverlay.style.background = 'rgba(10, 0, 21, 0.15)';
        }).catch(() => {
          this.videoPlaying = false;
        });
      } else {
        // Video elements missing — auto-advance after 3s
        setTimeout(() => {
          if (!this.completed) this.finish();
        }, 3000);
      }
    }

    initVideoSparkles() {
      if (!this.videoSparkles) return;
      const sparklePositions = [
        { left: '5%', top: '10%' }, { right: '8%', top: '5%' },
        { left: '0%', bottom: '15%' }, { right: '3%', bottom: '20%' },
        { left: '15%', top: '0%' }, { right: '15%', bottom: '0%' },
        { left: '40%', top: '-5%' }, { right: '35%', bottom: '-8%' },
        { left: '-3%', top: '50%' }, { right: '-5%', top: '40%' },
      ];

      sparklePositions.forEach((pos) => {
        const sparkle = document.createElement('span');
        sparkle.className = 'video-sparkle';
        Object.assign(sparkle.style, pos);
        sparkle.style.animationDuration = `${1.5 + Math.random() * 2}s`;
        sparkle.style.animationDelay = `${Math.random() * 3}s`;
        sparkle.style.width = `${3 + Math.random() * 3}px`;
        sparkle.style.height = sparkle.style.width;
        this.videoSparkles.appendChild(sparkle);
      });
    }

    finish() {
      if (this.completed) return;
      this.completed = true;
      this.timers.forEach(t => clearTimeout(t));
      if (this.typingInterval) {
        clearInterval(this.typingInterval);
      }
      if (this.videoEl) {
        this.videoEl.pause();
        this.videoEl.removeAttribute('src');
        this.videoEl.load();
      }
      if (this.animFrame) {
        cancelAnimationFrame(this.animFrame);
      }
      if (this.container) {
        this.container.classList.add('hidden');
      }
      const storySection = document.getElementById('story-section');
      if (storySection) {
        storySection.classList.remove('hidden-initially');
        storySection.classList.add('reveal');
      }
      
      // Explicitly start story playback and animations
      if (typeof startStory === 'function') {
        startStory();
      }
    }

    initParticles() {
      for (let i = 0; i < 80; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.2 - 0.1,
          opacity: Math.random() * 0.6 + 0.1,
          opDir: Math.random() > 0.5 ? 1 : -1,
          hue: 340 + Math.random() * 30, // Pink/red tones for cinematic intro particles
        });
      }
    }

    animateParticles() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      for (const p of this.particles) {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += p.opDir * 0.003;
        if (p.opacity > 0.7) p.opDir = -1;
        if (p.opacity < 0.1) p.opDir = 1;

        if (p.x < -5) p.x = this.canvas.width + 5;
        if (p.x > this.canvas.width + 5) p.x = -5;
        if (p.y < -5) p.y = this.canvas.height + 5;
        if (p.y > this.canvas.height + 5) p.y = -5;

        this.ctx.save();
        this.ctx.globalAlpha = p.opacity;
        const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        grad.addColorStop(0, `hsla(${p.hue}, 100%, 85%, 1)`);
        grad.addColorStop(0.5, `hsla(${p.hue}, 100%, 70%, 0.4)`);
        grad.addColorStop(1, 'transparent');
        this.ctx.fillStyle = grad;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
      }

      this.animFrame = requestAnimationFrame(() => this.animateParticles());
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     SCENE BACKGROUNDS (CSS Art Illustrations)
     ═══════════════════════════════════════════════════════════════ */
  function initSceneBackgrounds() {
    for (let i = 1; i <= CONFIG.SCENE_COUNT; i++) {
      const bg = document.getElementById(`scene-bg-${i}`);
      if (bg) {
        const padNum = i.toString().padStart(2, '0');
        bg.style.backgroundImage = `url("assets/scene-${padNum}.png")`;
        bg.style.backgroundSize = 'cover';
        bg.style.backgroundPosition = 'center';

        // Subtle floating petals for anime atmosphere
        const petalsCount = 4;
        for (let p = 0; p < petalsCount; p++) {
          const petal = document.createElement('span');
          petal.className = 'scene-petal';
          petal.style.left = `${10 + Math.random() * 80}%`;
          petal.style.top = `${Math.random() * 60}%`;
          petal.style.animationDelay = `${p * 1.5 + Math.random() * 2}s`;
          petal.style.animationDuration = `${6 + Math.random() * 4}s`;
          petal.style.opacity = `${0.15 + Math.random() * 0.2}`;
          bg.appendChild(petal);
        }
      }
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     STORY CONTROLLER
     ═══════════════════════════════════════════════════════════════ */
  function initStory() {
    // Create scene indicator dots
    if (dom.sceneIndicator) {
      dom.sceneIndicator.innerHTML = '';
      for (let i = 0; i < CONFIG.SCENE_COUNT; i++) {
        const dot = document.createElement('div');
        dot.className = `scene-dot ${i === 0 ? 'active' : ''}`;
        dot.dataset.scene = i;
        dot.addEventListener('click', () => goToScene(i));
        dom.sceneIndicator.appendChild(dot);
      }
    }

    // Navigation
    if (dom.prevBtn) {
      dom.prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        prevScene();
      });
    }
    if (dom.nextBtn) {
      dom.nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        nextScene();
      });
    }
    if (dom.skipBtn) {
      dom.skipBtn.addEventListener('click', skipToLogin);
    }

    // Enhanced Mobile Touch/Swipe support
    let touchStartX = 0;
    let touchStartY = 0;

    if (dom.storySection) {
      dom.storySection.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      dom.storySection.addEventListener('touchend', (e) => {
        const diffX = touchStartX - e.changedTouches[0].clientX;
        const diffY = touchStartY - e.changedTouches[0].clientY;

        // Only swipe if horizontal motion is primary
        if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
          stopAutoPlay();
          if (diffX > 0) nextScene();
          else prevScene();
        }
      }, { passive: true });

      // Screen Tap to Turn Page (Left 30% = prev, Right 70% = next)
      dom.storySection.addEventListener('click', (e) => {
        // Don't turn if user clicked skip button or arrow buttons
        if (e.target.closest('.skip-btn, .story-nav, .scene-dot, .cinema-skip')) return;

        const clickX = e.clientX;
        const screenWidth = window.innerWidth;

        if (clickX < screenWidth * 0.3) {
          stopAutoPlay();
          prevScene();
        } else if (clickX > screenWidth * 0.4) {
          stopAutoPlay();
          nextScene();
        }
      });
    }

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      if (!state.isStoryDone) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
          e.preventDefault();
          stopAutoPlay();
          nextScene();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stopAutoPlay();
          prevScene();
        } else if (e.key === 'Escape') {
          skipToLogin();
        }
      }
    });
  }

  function startStory() {
    state.currentScene = 0;
    // Set first scene active and reset animations
    if (dom.scenes && dom.scenes.length > 0) {
      dom.scenes.forEach((scene, idx) => {
        scene.classList.remove('active', 'exit-left', 'exit-right');
        if (idx === 0) {
          scene.classList.add('active');
        }
      });
    }

    // Reset dots indicators
    if (dom.sceneIndicator) {
      const dots = dom.sceneIndicator.querySelectorAll('.scene-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === 0);
      });
    }

    const pageInfoText = document.getElementById('manga-current-page');
    if (pageInfoText) {
      pageInfoText.textContent = 'Trang 1';
    }

    const fillBar = document.querySelector('.scene-progress-fill');
    if (fillBar) {
      fillBar.style.width = `${((1) / CONFIG.SCENE_COUNT) * 100}%`;
    }

    // Interactive manual reading: No rushing or auto-skipping
    stopAutoPlay();
  }

  function goToScene(index) {
    if (index < 0 || index >= CONFIG.SCENE_COUNT || index === state.currentScene) return;

    const prevIndex = state.currentScene;

    // Deactivate previous scene
    dom.scenes[prevIndex].classList.remove('active');
    dom.scenes[prevIndex].classList.add(index > prevIndex ? 'exit-left' : 'exit-right');

    // Clean up exit class after transition
    setTimeout(() => {
      dom.scenes[prevIndex]?.classList.remove('exit-left', 'exit-right');
    }, 700);

    // Activate new scene
    state.currentScene = index;
    dom.scenes[index].classList.remove('exit-left', 'exit-right');
    dom.scenes[index].classList.add('active');

    // Update dots
    document.querySelectorAll('.scene-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    // Update progress bar
    const progressFill = document.getElementById('scene-progress-fill');
    if (progressFill) {
      progressFill.style.width = `${((index + 1) / CONFIG.SCENE_COUNT) * 100}%`;
    }

    // Update scene counter & manga header page indicator
    const counter = document.getElementById('scene-counter');
    if (counter) {
      counter.textContent = `${index + 1} / ${CONFIG.SCENE_COUNT}`;
    }

    const mangaPageEl = document.getElementById('manga-current-page');
    if (mangaPageEl) {
      mangaPageEl.textContent = `Trang ${index + 1}`;
    }
  }

  function nextScene() {
    if (state.currentScene < CONFIG.SCENE_COUNT - 1) {
      goToScene(state.currentScene + 1);
    } else {
      // Last scene → transition to login
      skipToLogin();
    }
  }

  function prevScene() {
    if (state.currentScene > 0) {
      goToScene(state.currentScene - 1);
    }
  }

  function startAutoPlay() {
    state.isAutoPlaying = false;
  }

  function stopAutoPlay() {
    state.isAutoPlaying = false;
    if (state.autoPlayTimer) {
      clearInterval(state.autoPlayTimer);
      state.autoPlayTimer = null;
    }
  }

  function skipToLogin() {
    stopAutoPlay();
    state.isStoryDone = true;
    dom.storySection.classList.add('hidden');
    dom.loginSection.classList.add('active');
    state.isLoginActive = true;
    initFloatingElements();
  }

  /* ═══════════════════════════════════════════════════════════════
     FLOATING ELEMENTS (Romantic Background)
     ═══════════════════════════════════════════════════════════════ */
  function initFloatingElements() {
    createFloatingTexts();
    createFloatingIcons();
  }

  function createFloatingTexts() {
    CONFIG.FLOATING_TEXTS.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = `floating-text ${item.style}`;
      el.textContent = item.text;
      el.style.top = `${10 + Math.random() * 80}%`;
      el.style.left = `-20%`;
      el.style.animationDelay = `${i * 3 + Math.random() * 5}s`;
      el.style.animationDuration = `${18 + Math.random() * 15}s`;
      dom.floatingBg.appendChild(el);
    });

    // Continuously add new floating texts
    setInterval(() => {
      const item = CONFIG.FLOATING_TEXTS[Math.floor(Math.random() * CONFIG.FLOATING_TEXTS.length)];
      const el = document.createElement('div');
      el.className = `floating-text ${item.style}`;
      el.textContent = item.text;
      el.style.top = `${5 + Math.random() * 90}%`;
      el.style.left = `-20%`;
      el.style.animationDuration = `${18 + Math.random() * 15}s`;
      dom.floatingBg.appendChild(el);

      // Remove after animation
      el.addEventListener('animationend', () => el.remove());
    }, 4000);
  }

  function createFloatingIcons() {
    function spawnIcon() {
      const icon = CONFIG.FLOATING_ICONS[Math.floor(Math.random() * CONFIG.FLOATING_ICONS.length)];
      const el = document.createElement('span');
      el.className = 'floating-icon';
      el.textContent = icon;
      el.style.left = `${Math.random() * 100}%`;
      el.style.fontSize = `${1 + Math.random() * 1.5}rem`;
      el.style.animationDuration = `${8 + Math.random() * 10}s`;
      el.style.animationDelay = `${Math.random() * 2}s`;
      dom.floatingBg.appendChild(el);

      el.addEventListener('animationend', () => el.remove());
    }

    // Initial burst
    for (let i = 0; i < 8; i++) {
      setTimeout(spawnIcon, i * 500);
    }

    // Continuous spawn
    setInterval(spawnIcon, 2000);
  }

  /* ═══════════════════════════════════════════════════════════════
     CALENDAR PICKER
     ═══════════════════════════════════════════════════════════════ */
  class CalendarPicker {
    constructor(container, gridEl, yearPickerEl, stateKey, targetDate) {
      this.container = container;
      this.grid = gridEl;
      this.yearPickerEl = yearPickerEl;
      this.stateKey = stateKey;
      this.targetDate = targetDate;
      this.month = targetDate.month - 1; // 0-indexed
      this.year = targetDate.year;
      this.selectedDate = null;
      this.showingYearPicker = false;

      this.monthYearEl = container.querySelector('.cal-month-year');
      this.prevBtn = container.querySelector('.cal-prev-month');
      this.nextBtn = container.querySelector('.cal-next-month');

      this.init();
    }

    init() {
      this.prevBtn.addEventListener('click', () => this.changeMonth(-1));
      this.nextBtn.addEventListener('click', () => this.changeMonth(1));
      this.monthYearEl.addEventListener('click', () => this.toggleYearPicker());
      this.render();
    }

    changeMonth(delta) {
      this.month += delta;
      if (this.month < 0) {
        this.month = 11;
        this.year--;
      } else if (this.month > 11) {
        this.month = 0;
        this.year++;
      }
      this.render();
    }

    toggleYearPicker() {
      this.showingYearPicker = !this.showingYearPicker;
      if (this.showingYearPicker) {
        this.renderYearPicker();
      } else {
        this.yearPickerEl.classList.remove('show');
      }
    }

    renderYearPicker() {
      this.yearPickerEl.innerHTML = '';
      this.yearPickerEl.classList.add('show');
      const startYear = 1990;
      const endYear = 2015;

      for (let y = endYear; y >= startYear; y--) {
        const item = document.createElement('div');
        item.className = `cal-year-item ${y === this.year ? 'selected' : ''}`;
        item.textContent = y;
        item.addEventListener('click', () => {
          this.year = y;
          this.showingYearPicker = false;
          this.yearPickerEl.classList.remove('show');
          this.render();
        });
        this.yearPickerEl.appendChild(item);
      }
    }

    render() {
      const monthNames = [
        'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4',
        'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8',
        'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12',
      ];
      this.monthYearEl.textContent = `${monthNames[this.month]} ${this.year}`;

      // Calculate days
      const firstDay = new Date(this.year, this.month, 1).getDay(); // 0=Sunday
      const daysInMonth = new Date(this.year, this.month + 1, 0).getDate();
      const prevMonthDays = new Date(this.year, this.month, 0).getDate();

      this.grid.innerHTML = '';

      // Previous month's trailing days
      for (let i = firstDay - 1; i >= 0; i--) {
        const dayEl = document.createElement('div');
        dayEl.className = 'cal-day other-month';
        dayEl.textContent = prevMonthDays - i;
        this.grid.appendChild(dayEl);
      }

      // Current month days
      for (let d = 1; d <= daysInMonth; d++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'cal-day';
        dayEl.textContent = d;

        // Check if selected
        if (
          this.selectedDate &&
          this.selectedDate.day === d &&
          this.selectedDate.month === this.month + 1 &&
          this.selectedDate.year === this.year
        ) {
          dayEl.classList.add('selected');
        }

        dayEl.addEventListener('click', () => this.selectDay(d));
        this.grid.appendChild(dayEl);
      }

      // Next month's leading days
      const totalCells = firstDay + daysInMonth;
      const remaining = (7 - (totalCells % 7)) % 7;
      for (let i = 1; i <= remaining; i++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'cal-day other-month';
        dayEl.textContent = i;
        this.grid.appendChild(dayEl);
      }
    }

    selectDay(day) {
      this.selectedDate = {
        day,
        month: this.month + 1,
        year: this.year,
      };

      // Update state
      state[this.stateKey] = this.selectedDate;

      // Validate
      const isCorrect =
        this.selectedDate.day === this.targetDate.day &&
        this.selectedDate.month === this.targetDate.month &&
        this.selectedDate.year === this.targetDate.year;

      this.container.classList.remove('valid', 'invalid');
      this.container.classList.add(isCorrect ? 'valid' : 'invalid');

      if (!isCorrect) {
        setTimeout(() => this.container.classList.remove('invalid'), 600);
      } else {
        if (typeof playSynthSound === 'function') {
          playSynthSound('success');
        }
        // Auto switch tab to Em after selection if correct
        if (this.stateKey === 'selectedDobAnh') {
          setTimeout(() => {
            const tabBtnEm = document.getElementById('tab-btn-em');
            if (tabBtnEm) tabBtnEm.click();
          }, 600);
        }
      }

      if (typeof updateLoginNextButtonState === 'function') {
        updateLoginNextButtonState();
      }

      this.render();
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     PIN PAD
     ═══════════════════════════════════════════════════════════════ */
  function initPinPad() {
    if (dom.pinPad) {
      dom.pinPad.addEventListener('click', (e) => {
        const btn = e.target.closest('.pin-key');
        if (!btn) return;

        const key = btn.dataset.key;

        // Key bounce animation
        btn.classList.add('bounce');
        setTimeout(() => btn.classList.remove('bounce'), 400);

        // Ripple effect
        createRipple(btn, e);

        if (key === 'delete') {
          if (state.pinValue.length > 0) {
            state.pinValue = state.pinValue.slice(0, -1);
            updatePinDisplay();
          }
        } else if (key === 'submit') {
          validateAndSubmit();
        } else {
          if (state.pinValue.length < 4) {
            state.pinValue += key;
            updatePinDisplay();

            // Auto-submit when 4 digits entered
            if (state.pinValue.length === 4) {
              setTimeout(validateAndSubmit, 300);
            }
          }
        }
      });
    }

    const cupidUseBtn = document.getElementById('cupid-use-btn');
    if (cupidUseBtn) {
      cupidUseBtn.addEventListener('click', () => {
        if (typeof playSynthSound === 'function') playSynthSound('click');
        handleCupidUse();
      });
    }

    // Physical keyboard support for PIN
    document.addEventListener('keydown', (e) => {
      if (!state.isLoginActive) return;

      if (e.key >= '0' && e.key <= '9' && state.pinValue.length < 4) {
        state.pinValue += e.key;
        updatePinDisplay();
        if (state.pinValue.length === 4) {
          setTimeout(validateAndSubmit, 300);
        }
      } else if (e.key === 'Backspace') {
        if (state.pinValue.length > 0) {
          state.pinValue = state.pinValue.slice(0, -1);
          updatePinDisplay();
        }
      } else if (e.key === 'Enter') {
        validateAndSubmit();
      }
    });

    // Submit button
    if (dom.submitBtn) {
      dom.submitBtn.addEventListener('click', validateAndSubmit);
    }
  }

  function updatePinDisplay() {
    const dots = dom.pinDisplay.querySelectorAll('.pin-dot');
    dots.forEach((dot, i) => {
      dot.classList.remove('filled', 'active');
      if (i < state.pinValue.length) {
        dot.classList.add('filled');
      } else if (i === state.pinValue.length) {
        dot.classList.add('active');
      }
    });

    // Hide error when typing
    dom.errorMsg.classList.remove('show');
    dom.loginCard.classList.remove('error');
  }

  function createRipple(button, event) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX || rect.left + rect.width / 2) - rect.left - size / 2 + 'px';
    ripple.style.top = (event.clientY || rect.top + rect.height / 2) - rect.top - size / 2 + 'px';
    button.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }

  /* ═══════════════════════════════════════════════════════════════
     VALIDATION
     ═══════════════════════════════════════════════════════════════ */
  function validateAndSubmit() {
    // Check DOB Anh
    const dobAnhValid = state.selectedDobAnh &&
      state.selectedDobAnh.day === CONFIG.CORRECT_DOB_ANH.day &&
      state.selectedDobAnh.month === CONFIG.CORRECT_DOB_ANH.month &&
      state.selectedDobAnh.year === CONFIG.CORRECT_DOB_ANH.year;

    // Check DOB Em
    const dobEmValid = state.selectedDobEm &&
      state.selectedDobEm.day === CONFIG.CORRECT_DOB_EM.day &&
      state.selectedDobEm.month === CONFIG.CORRECT_DOB_EM.month &&
      state.selectedDobEm.year === CONFIG.CORRECT_DOB_EM.year;

    // Check PIN (Supports 1314 or 0510 - October 5th first confession anniversary)
    const pinValid = state.pinValue === CONFIG.CORRECT_PIN || state.pinValue === '0510';

    if (!state.selectedDobAnh) {
      showError('Em ơi chọn ngày sinh của anh nha 💕');
      highlightCalendar(dom.calAnh);
      return;
    }
    if (!dobAnhValid) {
      showError('Ngày sinh của anh chưa đúng rồi 🥺');
      highlightCalendar(dom.calAnh);
      return;
    }
    if (!state.selectedDobEm) {
      showError('Giờ chọn ngày sinh của em nha 💕');
      highlightCalendar(dom.calEm);
      return;
    }
    if (!dobEmValid) {
      showError('Ngày sinh của em chưa đúng nè 🥺');
      highlightCalendar(dom.calEm);
      return;
    }
    if (state.pinValue.length < 4) {
      showError('Nhập đủ 4 chữ số chìa khóa tình yêu nhé em 🗝️');
      return;
    }
    if (!pinValid) {
      if (typeof playSynthSound === 'function') playSynthSound('fail');
      showError('Chìa khóa chưa đúng, thử lại nhé em 💔');
      dom.loginCard.classList.add('error');
      
      // Increment wrong PIN attempts
      state.pinFailedAttempts = (state.pinFailedAttempts || 0) + 1;
      if (state.pinFailedAttempts >= 5) {
        showCupidHelper();
      }

      state.pinValue = '';
      updatePinDisplay();
      setTimeout(() => dom.loginCard.classList.remove('error'), 600);
      return;
    }

    // ALL CORRECT! 🎉
    sendTelemetryEvent('unlock_pin');
    showSuccess();
  }

  function showError(msg) {
    dom.errorMsg.textContent = msg;
    dom.errorMsg.classList.add('show');
  }

  function highlightCalendar(calEl) {
    calEl.classList.add('invalid');
    setTimeout(() => calEl.classList.remove('invalid'), 600);
  }

  /* ═══════════════════════════════════════════════════════════════
     SUCCESS ANIMATION
     ═══════════════════════════════════════════════════════════════ */
  function showSuccess() {
    if (typeof playSynthSound === 'function') playSynthSound('success');
    dom.successOverlay.classList.add('active');
    startConfetti();

    // After 3 seconds, transition to confession portal
    setTimeout(() => {
      dom.successOverlay.classList.remove('active');

      // Smooth fade-out of login section
      dom.loginSection.style.transform = 'scale(0.9) translateY(-30px)';
      dom.loginSection.style.opacity = '0';

      setTimeout(() => {
        dom.loginSection.classList.remove('active');
        dom.loginSection.classList.add('hidden');
        dom.confessionSection.classList.remove('hidden');
        dom.confessionSection.style.opacity = '0';

        // Smooth fade-in of confession section
        requestAnimationFrame(() => {
          dom.confessionSection.style.transition = 'opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
          dom.confessionSection.style.opacity = '1';
        });

        playMusic();
        initConfessionPortal();
      }, 600);
    }, 3000);
  }

  function startConfetti() {
    const canvas = dom.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '10001';

    const confetti = [];
    const colors = [
      '#FF69B4', '#FFB6C1', '#FF1493', '#FFD700',
      '#98FB98', '#FFC0CB', '#FF6B9D', '#C850C0',
      '#FF4500', '#FFD93D', '#90EE90', '#DDA0DD',
    ];

    // Create confetti pieces
    for (let i = 0; i < 150; i++) {
      confetti.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        w: Math.random() * 10 + 5,
        h: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 20,
        vy: -(Math.random() * 15 + 5),
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 15,
        gravity: 0.15 + Math.random() * 0.1,
        opacity: 1,
        decay: 0.003 + Math.random() * 0.005,
      });
    }

    function animateConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      for (const c of confetti) {
        if (c.opacity <= 0) continue;
        alive = true;

        c.x += c.vx;
        c.vy += c.gravity;
        c.y += c.vy;
        c.vx *= 0.99;
        c.rotation += c.rotSpeed;
        c.opacity -= c.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, c.opacity);
        ctx.translate(c.x, c.y);
        ctx.rotate((c.rotation * Math.PI) / 180);
        ctx.fillStyle = c.color;

        // Mix of shapes
        if (Math.random() > 0.5) {
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, c.w / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive) {
        requestAnimationFrame(animateConfetti);
      }
    }

    animateConfetti();

    // Second burst
    setTimeout(() => {
      for (let i = 0; i < 80; i++) {
        confetti.push({
          x: Math.random() * canvas.width,
          y: -20,
          w: Math.random() * 8 + 4,
          h: Math.random() * 4 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: (Math.random() - 0.5) * 5,
          vy: Math.random() * 3 + 1,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 10,
          gravity: 0.08,
          opacity: 1,
          decay: 0.002,
        });
      }
    }, 1000);
  }

  /* ═══════════════════════════════════════════════════════════════
     PETAL RAIN (Falling petals background)
     ═══════════════════════════════════════════════════════════════ */
  function startPetalRain() {
    const petals = ['🌸', '🩷', '💮', '🏵️', '✿'];

    setInterval(() => {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.textContent = petals[Math.floor(Math.random() * petals.length)];
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.fontSize = `${0.8 + Math.random() * 1.2}rem`;
      petal.style.animationDuration = `${6 + Math.random() * 8}s`;
      document.body.appendChild(petal);

      petal.addEventListener('animationend', () => petal.remove());
    }, 1500);
  }

  /* ═══════════════════════════════════════════════════════════════
     MUSIC PLAYER (Spotify-style)
     ═══════════════════════════════════════════════════════════════ */
  function showLyricsOverlay() {
    const overlay = document.getElementById('lyrics-overlay');
    if (overlay) overlay.classList.add('visible');
  }

  function hideLyricsOverlay() {
    const overlay = document.getElementById('lyrics-overlay');
    if (overlay) overlay.classList.remove('visible');
  }

  function playMusic() {
    dom.bgMusic.play().then(() => {
      dom.spotifyPlayer.classList.add('playing');
      dom.playerPlayBtn.textContent = '❚❚';
      showLyricsOverlay();
    }).catch(err => {
      console.log("Auto-play blocked by browser. Waiting for interaction.");
    });
  }

  function toggleMusic() {
    if (dom.bgMusic.paused) {
      dom.bgMusic.play();
      dom.spotifyPlayer.classList.add('playing');
      dom.playerPlayBtn.textContent = '❚❚';
      showLyricsOverlay();
    } else {
      dom.bgMusic.pause();
      dom.spotifyPlayer.classList.remove('playing');
      dom.playerPlayBtn.textContent = '▶';
      hideLyricsOverlay();
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     SECTION 3: CONFESSION PORTAL LOGIC
     ═══════════════════════════════════════════════════════════════ */
  let typewriterActive = false;
  let typewriterInterval = null;
  let typewriterCompleted = false;
  const activeShootingStars = [];

  const LETTER_CONTENT = `Gửi công chúa nhỏ đáng yêu nhất của anh, 🎂💖

Hôm nay là ngày 23/11/2026 — ngày sinh nhật thật đặc biệt của hai chúng mình! 🎂✨

Từ chuyến xe chạy dọc Quốc lộ 1A đưa em từ TP.HCM về Phan Rí Cửa, anh đứng chờ sẵn bên chiếc Sirius đen với chiếc nón hồng pastel trao em...
Khoảnh khắc hai đứa cùng thưa gia đình đi ăn, dạo bước qua cây cầu lung linh, đứng bên bờ kè biển ngắm hoàng hôn, nụ hôn tỏ tình đêm 05/10 dưới trời sao... và giờ đây, anh hạnh phúc biết bao khi được ở bên em cùng đón sinh nhật ý nghĩa này!

Nhân ngày sinh nhật của tụi mình hôm nay, anh muốn gửi đến em ngàn lời yêu thương và chúc tốt đẹp nhất:
Chúc em tuổi 19 luôn ngập tràn tiếng cười, luôn xinh đẹp rạng rỡ với mái tóc râu tôm dễ thương, và mãi là cô bé hạnh phúc nhất bên cạnh anh!

Chiếc bánh kem ngọt ngào đã thắp nến lung linh, món quà sinh nhật anh đã chuẩn bị sẵn...
Em đồng ý cùng anh thổi nến sinh nhật và tiếp tục nắm tay anh đi qua thêm thật nhiều sinh nhật nữa nhé? 🎂💕`;

  function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  function updateProgressionStep(stepName) {
    const steps = ['envelope', 'letter', 'hub', 'ending'];
    const stepIndex = steps.indexOf(stepName);
    
    const stepEls = document.querySelectorAll('.progress-step');
    const connectors = document.querySelectorAll('.progress-connector');
    
    stepEls.forEach((el, index) => {
      el.classList.remove('active', 'completed');
      if (index === stepIndex) {
        el.classList.add('active');
      } else if (index < stepIndex) {
        el.classList.add('completed');
      }
    });

    connectors.forEach((el, index) => {
      el.classList.remove('active');
      if (index < stepIndex) {
        el.classList.add('active');
      }
    });
  }

  function initConfessionPortal() {
    // Set initial progression step
    updateProgressionStep('envelope');

    // Music control click handlers
    dom.musicBtn.addEventListener('click', toggleMusic);
    dom.playerPlayBtn.addEventListener('click', toggleMusic);

    // Audio elements for progress tracking
    const progressBar = document.getElementById('player-progress-bar');
    const progressFill = document.getElementById('player-progress-fill');
    const timeCurrent = document.getElementById('player-time-current');
    const timeTotal = document.getElementById('player-time-total');
    const soundToggleBtn = document.getElementById('sound-toggle-btn');
    const prevTrackBtn = document.getElementById('player-prev-track');
    const nextTrackBtn = document.getElementById('player-next-track');
    const shuffleBtn = document.getElementById('player-shuffle-btn');
    const volumeSlider = document.getElementById('volume-slider');

    let currentTrackIdx = 0;

    function loadTrack(index, autoPlay = true) {
      if (!CONFIG.PLAYLIST || !CONFIG.PLAYLIST.length) return;
      currentTrackIdx = (index + CONFIG.PLAYLIST.length) % CONFIG.PLAYLIST.length;
      const track = CONFIG.PLAYLIST[currentTrackIdx];

      const titleEl = document.querySelector('.player-info .track-title');
      const artistEl = document.querySelector('.player-info .track-artist');
      if (titleEl) titleEl.textContent = track.title;
      if (artistEl) artistEl.textContent = track.artist;

      const lyricsTextEl = document.getElementById('lyrics-text');
      if (lyricsTextEl) lyricsTextEl.textContent = 'Giai điệu tình yêu... ♫';

      if (dom.bgMusic) {
        dom.bgMusic.src = track.src;
        dom.bgMusic.load();
        if (autoPlay) {
          dom.bgMusic.play().then(() => {
            dom.spotifyPlayer.classList.add('playing');
            dom.playerPlayBtn.textContent = '❚❚';
            showLyricsOverlay();
          }).catch(() => {});
        }
      }
    }
    if (typeof LoveAudioEngine !== 'undefined') {
      LoveAudioEngine.loadTrack = loadTrack;
    }

    if (prevTrackBtn) {

      prevTrackBtn.addEventListener('click', () => {
        playSynthSound('click');
        loadTrack(currentTrackIdx - 1, !dom.bgMusic.paused);
      });
    }

    if (nextTrackBtn) {
      nextTrackBtn.addEventListener('click', () => {
        playSynthSound('click');
        loadTrack(currentTrackIdx + 1, !dom.bgMusic.paused);
      });
    }

    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', () => {
        playSynthSound('magic');
        let randIdx = Math.floor(Math.random() * CONFIG.PLAYLIST.length);
        if (randIdx === currentTrackIdx && CONFIG.PLAYLIST.length > 1) {
          randIdx = (randIdx + 1) % CONFIG.PLAYLIST.length;
        }
        loadTrack(randIdx, true);
      });
    }

    // Volume Slider & Persistence
    if (volumeSlider) {
      const savedVol = localStorage.getItem('confessionPlayerVol');
      if (savedVol !== null) {
        volumeSlider.value = savedVol;
        if (dom.bgMusic) dom.bgMusic.volume = savedVol / 100;
      } else {
        if (dom.bgMusic) dom.bgMusic.volume = 0.7;
      }

      volumeSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        if (dom.bgMusic) dom.bgMusic.volume = val / 100;
        localStorage.setItem('confessionPlayerVol', val);
      });
    }

    if (dom.bgMusic) {
      dom.bgMusic.addEventListener('timeupdate', () => {
        if (dom.bgMusic.duration) {
          const pct = (dom.bgMusic.currentTime / dom.bgMusic.duration) * 100;
          if (progressFill) progressFill.style.width = `${pct}%`;
          if (timeCurrent) timeCurrent.textContent = formatTime(dom.bgMusic.currentTime);
          
          // Update synchronized lyrics display for active track
          const lyricsTextEl = document.getElementById('lyrics-text');
          if (lyricsTextEl) {
            const track = CONFIG.PLAYLIST[currentTrackIdx] || CONFIG.PLAYLIST[0];
            const lyrics = (track && track.lyrics) ? track.lyrics : [];
            const currentTime = dom.bgMusic.currentTime;
            let activeText = "Gửi tặng người con gái dễ thương của anh... 💕";
            for (let i = 0; i < lyrics.length; i++) {
              if (currentTime >= lyrics[i].time) {
                activeText = lyrics[i].text;
              }
            }
            if (lyricsTextEl.textContent !== activeText) {
              lyricsTextEl.textContent = activeText;
            }
          }
        }
      });

      dom.bgMusic.addEventListener('loadedmetadata', () => {
        if (timeTotal) timeTotal.textContent = formatTime(dom.bgMusic.duration);
      });

      // Auto-advance to next track when finished
      dom.bgMusic.addEventListener('ended', () => {
        loadTrack(currentTrackIdx + 1, true);
      });

      // Seek logic on progress bar click
      if (progressBar) {
        progressBar.addEventListener('click', (e) => {
          const rect = progressBar.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const width = rect.width;
          const pct = clickX / width;
          dom.bgMusic.currentTime = pct * dom.bgMusic.duration;
        });
      }
    }

    // Sound toggle mute handler
    if (soundToggleBtn) {
      soundToggleBtn.addEventListener('click', () => {
        state.effectsMuted = !state.effectsMuted;
        soundToggleBtn.textContent = state.effectsMuted ? '🔇' : '🔊';
        if (typeof playSynthSound === 'function') {
          playSynthSound('click');
        }
      });
    }


    // Envelope click opens letter
    dom.envelope.addEventListener('click', (e) => {
      if (!dom.envelope.classList.contains('open')) {
        dom.envelope.classList.add('open');
        sendTelemetryEvent('open_letter');
        if (typeof playSynthSound === 'function') playSynthSound('paper');
        
        // Update progress step
        updateProgressionStep('letter');

        // Dynamic layout transition: shift from centered to reading mode
        const envelopeWrapper = dom.envelope.closest('.envelope-wrapper');
        if (envelopeWrapper) {
          setTimeout(() => envelopeWrapper.classList.add('reading'), 300);
        }
        setTimeout(() => {
          dom.confessionSection.classList.add('letter-reading');
        }, 500);

        // Wait for flap animation, then start writing
        setTimeout(startTypewriter, 1000);
      }
    });

    // Support tapping letter paper to complete typewriter instantly
    dom.letter.addEventListener('click', (e) => {
      if (typewriterActive && !typewriterCompleted) {
        completeTypewriter();
      }
    });

    // Confession responses
    dom.btnYes.addEventListener('click', happyEnding);
    setupEvadingNoButton();

    // Premium Features Initialization
    LoveAudioEngine.init();
    initCardStack();
    initWishStar();
    initMemoryJar();
    initSoundscapes();
    initLoveBurst();
  }


  /* 🫙 Memory Jar Messages */
  const MEMORY_JAR_MESSAGES = [
    "Anh mượn bờ kè biển Phan Rí để gửi gió ôm lấy em...",
    "Nón hồng em đội, Sirius anh qua, đường xa hóa gần...",
    "Dù đi qua bao nẻo đường, bến đỗ bình yên nhất của anh vẫn là bên em.",
    "Cảm ơn em vì đã quay trở về, tiếp tục làm nụ cười dịu dàng nhất đời anh.",
    "Chìa khóa 1314 mở trái tim, nhưng em mới là chủ nhân vĩnh viễn.",
    "Quán ăn nhỏ quen thuộc, dải đèn trên cầu, tất cả đều đẹp nhất khi có em.",
    "Mỗi nốt nhạc vang lên hôm nay đều mang tên em - người con gái anh yêu.",
    "Lời hứa bên bờ biển: Anh sẽ luôn che chở, lắng nghe và trân trọng em."
  ];

  function initMemoryJar() {
    const jarBtn = document.getElementById('memory-jar-btn');
    const jarPopup = document.getElementById('jar-popup');
    const jarNoteContent = document.getElementById('jar-note-content');
    const jarNextBtn = document.getElementById('jar-note-next');
    const jarCloseBtn = document.getElementById('jar-note-close');

    if (!jarBtn || !jarPopup) return;

    let lastIndex = -1;

    function getRandomNote() {
      let idx;
      do {
        idx = Math.floor(Math.random() * MEMORY_JAR_MESSAGES.length);
      } while (idx === lastIndex && MEMORY_JAR_MESSAGES.length > 1);
      lastIndex = idx;
      return MEMORY_JAR_MESSAGES[idx];
    }

    function showNextNote() {
      if (!jarNoteContent) return;
      jarNoteContent.style.opacity = '0';
      jarNoteContent.style.transform = 'translateY(10px)';
      setTimeout(() => {
        jarNoteContent.textContent = `"${getRandomNote()}"`;
        jarNoteContent.style.opacity = '1';
        jarNoteContent.style.transform = 'translateY(0)';
      }, 200);
    }

    jarBtn.addEventListener('click', () => {
      jarPopup.classList.remove('hidden');
      showNextNote();
    });

    if (jarNextBtn) jarNextBtn.addEventListener('click', showNextNote);
    if (jarCloseBtn) jarCloseBtn.addEventListener('click', () => jarPopup.classList.add('hidden'));

    jarPopup.addEventListener('click', (e) => {
      if (e.target === jarPopup) jarPopup.classList.add('hidden');
    });
  }

  /* 🎧 Web Audio Ambient Soundscapes Synthesizer - Full Suite */
  function initSoundscapes() {
    const btns = document.querySelectorAll('.soundscape-btn');
    let audioCtx = null;
    let activeNodes = [];
    let activeSound = null;

    function getCtx() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }

    function stopAll() {
      activeNodes.forEach(n => { try { n.stop ? n.stop() : n.disconnect(); } catch(e){} });
      activeNodes = [];
    }

    /* 🌊 Ocean Waves */
    function createOceanWaves(ctx) {
      const bufSize = ctx.sampleRate * 4;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;

      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.value = 400;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.08;

      // LFO for wave swell
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.12;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain);
      lfoGain.connect(lpf.frequency);
      lfo.start();

      noise.connect(lpf);
      lpf.connect(masterGain);
      masterGain.connect(ctx.destination);
      noise.start();

      return [noise, lfo];
    }

    /* 🌧️ Rain */
    function createRain(ctx) {
      const nodes = [];

      // White noise for rain body
      const bufSize = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const rainNoise = ctx.createBufferSource();
      rainNoise.buffer = buf;
      rainNoise.loop = true;

      const hpf = ctx.createBiquadFilter();
      hpf.type = 'highpass';
      hpf.frequency.value = 1800;

      const rainGain = ctx.createGain();
      rainGain.gain.value = 0.12;

      rainNoise.connect(hpf);
      hpf.connect(rainGain);
      rainGain.connect(ctx.destination);
      rainNoise.start();
      nodes.push(rainNoise);

      // Thunder rumble (low rumble)
      const rumbleBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const rd = rumbleBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) rd[i] = Math.random() * 2 - 1;
      const rumble = ctx.createBufferSource();
      rumble.buffer = rumbleBuf;
      rumble.loop = true;
      const rumbleLPF = ctx.createBiquadFilter();
      rumbleLPF.type = 'lowpass';
      rumbleLPF.frequency.value = 120;
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.value = 0.04;
      rumble.connect(rumbleLPF);
      rumbleLPF.connect(rumbleGain);
      rumbleGain.connect(ctx.destination);
      rumble.start();
      nodes.push(rumble);

      return nodes;
    }

    /* 🌌 Night Stars / Crickets */
    function createNightCrickets(ctx) {
      const nodes = [];
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.06;
      masterGain.connect(ctx.destination);

      // Ambient pad (soft high tone)
      [2200, 2600, 3100].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = 0.015;

        // Tremolo LFO for cricket chirp effect
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 6 + i * 2.5;
        const lfoG = ctx.createGain();
        lfoG.gain.value = 0.012;
        lfo.connect(lfoG);
        lfoG.connect(g.gain);

        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        lfo.start();
        nodes.push(osc, lfo);
      });

      // Soft wind underneath
      const wBuf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
      const wd = wBuf.getChannelData(0);
      for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1;
      const wind = ctx.createBufferSource();
      wind.buffer = wBuf;
      wind.loop = true;
      const windBPF = ctx.createBiquadFilter();
      windBPF.type = 'bandpass';
      windBPF.frequency.value = 600;
      windBPF.Q.value = 0.5;
      const windGain = ctx.createGain();
      windGain.gain.value = 0.035;
      wind.connect(windBPF);
      windBPF.connect(windGain);
      windGain.connect(ctx.destination);
      wind.start();
      nodes.push(wind);

      return nodes;
    }

    /* 🔥 Cozy Fireplace Crackle */
    function createCozyFire(ctx) {
      const nodes = [];
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.08;
      masterGain.connect(ctx.destination);

      // Low rumble of flame
      const bufSize = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.value = 160;
      noise.connect(lpf);
      lpf.connect(masterGain);
      noise.start();
      nodes.push(noise);

      // Crackles
      let fireActive = true;
      function scheduleCrackle() {
        if (!fireActive) return;
        try {
          const clickBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.015), ctx.sampleRate);
          const cd = clickBuf.getChannelData(0);
          for (let j = 0; j < cd.length; j++) cd[j] = (Math.random() * 2 - 1) * Math.exp(-j / (cd.length * 0.3));
          const click = ctx.createBufferSource();
          click.buffer = clickBuf;
          const bpf = ctx.createBiquadFilter();
          bpf.type = 'bandpass';
          bpf.frequency.value = 1200 + Math.random() * 2200;
          const clickGain = ctx.createGain();
          clickGain.gain.value = 0.12 + Math.random() * 0.2;
          click.connect(bpf);
          bpf.connect(clickGain);
          clickGain.connect(masterGain);
          click.start();
        } catch (e) {}
        setTimeout(scheduleCrackle, 90 + Math.random() * 280);
      }
      scheduleCrackle();

      return [noise, { stop: () => { fireActive = false; } }];
    }

    const soundCreators = {
      waves: createOceanWaves,
      rain: createRain,
      stars: createNightCrickets,
      fire: createCozyFire
    };

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const soundType = btn.dataset.sound;
        btns.forEach(b => b.classList.remove('active'));

        if (activeSound === soundType) {
          stopAll();
          activeSound = null;
          return;
        }

        stopAll();
        activeSound = soundType;
        btn.classList.add('active');

        const ctx = getCtx();
        const creator = soundCreators[soundType];
        if (creator) {
          activeNodes = creator(ctx);
        }
      });
    });
  }

  /* 💖 Love Burst Fireworks */
  function initLoveBurst() {
    const burstBtn = document.getElementById('love-burst-btn');
    if (!burstBtn) return;

    burstBtn.addEventListener('click', () => {
      startConfetti();
      const icons = ['💖', '💕', '💗', '🌸', '✨', '🌹'];
      for (let i = 0; i < 30; i++) {
        setTimeout(() => {
          const el = document.createElement('span');
          el.className = 'cursor-heart';
          el.textContent = icons[Math.floor(Math.random() * icons.length)];
          el.style.left = `${Math.random() * window.innerWidth}px`;
          el.style.top = `${Math.random() * window.innerHeight}px`;
          el.style.fontSize = `${1.2 + Math.random() * 1.5}rem`;
          document.body.appendChild(el);
          el.addEventListener('animationend', () => el.remove());
        }, i * 60);
      }
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     🎵 LOVE AUDIO ENGINE (Howler.js + Tone.js + Web Audio API)
     ═══════════════════════════════════════════════════════════════ */
  const LoveAudioEngine = {
    howls: {},
    toneReady: false,

    init() {
      // Initialize Howler.js audio instances if library is loaded
      if (typeof window.Howl !== 'undefined') {
        try {
          this.howls.chime = new Howl({
            src: ['https://assets.mixkit.co/active_storage/sfx/3108/3108-preview.mp3'],
            volume: 0.6,
            html5: true
          });
          this.howls.ding = new Howl({
            src: ['https://assets.mixkit.co/active_storage/sfx/2870/2870-preview.mp3'],
            volume: 0.5,
            html5: true
          });
          this.howls.sparkle = new Howl({
            src: ['https://assets.mixkit.co/active_storage/sfx/2588/2588-preview.mp3'],
            volume: 0.65,
            html5: true
          });
          this.howls.heartbeat = new Howl({
            src: ['https://assets.mixkit.co/active_storage/sfx/490/490-preview.mp3'],
            volume: 0.7,
            html5: true
          });
        } catch (e) {
          console.warn('Howler instances fallback to Web Audio:', e);
        }
      }
    },

    // Play procedural romantic melody with Tone.js
    playToneMelody() {
      if (state && state.effectsMuted) return;
      if (typeof window.Tone !== 'undefined') {
        try {
          Tone.start().then(() => {
            const synth = new Tone.PolySynth(Tone.Synth).toDestination();
            synth.set({
              volume: -10,
              envelope: { attack: 0.02, decay: 1.0, sustain: 0.15, release: 1.4 }
            });
            const notes = ["C5", "E5", "G5", "B5", "C6", "E6", "G6"];
            notes.forEach((note, idx) => {
              setTimeout(() => {
                try { synth.triggerAttackRelease(note, "8n"); } catch (err) {}
              }, idx * 80);
            });
          }).catch(() => {
            playSynthSound('magic');
          });
          return;
        } catch (e) {}
      }
      playSynthSound('magic');
    },

    // Play lush romantic chord progression with Tone.js
    playToneLoveChord() {
      if (state && state.effectsMuted) return;
      if (typeof window.Tone !== 'undefined') {
        try {
          Tone.start().then(() => {
            const synth = new Tone.PolySynth(Tone.Synth).toDestination();
            synth.set({
              volume: -8,
              envelope: { attack: 0.1, decay: 1.8, sustain: 0.3, release: 2.2 }
            });
            // Fmaj7 chord
            synth.triggerAttackRelease(["F4", "A4", "C5", "E5"], "2n");
            setTimeout(() => {
              // Cmaj7 chord
              try { synth.triggerAttackRelease(["C4", "E4", "G4", "B4"], "2n"); } catch(e){}
            }, 500);
          }).catch(() => {
            playSynthSound('success');
          });
          return;
        } catch (e) {}
      }
      playSynthSound('success');
    },

    // Unified play method: tries Howler first, falls back to Web Audio
    play(soundName) {
      if (state && state.effectsMuted) return;

      if (soundName === 'toneMelody') {
        this.playToneMelody();
        return;
      }
      if (soundName === 'toneLoveChord') {
        this.playToneLoveChord();
        return;
      }

      if (this.howls[soundName]) {
        try {
          this.howls[soundName].play();
          return;
        } catch (e) {}
      }

      // Procedural synthesizer fallback
      playSynthSound(soundName);
    }
  };

  let synthAudioCtx = null;
  let lastTickTime = 0;
  function playSynthSound(type) {

    if (state && state.effectsMuted) return;

    // Throttle tick sounds to prevent audio node overloading
    if (type === 'tick') {
      const now = Date.now();
      if (now - lastTickTime < 120) return;
      lastTickTime = now;
    }

    try {
      if (!synthAudioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        synthAudioCtx = new AudioContext();
      }
      if (synthAudioCtx.state === 'suspended') {
        synthAudioCtx.resume();
      }
      const t = synthAudioCtx.currentTime;
    
    if (type === 'click') {
      const osc = synthAudioCtx.createOscillator();
      const gain = synthAudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, t);
      osc.frequency.exponentialRampToValueAtTime(600, t + 0.1);
      gain.gain.setValueAtTime(0.5, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
      osc.connect(gain);
      gain.connect(synthAudioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.1);
    } else if (type === 'success') {
      const freqs = [523.25, 659.25, 783.99];
      freqs.forEach((freq, i) => {
        const osc = synthAudioCtx.createOscillator();
        const gain = synthAudioCtx.createGain();
        const filter = synthAudioCtx.createBiquadFilter();
        osc.type = 'sine';
        filter.type = 'highpass';
        filter.frequency.value = 1000;
        osc.frequency.value = freq;
        const startT = t + i * 0.05;
        gain.gain.setValueAtTime(0, startT);
        gain.gain.linearRampToValueAtTime(0.3, startT + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.01, startT + 0.3);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(synthAudioCtx.destination);
        osc.start(startT);
        osc.stop(startT + 0.3);
      });
    } else if (type === 'paper') {
      const bufferSize = synthAudioCtx.sampleRate * 0.15;
      const buffer = synthAudioCtx.createBuffer(1, bufferSize, synthAudioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = synthAudioCtx.createBufferSource();
      noise.buffer = buffer;
      const filter = synthAudioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1000;
      const gain = synthAudioCtx.createGain();
      gain.gain.setValueAtTime(0.5, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(synthAudioCtx.destination);
      noise.start(t);
      noise.stop(t + 0.15);
    } else if (type === 'magic') {
      const freqs = [880, 1108.73, 1318.51, 1760];
      freqs.forEach((freq, i) => {
        const osc = synthAudioCtx.createOscillator();
        const gain = synthAudioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + i * 0.05);
        osc.frequency.exponentialRampToValueAtTime(freq * 2, t + i * 0.05 + 0.1);
        gain.gain.setValueAtTime(0, t + i * 0.05);
        gain.gain.linearRampToValueAtTime(0.2, t + i * 0.05 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.01, t + i * 0.05 + 0.2);
        osc.connect(gain);
        gain.connect(synthAudioCtx.destination);
        osc.start(t + i * 0.05);
        osc.stop(t + i * 0.05 + 0.2);
      });
    } else if (type === 'fail') {
      const osc = synthAudioCtx.createOscillator();
      const gain = synthAudioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(300, t);
      osc.frequency.exponentialRampToValueAtTime(80, t + 0.3);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
      osc.connect(gain);
      gain.connect(synthAudioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    } else if (type === 'tick') {
      const osc = synthAudioCtx.createOscillator();
      const gain = synthAudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800 + Math.random() * 200, t);
      osc.frequency.exponentialRampToValueAtTime(1500, t + 0.03);
      gain.gain.setValueAtTime(0.05, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
      osc.connect(gain);
      gain.connect(synthAudioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.03);

    } else if (type === 'heartbeat') {
      // Double thump like a real heartbeat: lub-dub
      [0, 0.18].forEach((delay, i) => {
        const osc1 = synthAudioCtx.createOscillator();
        const gain1 = synthAudioCtx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(60, t + delay);
        osc1.frequency.exponentialRampToValueAtTime(40, t + delay + 0.12);
        gain1.gain.setValueAtTime(0, t + delay);
        gain1.gain.linearRampToValueAtTime(0.45, t + delay + 0.02);
        gain1.gain.exponentialRampToValueAtTime(0.01, t + delay + 0.12);
        osc1.connect(gain1);
        gain1.connect(synthAudioCtx.destination);
        osc1.start(t + delay);
        osc1.stop(t + delay + 0.13);
      });

    } else if (type === 'bell') {
      // Bright metallic bell tone
      const bellFreqs = [1318.51, 1760, 2637.02];
      bellFreqs.forEach((freq, i) => {
        const osc = synthAudioCtx.createOscillator();
        const gain = synthAudioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.25 - i * 0.06, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 1.8 - i * 0.3);
        osc.connect(gain);
        gain.connect(synthAudioCtx.destination);
        osc.start(t);
        osc.stop(t + 2);
      });

    } else if (type === 'kiss') {
      // Soft lip-smack: noise burst + pitch drop
      const bufSz = synthAudioCtx.sampleRate * 0.08;
      const buf = synthAudioCtx.createBuffer(1, bufSz, synthAudioCtx.sampleRate);
      const bd = buf.getChannelData(0);
      for (let i = 0; i < bufSz; i++) bd[i] = Math.random() * 2 - 1;
      const noiseSrc = synthAudioCtx.createBufferSource();
      noiseSrc.buffer = buf;
      const bpf = synthAudioCtx.createBiquadFilter();
      bpf.type = 'bandpass';
      bpf.frequency.value = 1200;
      bpf.Q.value = 8;
      const kGain = synthAudioCtx.createGain();
      kGain.gain.setValueAtTime(0.4, t);
      kGain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      noiseSrc.connect(bpf);
      bpf.connect(kGain);
      kGain.connect(synthAudioCtx.destination);
      noiseSrc.start(t);
      noiseSrc.stop(t + 0.09);

    } else if (type === 'levelup') {
      // Ascending arpeggio: C E G C (one octave up)
      const lvlFreqs = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];
      lvlFreqs.forEach((freq, i) => {
        const osc = synthAudioCtx.createOscillator();
        const gain = synthAudioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const st = t + i * 0.07;
        gain.gain.setValueAtTime(0, st);
        gain.gain.linearRampToValueAtTime(0.28, st + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.01, st + 0.25);
        osc.connect(gain);
        gain.connect(synthAudioCtx.destination);
        osc.start(st);
        osc.stop(st + 0.28);
      });

    } else if (type === 'coin') {
      // Classic coin collect ping
      const osc = synthAudioCtx.createOscillator();
      const gain = synthAudioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(987.77, t);
      osc.frequency.setValueAtTime(1318.51, t + 0.08);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.connect(gain);
      gain.connect(synthAudioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    } else if (type === 'lock') {
      // Metallic padlock snap & ring
      const osc1 = synthAudioCtx.createOscillator();
      const gain1 = synthAudioCtx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(340, t);
      osc1.frequency.exponentialRampToValueAtTime(75, t + 0.08);
      gain1.gain.setValueAtTime(0.6, t);
      gain1.gain.exponentialRampToValueAtTime(0.01, t + 0.09);
      osc1.connect(gain1);
      gain1.connect(synthAudioCtx.destination);
      osc1.start(t);
      osc1.stop(t + 0.1);

      [1450, 2180].forEach((f, idx) => {
        const ringOsc = synthAudioCtx.createOscillator();
        const ringGain = synthAudioCtx.createGain();
        ringOsc.type = 'sine';
        ringOsc.frequency.value = f;
        ringGain.gain.setValueAtTime(0.2 - idx * 0.05, t + 0.02);
        ringGain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        ringOsc.connect(ringGain);
        ringGain.connect(synthAudioCtx.destination);
        ringOsc.start(t + 0.02);
        ringOsc.stop(t + 0.36);
      });
    } else if (type === 'splash') {
      // Water splash & ripple plop
      const bufSz = synthAudioCtx.sampleRate * 0.35;
      const buf = synthAudioCtx.createBuffer(1, bufSz, synthAudioCtx.sampleRate);
      const bd = buf.getChannelData(0);
      for (let i = 0; i < bufSz; i++) bd[i] = Math.random() * 2 - 1;
      const noise = synthAudioCtx.createBufferSource();
      noise.buffer = buf;
      const lpf = synthAudioCtx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(600, t);
      lpf.frequency.exponentialRampToValueAtTime(1600, t + 0.08);
      lpf.frequency.exponentialRampToValueAtTime(250, t + 0.35);
      const splashGain = synthAudioCtx.createGain();
      splashGain.gain.setValueAtTime(0, t);
      splashGain.gain.linearRampToValueAtTime(0.5, t + 0.04);
      splashGain.gain.exponentialRampToValueAtTime(0.01, t + 0.35);
      noise.connect(lpf);
      lpf.connect(splashGain);
      splashGain.connect(synthAudioCtx.destination);
      noise.start(t);
      noise.stop(t + 0.36);

      const plop = synthAudioCtx.createOscillator();
      const plopGain = synthAudioCtx.createGain();
      plop.type = 'sine';
      plop.frequency.setValueAtTime(700, t + 0.03);
      plop.frequency.exponentialRampToValueAtTime(420, t + 0.16);
      plopGain.gain.setValueAtTime(0.25, t + 0.03);
      plopGain.gain.exponentialRampToValueAtTime(0.01, t + 0.16);
      plop.connect(plopGain);
      plopGain.connect(synthAudioCtx.destination);
      plop.start(t + 0.03);
      plop.stop(t + 0.17);
    }

    } catch (err) {
      console.warn('Audio synth error:', err);
    }
  }


  function initLoveHub() {
    const tabs = document.querySelectorAll('.hub-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        playSynthSound('click');
        tabs.forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.hub-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        const targetId = `panel-${tab.dataset.tab}`;
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
      });
    });

    // 🍱 Modern Bento Mode & Tab Switcher
    const bentoBtn = document.getElementById('view-mode-bento');
    const tabsBtn = document.getElementById('view-mode-tabs');
    const bentoContainer = document.getElementById('bento-grid-container');
    const hubTabsEl = document.querySelector('.hub-tabs');
    const hubPanelsEl = document.querySelector('.hub-content-panels');

    if (bentoBtn && tabsBtn && bentoContainer) {
      bentoBtn.addEventListener('click', () => {
        playSynthSound('magic');
        bentoBtn.classList.add('active');
        tabsBtn.classList.remove('active');
        if (hubTabsEl) hubTabsEl.style.display = 'none';
        if (hubPanelsEl) hubPanelsEl.style.display = 'none';
        bentoContainer.classList.remove('hidden');
        sendTelemetryEvent('view_bento_mode');
      });

      tabsBtn.addEventListener('click', () => {
        playSynthSound('click');
        tabsBtn.classList.add('active');
        bentoBtn.classList.remove('active');
        if (hubTabsEl) hubTabsEl.style.display = 'flex';
        if (hubPanelsEl) hubPanelsEl.style.display = 'block';
        bentoContainer.classList.add('hidden');
      });

      // Bento cards direct navigation to tab
      document.querySelectorAll('.bento-card').forEach(card => {
        card.addEventListener('click', () => {
          const jumpTab = card.getAttribute('data-jump-tab');
          if (!jumpTab) return;
          playSynthSound('chime');
          sendTelemetryEvent('bento_card_click', { tab: jumpTab });
          // Switch to tabs mode
          tabsBtn.click();
          // Find matching tab and trigger
          const targetTab = document.querySelector(`.hub-tab[data-tab="${jumpTab}"]`);
          if (targetTab) {
            targetTab.click();
            targetTab.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    }

    const openGiftBtn = document.getElementById('open-gift-btn');
    const shopeeGiftBox = document.getElementById('shopee-gift-box');
    const giftContents = document.getElementById('gift-contents');
    const pinkWallet = document.getElementById('pink-wallet');
    
    if (openGiftBtn && shopeeGiftBox && giftContents) {
      openGiftBtn.addEventListener('click', () => {
        shopeeGiftBox.classList.add('open');
        playSynthSound('magic');
        openGiftBtn.style.display = 'none';
        
        setTimeout(() => {
          giftContents.classList.remove('hidden');
          giftContents.style.opacity = 0;
          giftContents.style.transition = 'opacity 1s ease';
          setTimeout(() => {
            giftContents.style.opacity = 1;
          }, 50);
        }, 500);
      });
    }

    if (pinkWallet) {
      pinkWallet.addEventListener('click', () => {
        pinkWallet.classList.toggle('open');
        playSynthSound('paper');
      });
    }

    const frameColors = document.querySelectorAll('.color-btn');
    const photoboothStrip = document.getElementById('photobooth-strip');
    
    frameColors.forEach(btn => {
      btn.addEventListener('click', () => {
        playSynthSound('click');
        if (photoboothStrip) {
          photoboothStrip.className = `photobooth-strip frame-${btn.dataset.color}`;
        }
      });
    });

    let activeSticker = null;
    const stickerBtns = document.querySelectorAll('.sticker-btn');
    
    stickerBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        playSynthSound('click');
        stickerBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeSticker = btn.textContent.trim();
      });
    });

    const boothSlots = document.querySelectorAll('.booth-slot');
    boothSlots.forEach(slot => {
      slot.addEventListener('click', (e) => {
        if (!activeSticker) return;
        
        playSynthSound('magic');
        const stickerEl = document.createElement('div');
        stickerEl.textContent = activeSticker;
        stickerEl.style.position = 'absolute';
        
        const x = e.offsetX;
        const y = e.offsetY;
        
        stickerEl.style.left = `${x}px`;
        stickerEl.style.top = `${y}px`;
        
        const scale = 0.8 + Math.random() * 0.6;
        const rotation = -30 + Math.random() * 60;
        stickerEl.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`;
        stickerEl.style.fontSize = '2rem';
        stickerEl.style.pointerEvents = 'none';
        
        slot.appendChild(stickerEl);
      });
    });

    const clearStickersBtn = document.getElementById('clear-stickers-btn');
    if (clearStickersBtn) {
      clearStickersBtn.addEventListener('click', () => {
        playSynthSound('click');
        boothSlots.forEach(slot => {
          const stickers = slot.querySelectorAll('div');
          stickers.forEach(s => s.remove());
        });
      });
    }

    // Photobooth Filter Presets
    const boothFilterBtns = document.querySelectorAll('.booth-filter-btn');
    boothFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        boothFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        if (photoboothStrip) {
          photoboothStrip.classList.remove('filter-pastel', 'filter-retro', 'filter-mono', 'filter-warm');
          if (filter !== 'normal') {
            photoboothStrip.classList.add(`filter-${filter}`);
          }
        }
        if (typeof playSynthSound === 'function') playSynthSound('click');
      });
    });

    const downloadStripBtn = document.getElementById('download-strip-btn');
    if (downloadStripBtn) {
      downloadStripBtn.addEventListener('click', () => {
        exportElementAsImage(document.getElementById('photobooth-strip'), 'Photobooth_Sirius_NonHong.png');
      });
    }

    const redeemBtns = document.querySelectorAll('.redeem-btn');
    redeemBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (btn.classList.contains('redeemed')) return;
        
        playSynthSound('success');
        btn.classList.add('redeemed');
        const voucher = btn.closest('.voucher-card') || btn.parentElement;
        voucher.classList.add('redeemed');
        btn.textContent = 'Đã sử dụng (Chờ anh chở đi) 💕';
        
        const rect = btn.getBoundingClientRect();
        for (let i = 0; i < 10; i++) {
          const heart = document.createElement('span');
          heart.textContent = '💖';
          heart.style.position = 'fixed';
          heart.style.left = `${rect.left + rect.width / 2}px`;
          heart.style.top = `${rect.top + rect.height / 2}px`;
          heart.style.zIndex = '9999';
          heart.style.transition = 'all 1s ease-out';
          
          const angle = Math.random() * Math.PI * 2;
          const dist = 30 + Math.random() * 50;
          const tx = Math.cos(angle) * dist;
          const ty = Math.sin(angle) * dist - 50;
          
          document.body.appendChild(heart);
          
          setTimeout(() => {
            heart.style.transform = `translate(${tx}px, ${ty}px) scale(1)`;
            heart.style.opacity = 1;
          }, 10);
          
          setTimeout(() => {
            heart.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
            heart.style.opacity = 0;
          }, 500);
          
          setTimeout(() => heart.remove(), 1000);
        }
      });
    });

    const decorBtns = document.querySelectorAll('.decor-item-btn');
    const roomWall = document.querySelector('.decor-room-wall');
    
    if (roomWall) {
      decorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          playSynthSound('magic');
          const type = btn.dataset.item;
          
          if (type === 'lights') {
            roomWall.classList.toggle('lights-on');
            let lights = roomWall.querySelector('.room-lights');
            if (lights) {
              lights.remove();
            } else {
              lights = document.createElement('div');
              lights.className = 'room-lights';
              lights.textContent = '💡--💡--💡--💡';
              lights.style.position = 'absolute';
              lights.style.top = '10px';
              lights.style.width = '100%';
              lights.style.textAlign = 'center';
              lights.style.fontSize = '1.5rem';
              roomWall.appendChild(lights);
            }
          } else if (type === 'polaroid') {
            let polaroid = roomWall.querySelector('.room-polaroid');
            if (polaroid) {
              polaroid.remove();
            } else {
              polaroid = document.createElement('div');
              polaroid.className = 'room-polaroid floating';
              polaroid.innerHTML = '🖼️<br><small>💕</small>';
              polaroid.style.position = 'absolute';
              polaroid.style.top = '40%';
              polaroid.style.left = '20%';
              polaroid.style.background = '#fff';
              polaroid.style.padding = '5px 5px 15px 5px';
              polaroid.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
              polaroid.style.transform = 'rotate(-10deg)';
              roomWall.appendChild(polaroid);
            }
          } else if (type === 'flower') {
            let flower = roomWall.querySelector('.room-flower');
            if (flower) {
              flower.remove();
            } else {
              flower = document.createElement('div');
              flower.className = 'room-flower';
              flower.textContent = '🪴';
              flower.style.position = 'absolute';
              flower.style.bottom = '10px';
              flower.style.right = '20px';
              flower.style.fontSize = '3rem';
              roomWall.appendChild(flower);
            }
          } else if (type === 'star') {
            const existingStars = roomWall.querySelectorAll('.room-star');
            if (existingStars.length > 0) {
              existingStars.forEach(s => s.remove());
            } else {
              for (let i = 0; i < 5; i++) {
                const star = document.createElement('div');
                star.className = 'room-star twinkle';
                star.textContent = '⭐';
                star.style.position = 'absolute';
                star.style.top = `${Math.random() * 80}%`;
                star.style.left = `${Math.random() * 80}%`;
                star.style.fontSize = `${1 + Math.random() * 1.5}rem`;
                star.style.animation = `twinkle ${1 + Math.random()}s infinite alternate`;
                roomWall.appendChild(star);
              }
            }
          } else if (type === 'balloon') {
            const existingBalloons = roomWall.querySelectorAll('.room-balloon');
            if (existingBalloons.length > 0) {
              existingBalloons.forEach(b => b.remove());
            } else {
              for (let i = 0; i < 3; i++) {
                const balloon = document.createElement('div');
                balloon.className = 'room-balloon floating';
                balloon.textContent = '🎈';
                balloon.style.position = 'absolute';
                balloon.style.bottom = `${10 + Math.random() * 30}%`;
                balloon.style.left = `${10 + Math.random() * 80}%`;
                balloon.style.fontSize = '2.5rem';
                balloon.style.animationDelay = `${Math.random() * 2}s`;
                roomWall.appendChild(balloon);
              }
            }
          }
        });
      });
    }

    // TokiToki Love Gacha Machine Logic
    const gachaCrankBtn = document.getElementById('gacha-crank-btn');
    const gachaMachine = document.querySelector('.gacha-machine');
    const gachaCapsuleDrop = document.getElementById('gacha-capsule-drop');
    const gachaResultCard = document.getElementById('gacha-result-card');
    const gachaAgainBtn = document.getElementById('gacha-again-btn');
    const resultCapsuleAnim = document.getElementById('result-capsule-anim');
    const resultPrizeTitle = document.getElementById('result-prize-title');
    const resultPrizeText = document.getElementById('result-prize-text');
    const gachaHistoryList = document.getElementById('gacha-history-list');

    const GACHA_PRIZES = [
      { emoji: "💖", title: "Trái Tim Vĩnh Cửu", text: "Trái tim của chàng trai Sirius từ nay thuộc về cô gái nón hồng mãi mãi!" },
      { emoji: "🌸", title: "Bó Hoa Tình Yêu", text: "Tặng em một vườn hoa ngát hương và nụ cười rạng rỡ nhất trần đời." },
      { emoji: "👑", title: "Đặc Quyền Công Chúa", text: "Hôm nay em là nàng công chúa duy nhất, muốn anh làm gì cũng được!" },
      { emoji: "💋", title: "1000 Nụ Hôn Ngọt Ngào", text: "Phiếu tích lũy 1000 nụ hôn ấm áp từ anh bất cứ lúc nào em muốn." },
      { emoji: "🏖️", title: "Chuyến Đi Phan Rí", text: "Anh đèo em trên chiếc Sirius kính vuông vi vu hóng gió biển Phan Rí." },
      { emoji: "🧋", title: "Ly Trà Sữa Thần Thánh", text: "Một ly trà sữa full topping siêu ngọt ngào dành riêng cho em bé!" },
      { emoji: "✨", title: "Điều Ước Bí Mật", text: "Bất kể điều ước nào của em, anh hứa sẽ cùng em biến nó thành sự thật." },
      { emoji: "💌", title: "Bức Thư Tay Bí Ẩn", text: "Cảm ơn vì em đã xuất hiện và là điều dịu dàng nhất trong thanh xuân của anh." }
    ];

    let isGachaSpinning = false;

    if (gachaCrankBtn && gachaMachine) {
      function spinGacha() {
        if (isGachaSpinning) return;
        isGachaSpinning = true;

        playSynthSound('click');
        gachaCrankBtn.classList.add('spinning');
        gachaMachine.classList.add('shaking');
        gachaResultCard.classList.add('hidden');
        if (gachaCapsuleDrop) gachaCapsuleDrop.classList.add('hidden');

        setTimeout(() => {
          playSynthSound('magic');
          gachaCrankBtn.classList.remove('spinning');
          gachaMachine.classList.remove('shaking');

          const prize = GACHA_PRIZES[Math.floor(Math.random() * GACHA_PRIZES.length)];

          if (gachaCapsuleDrop) {
            gachaCapsuleDrop.textContent = prize.emoji;
            gachaCapsuleDrop.classList.remove('hidden');
          }

          setTimeout(() => {
            playSynthSound('success');
            if (resultCapsuleAnim) resultCapsuleAnim.textContent = prize.emoji;
            if (resultPrizeTitle) resultPrizeTitle.textContent = prize.title;
            if (resultPrizeText) resultPrizeText.textContent = prize.text;
            if (gachaResultCard) gachaResultCard.classList.remove('hidden');

            if (gachaHistoryList) {
              const emptyHint = gachaHistoryList.querySelector('.history-empty');
              if (emptyHint) emptyHint.remove();

              const item = document.createElement('div');
              item.className = 'history-item';
              item.innerHTML = `<span>${prize.emoji}</span> <strong>${prize.title}:</strong> <span>${prize.text.substring(0, 32)}...</span>`;
              gachaHistoryList.prepend(item);
            }

            isGachaSpinning = false;
          }, 600);
        }, 1200);
      }

      gachaCrankBtn.addEventListener('click', spinGacha);
      if (gachaAgainBtn) gachaAgainBtn.addEventListener('click', spinGacha);
    }

    // Love Receipt Action
    const receiptSaveBtn = document.getElementById('receipt-save-btn');
    if (receiptSaveBtn) {
      receiptSaveBtn.addEventListener('click', () => {
        exportElementAsImage(document.getElementById('love-receipt-paper'), 'HoaDonSinhNhat_2311.png');
      });
    }

    // Love Lock Bridge Action (Cầu Khóa Tình Yêu Phan Rí Cửa)
    const lovePadlock = document.getElementById('love-padlock');
    const lockBtn = document.getElementById('lock-btn');
    const lockStatusText = document.getElementById('lock-status-text');
    const lockVow = document.getElementById('lock-vow');
    const flyingKey = document.getElementById('flying-key');
    const splashRipples = document.getElementById('splash-ripples');

    if (lovePadlock && lockBtn) {
      // Check persistence
      const savedLockDate = localStorage.getItem('sirius_love_lock_date');
      if (savedLockDate) {
        lovePadlock.classList.add('locked');
        lockBtn.classList.add('locked');
        lockBtn.innerHTML = '<span>🔒</span> <span>ĐÃ KHÓA CHẶT TRỌN ĐỜI!</span>';
        if (lockStatusText) lockStatusText.textContent = '✨ Ổ khóa đã đóng khít vĩnh cửu bên cầu biển Phan Rí!';
        if (lockVow) lockVow.classList.remove('hidden');
      }

      lockBtn.addEventListener('click', () => {
        playSynthSound('lock');
        lovePadlock.classList.add('locked');
        lockBtn.classList.add('locked');
        lockBtn.innerHTML = '<span>🔒</span> <span>ĐANG NÉM CHÌA XUỐNG BIỂN...</span>';
        
        // Flying key animation
        if (flyingKey) {
          flyingKey.classList.remove('fly-arc');
          void flyingKey.offsetWidth; // trigger reflow
          flyingKey.classList.add('fly-arc');
        }

        // Key hits water
        setTimeout(() => {
          playSynthSound('splash');
          if (splashRipples) {
            splashRipples.classList.remove('splash-active');
            void splashRipples.offsetWidth;
            splashRipples.classList.add('splash-active');
          }
          if (typeof confetti === 'function') {
            confetti({ particleCount: 35, spread: 60, origin: { y: 0.65 } });
          }
        }, 650);

        // Completion & vow
        setTimeout(() => {
          playSynthSound('success');
          lockBtn.innerHTML = '<span>🔒</span> <span>ĐÃ KHÓA CHẶT TRỌN ĐỜI!</span>';
          if (lockStatusText) lockStatusText.textContent = '✨ Ổ khóa đã đóng khít vĩnh cửu bên cầu biển Phan Rí!';
          if (lockVow) lockVow.classList.remove('hidden');
          localStorage.setItem('sirius_love_lock_date', new Date().toISOString());
          sendTelemetryEvent('love_lock_closed');
        }, 1100);
      });
    }

    // Daily Mood Meter Logic
    const moodBtns = document.querySelectorAll('.mood-card-btn');
    const moodPrescriptionCard = document.getElementById('mood-prescription-card');
    const prescriptionIcon = document.getElementById('prescription-icon');
    const prescriptionTitle = document.getElementById('prescription-title');
    const prescriptionDesc = document.getElementById('prescription-desc');

    const MOOD_PRESCRIPTIONS = {
      happy: {
        icon: "🥳",
        title: "Đơn Thuốc: Nhân Đôi Hạnh Phúc",
        desc: "Thấy em cười là một ngày của anh trọn vẹn! Anh tặng thêm cho em 1 cái ôm thật chặt và một ly trà sữa ngọt ngào nhé! 💕"
      },
      tired: {
        icon: "💆‍♀️",
        title: "Đơn Thuốc: Nạp Lại Năng Lượng",
        desc: "Em bé của anh vất vả rồi! Kê đơn: 1 buổi xoa bóp vai gáy độc quyền bởi chàng trai Sirius + ngủ một giấc thật ngon không âu lo! 🌙"
      },
      sad: {
        icon: "🫂",
        title: "Đơn Thuốc: Vòng Tay Ấm Áp",
        desc: "Đừng buồn nữa nha, có anh ở đây rồi! Mọi bão giông bên ngoài cứ để anh gánh. Tối nay anh đèo em đi ngắm biển hóng gió xả stress nhé! 🌊"
      },
      angry: {
        icon: "🥺",
        title: "Đơn Thuốc: Anh Nhận Lỗi Hết",
        desc: "Bất kể ai đúng ai sai, anh xin nhận hết lỗi về mình! Ngoan nào đừng giận nữa nha, anh dắt đi ăn lẩu ăn kem đền bù gấp đôi! 🍨"
      },
      miss: {
        icon: "💌",
        title: "Đơn Thuốc: Thần Giao Cách Cảm",
        desc: "Trùng hợp thật đấy, tim anh lúc này cũng đang đập liên hồi vì nhớ em bé nón hồng! Nhấc máy lên gọi cho anh ngay đi nào! 📞💕"
      }
    };

    moodBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        playSynthSound('click');
        moodBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const mood = btn.dataset.mood;
        const data = MOOD_PRESCRIPTIONS[mood];

        if (data && moodPrescriptionCard) {
          moodPrescriptionCard.classList.remove('hidden');
          if (prescriptionIcon) prescriptionIcon.textContent = data.icon;
          if (prescriptionTitle) prescriptionTitle.textContent = data.title;
          if (prescriptionDesc) prescriptionDesc.textContent = data.desc;
          playSynthSound('magic');
        }
      });
    });

    /* ── Time Capsule ── */
    (function initTimeCapsule() {
      const sealBtn = document.getElementById('capsule-seal-btn');
      const textarea = document.getElementById('capsule-text');
      const statusEl = document.getElementById('capsule-status');
      if (!sealBtn || !textarea) return;

      const stored = localStorage.getItem('loveCapsule');
      if (stored) {
        try {
          const data = JSON.parse(stored);
          textarea.value = data.text;
        } catch(e) {}
        textarea.disabled = true;
        sealBtn.disabled = true;
        sealBtn.textContent = '✅ Đã Niêm Phong!';
        if (statusEl) statusEl.classList.remove('hidden');
      }

      sealBtn.addEventListener('click', () => {
        const txt = textarea.value.trim();
        if (!txt) {
          textarea.style.borderColor = '#f87171';
          setTimeout(() => textarea.style.borderColor = '', 1200);
          return;
        }
        playSynthSound('paper');
        localStorage.setItem('loveCapsule', JSON.stringify({ text: txt, sealedAt: new Date().toISOString() }));
        textarea.disabled = true;
        sealBtn.disabled = true;
        sealBtn.textContent = '✅ Đã Niêm Phong!';
        if (statusEl) statusEl.classList.remove('hidden');
        playSynthSound('success');
      });
    })();

    /* ── Mixtape Track Switcher ── */
    (function initMixtapeTracks() {
      const tracks = document.querySelectorAll('.track-item');
      const cassette = document.querySelector('.cassette-tape');
      if (!tracks.length) return;

      const trackMapping = [0, 6, 7]; // 01: Love Sweet Love, 02: Ocean Breeze, 03: Forever Yours

      tracks.forEach(track => {
        track.addEventListener('click', () => {
          playSynthSound('click');
          tracks.forEach(t => {
            t.classList.remove('active');
            const badge = t.querySelector('.track-badge');
            if (badge) badge.textContent = 'Kỷ niệm';
          });
          track.classList.add('active');
          const badge = track.querySelector('.track-badge');
          if (badge) badge.textContent = 'Đang phát 🎵';

          const trackNum = parseInt(track.dataset.track || '1', 10);
          const targetIndex = trackMapping[trackNum - 1] ?? 0;
          if (typeof LoveAudioEngine !== 'undefined' && LoveAudioEngine.loadTrack) {
            LoveAudioEngine.loadTrack(targetIndex, true);
          }
        });
      });

      // Synchronize cassette wheels with bgMusic play / pause events
      if (dom.bgMusic && cassette) {
        dom.bgMusic.addEventListener('play', () => cassette.classList.add('playing'));
        dom.bgMusic.addEventListener('pause', () => cassette.classList.remove('playing'));
        if (!dom.bgMusic.paused) cassette.classList.add('playing');
      }
    })();


    /* ── Bucket List Progress ── */
    (function initBucketList() {
      const checks = document.querySelectorAll('.bucket-check');
      const countEl = document.getElementById('bucket-count');
      const fillEl = document.querySelector('.bucket-fill');
      if (!checks.length) return;
      const TOTAL = document.querySelectorAll('.bucket-item').length;
      const PRESET = document.querySelectorAll('.bucket-item.completed').length;

      function updateProgress() {
        const ticked = document.querySelectorAll('.bucket-check:checked').length;
        const done = PRESET + ticked;
        if (countEl) countEl.textContent = done + '/' + TOTAL + ' việc';
        if (fillEl) fillEl.style.width = ((done / TOTAL) * 100) + '%';
      }

      checks.forEach(cb => {
        cb.addEventListener('change', () => {
          playSynthSound(cb.checked ? 'success' : 'click');
          const item = cb.closest('.bucket-item');
          if (item) item.classList.toggle('completed', cb.checked);
          updateProgress();
        });
      });
      updateProgress();
    })();

    /* ── Couple Quiz ── */
    (function initCoupleQuiz() {
      const QUESTIONS = [
        {
          q: 'Câu 1: Chàng trai Sirius kính vuông thích điều gì nhất ở em?',
          opts: [
            { text: 'Nụ cười rạng rỡ và sự dịu dàng của em 💕', correct: true },
            { text: 'Lúc em dỗi hờn bắt anh dỗ 😤', correct: false },
            { text: 'Lúc em giành ăn hết đồ của anh 😂', correct: false }
          ],
          okMsg: '🎉 Đúng! Nụ cười em bé là điều anh yêu thích nhất trên đời!',
          ngMsg: '🥺 Cũng vui lắm nhưng… nụ cười của em mới là điều anh thích nhất đó!'
        },
        {
          q: 'Câu 2: Địa điểm kỷ niệm đặc biệt nhất của hai đứa là nơi nào?',
          opts: [
            { text: 'Bờ kè biển Phan Rí lúc hoàng hôn 🌅', correct: true },
            { text: 'Quán lẩu bình dân gần nhà 🍲', correct: false },
            { text: 'Phố đêm nhộn nhịp 🌃', correct: false }
          ],
          okMsg: '💖 Đúng rồi! Bờ kè Phan Rí — nơi chứng kiến tình yêu của tụi mình!',
          ngMsg: '🌊 Đó là bờ kè biển Phan Rí nha — nơi đặc biệt nhất với anh!'
        },
        {
          q: 'Câu 3: Mật mã tình yêu của hai đứa mình là gì? 🔑',
          opts: [
            { text: '1314 — Nhất Sinh Nhất Thế 💕', correct: true },
            { text: '0510 — Ngày sinh của anh 🌸', correct: false },
            { text: '2311 — Sinh nhật em bé 🎂', correct: false }
          ],
          okMsg: '💯 Chính xác! 1314 = Nhất Sinh Nhất Thế = Yêu em mãi mãi!',
          ngMsg: '🥺 Mật mã là 1314 nha — có nghĩa là Nhất Sinh Nhất Thế, yêu em mãi!'
        }
      ];

      let qIdx = 0, score = 0;
      const qText = document.getElementById('quiz-q-text');
      const qOpts = document.getElementById('quiz-options');
      const feedback = document.getElementById('quiz-feedback');
      const quizBox = document.getElementById('quiz-box');
      if (!qText || !qOpts || !feedback || !quizBox) return;

      function renderQ() {
        if (qIdx >= QUESTIONS.length) { showScore(); return; }
        const q = QUESTIONS[qIdx];
        qText.textContent = q.q;
        qOpts.innerHTML = '';
        feedback.className = 'quiz-feedback hidden';
        feedback.textContent = '';
        const oldNext = quizBox.querySelector('.quiz-next-btn');
        if (oldNext) oldNext.remove();

        q.opts.forEach(opt => {
          const btn = document.createElement('button');
          btn.className = 'quiz-opt-btn';
          btn.textContent = opt.text;
          btn.addEventListener('click', () => answer(opt.correct, q, btn));
          qOpts.appendChild(btn);
        });
      }

      function answer(correct, q, clicked) {
        playSynthSound(correct ? 'success' : 'click');
        qOpts.querySelectorAll('.quiz-opt-btn').forEach(b => {
          b.disabled = true;
          if (b === clicked) b.classList.add(correct ? 'correct' : 'wrong');
        });
        if (correct) score++;
        feedback.className = 'quiz-feedback ' + (correct ? 'correct-feedback' : 'wrong-feedback');
        feedback.textContent = correct ? q.okMsg : q.ngMsg;
        const nx = document.createElement('button');
        nx.className = 'quiz-next-btn';
        nx.textContent = qIdx < QUESTIONS.length - 1 ? 'Câu tiếp theo ▶' : 'Xem kết quả 🏆';
        nx.addEventListener('click', () => { qIdx++; renderQ(); });
        quizBox.appendChild(nx);
      }

      function showScore() {
        const icon = score === 3 ? '🏆' : score >= 2 ? '💕' : '🥰';
        const msg = score === 3
          ? 'Em hiểu anh quá tuyệt vời! Anh yêu em! 💖💖💖'
          : score >= 2
          ? 'Em hiểu anh khá nhiều rồi! Cùng tìm hiểu nhau thêm nhé!'
          : 'Không sao, còn cả tương lai để hiểu nhau hơn mà! 🌸';
        quizBox.innerHTML = '<div class="quiz-score-result">'
          + '<div style="font-size:3.5rem;margin-bottom:10px">' + icon + '</div>'
          + '<h4>' + score + '/' + QUESTIONS.length + ' câu đúng</h4>'
          + '<p>' + msg + '</p>'
          + '<button class="quiz-next-btn" style="margin-top:16px" id="quiz-restart-btn">Chơi Lại 🔄</button>'
          + '</div>';
        const restartBtn = document.getElementById('quiz-restart-btn');
        if (restartBtn) {
          restartBtn.addEventListener('click', () => {
            qIdx = 0; score = 0;
            quizBox.innerHTML = '<div class="quiz-question" id="quiz-q-text"></div>'
              + '<div class="quiz-options" id="quiz-options"></div>'
              + '<div class="quiz-feedback hidden" id="quiz-feedback"></div>';
            renderQ();
          });
        }
      }

      renderQ();
    })();

    /* ── Milestone: Mừng Sinh Nhật Hôm Nay (23/11) ── */
    (function initMilestone() {
      const el = document.getElementById('milestone-days');
      if (!el) return;
      el.textContent = '🎂 Hôm nay là Sinh Nhật tụi mình! 🎉';
    })();
  }

  function playTypewriterClick() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!window._typeAudioCtx) window._typeAudioCtx = new AC();
      const ctx = window._typeAudioCtx;
      if (ctx.state === 'suspended') ctx.resume();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600 + Math.random() * 400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.02);
      
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.025);
    } catch (e) {}
  }

  function startTypewriter() {
    typewriterActive = true;
    let index = 0;
    dom.letterText.textContent = '';

    typewriterInterval = setInterval(() => {
      if (index < LETTER_CONTENT.length) {
        dom.letterText.textContent += LETTER_CONTENT[index];
        if (index % 3 === 0) playTypewriterClick();
        index++;
        // Scroll letter content to bottom if it overflows
        dom.letter.scrollTop = dom.letter.scrollHeight;
      } else {
        completeTypewriter();
      }
    }, 30);
  }

  function completeTypewriter() {
    clearInterval(typewriterInterval);
    dom.letterText.textContent = LETTER_CONTENT;
    typewriterActive = false;
    typewriterCompleted = true;

    if (typeof playSynthSound === 'function') playSynthSound('chime');

    // Reveal buttons
    dom.confessionButtons.classList.remove('hidden');
    dom.letter.scrollTop = dom.letter.scrollHeight;

    // Update progress step
    if (typeof updateProgressionStep === 'function') {
      updateProgressionStep('hub');
    }
  }

  /* ─── Escaping Button ─── */
  function setupEvadingNoButton() {
    let evadeCount = 0;
    const maxEvades = 10;
    let yesScale = 1;
    let noScale = 1;

    const noTexts = [
      "Không nha 😢",
      "Suy nghĩ lại nha 🥺",
      "Cho anh cơ hội mà 🙏",
      "Em ơi đừng mà 😭",
      "Anh hứa sẽ yêu em nhiều hơn 💕",
      "Đừng từ chối anh nha 🥺",
      "Một lần thôi được không? 🥺",
      "Em chắc chưa??? 😱",
      "Thật sự không luôn sao? 😢",
      "Trái tim anh đang vỡ rồi 💔💔💔",
      "Đau lòng quá... 😭",
      "Đừng tuyệt tình thế chứ 😭",
      "Cho anh xin lỗi mà 🙏",
      "Không thể nào! 😱",
      "KHÔNGGG 😭😭😭"
    ];

    const rejectCounter = document.getElementById('reject-counter');
    if (rejectCounter) {
      rejectCounter.textContent = `Đã từ chối: 0/${maxEvades} lần 😤`;
    }

    function evade(e) {
      if (evadeCount >= maxEvades) return;
      
      evadeCount++;

      // Update counter
      if (rejectCounter) {
        rejectCounter.textContent = `Đã từ chối: ${evadeCount}/${maxEvades} lần 😤`;
      }

      // Grow yes, shrink no
      yesScale += 0.1;
      if (yesScale > 2) yesScale = 2;
      noScale -= 0.05;
      
      dom.btnYes.style.transform = `scale(${yesScale})`;
      dom.btnNo.style.transform = `scale(${noScale})`;
      dom.btnNo.style.setProperty('--no-scale', noScale);

      // After 7 evades, shake the no button
      if (evadeCount >= 7 && evadeCount < maxEvades) {
        dom.btnNo.classList.add('shake-violently');
      }

      if (evadeCount >= maxEvades) {
        // Poof animation
        dom.btnNo.classList.remove('shake-violently');
        dom.btnNo.classList.add('poof-disappear');
        setTimeout(() => {
          dom.btnNo.style.display = 'none';
        }, 500); // match animation duration
        return;
      }

      // Calculate a random position inside the viewport
      const padding = 40; // pixels to keep clear from screen borders
      const btnWidth = dom.btnNo.offsetWidth || 100;
      const btnHeight = dom.btnNo.offsetHeight || 40;

      const maxX = window.innerWidth - btnWidth - padding;
      const maxY = window.innerHeight - btnHeight - padding;

      // Random coords
      let randomX = padding + Math.random() * (maxX - padding);
      let randomY = padding + Math.random() * (maxY - padding);

      // Append to document.body to prevent layout transform containment issues
      if (dom.btnNo.parentNode !== document.body) {
        document.body.appendChild(dom.btnNo);
      }

      // Make sure the button is fixed styled to escape
      dom.btnNo.classList.add('evade');
      dom.btnNo.style.left = `${randomX}px`;
      dom.btnNo.style.top = `${randomY}px`;

      // Change button text sequentially
      const textIndex = Math.min(evadeCount - 1, noTexts.length - 1);
      dom.btnNo.textContent = noTexts[textIndex];

      // Sad animal particles
      createEvadeParticles(e);
      spawnFunnyPetReaction();
    }

    dom.btnNo.addEventListener('mouseenter', evade);
    dom.btnNo.addEventListener('click', (e) => {
      e.preventDefault();
      evade(e);
    });
    dom.btnNo.addEventListener('touchstart', (e) => {
      e.preventDefault(); // prevent touch tap event
      evade(e);
    }, { passive: false });
  }

  function spawnFunnyPetReaction() {
    const pets = [
      { emoji: '😿', text: 'Sao em nỡ từ chối anh... 💔' },
      { emoji: '🥺', text: 'Cho anh một cơ hội đi mà! 🙏' },
      { emoji: '😭', text: 'Anh khóc thật đấy nha... 💦' },
      { emoji: '🐻', text: 'Gấu ôm cũng biết đau lòng đó... 💔' },
      { emoji: '🐰', text: 'Đừng từ chối chú thỏ tội nghiệp này... 🐰' },
      { emoji: '🐱', text: 'Meo meo... Đồng ý đi em ơi! 💕' }
    ];

    const pet = pets[Math.floor(Math.random() * pets.length)];
    const container = document.createElement('div');
    container.className = 'funny-pet-popup';
    container.innerHTML = `
      <span class="pet-emoji">${pet.emoji}</span>
      <span class="pet-text">${pet.text}</span>
    `;

    // Random corner or side
    const side = Math.random() > 0.5 ? 'left' : 'right';
    container.style[side] = '20px';
    container.style.bottom = '-120px'; // start hidden below
    container.style.position = 'fixed';
    container.style.zIndex = '3000';
    
    document.body.appendChild(container);

    // Play a synth squeak sound
    playCuteSqueak();

    // Trigger slide up transition
    setTimeout(() => {
      container.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      container.style.bottom = '40px'; // slide up
    }, 50);

    // Slide down and remove after 2.5s
    setTimeout(() => {
      container.style.bottom = '-120px';
      container.style.opacity = '0';
      setTimeout(() => container.remove(), 600);
    }, 2500);
  }

  function playCuteSqueak() {
    if (!synthAudioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      synthAudioCtx = new AudioContext();
    }
    if (synthAudioCtx.state === 'suspended') {
      synthAudioCtx.resume();
    }
    const t = synthAudioCtx.currentTime;
    const osc = synthAudioCtx.createOscillator();
    const gain = synthAudioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600 + Math.random() * 200, t);
    osc.frequency.exponentialRampToValueAtTime(1200 + Math.random() * 200, t + 0.15);
    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    osc.connect(gain);
    gain.connect(synthAudioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  function createEvadeParticles(e) {
    const emojis = ['🐱😿', '🐻😢', '🐶🥺', '🦊😞', '🐰💔'];
    
    const rect = dom.btnNo.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const emoji = document.createElement('div');
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.position = 'fixed';
    emoji.style.left = `${x}px`;
    emoji.style.top = `${y}px`;
    emoji.style.zIndex = '2000';
    emoji.classList.add('floating-sad-emoji');
    
    document.body.appendChild(emoji);

    setTimeout(() => emoji.remove(), 1500);
  }

  function initEndingTabs() {
    const navBtns = document.querySelectorAll('.ending-nav-btn');
    const panels = document.querySelectorAll('.ending-panel');

    navBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.endingTab;
        navBtns.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetPanel = document.getElementById(`ending-panel-${tab}`);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
        if (typeof playSynthSound === 'function') playSynthSound('click');
      });
    });
  }

  /* 🎂 Interactive Birthday Candle Blow (Touch & Real Mic) */
  function initBirthdayCandle() {
    const candle = document.getElementById('birthday-candle');
    const flame = document.getElementById('candle-flame');
    const touchBtn = document.getElementById('blow-touch-btn');
    const micBtn = document.getElementById('blow-mic-btn');
    const wishText = document.getElementById('candle-wish-text');
    if (!candle) return;

    let isBlown = false;
    let micStream = null;
    let micAudioCtx = null;

    function blowOutCandle() {
      if (isBlown) {
        // Relight candle
        candle.classList.remove('blown');
        isBlown = false;
        if (touchBtn) touchBtn.textContent = '💨 Chạm Thổi Nến';
        if (wishText) wishText.textContent = 'Em hãy ước một điều ước trong lòng rồi thổi tắt nến nhé! ✨';
        playSynthSound('click');
        return;
      }

      isBlown = true;
      candle.classList.add('blown');
      sendTelemetryEvent('blow_candle');
      if (touchBtn) touchBtn.textContent = '🕯️ Thắp Lại Nến';
      if (wishText) wishText.innerHTML = '🎉 <strong>Nến đã tắt!</strong> Điều ước sinh nhật của em đã bay lên ngàn sao! Anh hứa sẽ cùng em biến điều ước ấy thành hiện thực! 💖';

      // Haptic vibration feedback
      if (navigator.vibrate) {
        try { navigator.vibrate([100, 50, 100, 50, 200]); } catch(e){}
      }

      // Audio & Celebration
      if (typeof LoveAudioEngine !== 'undefined') {
        LoveAudioEngine.play('toneMelody');
        setTimeout(() => LoveAudioEngine.play('sparkle'), 500);
      } else {
        playSynthSound('success');
      }

      if (typeof startConfetti === 'function') startConfetti();

      // Stop mic listening if active
      if (micStream) {
        try { micStream.getTracks().forEach(track => track.stop()); } catch(e){}
        micStream = null;
        if (micBtn) micBtn.textContent = '🎙️ Thổi Bằng Micro Thật';
      }
    }

    if (flame) flame.addEventListener('click', blowOutCandle);
    if (touchBtn) touchBtn.addEventListener('click', blowOutCandle);

    if (micBtn) {
      micBtn.addEventListener('click', async () => {
        if (isBlown) {
          blowOutCandle(); // Relight
          return;
        }

        if (micStream) {
          // Already listening, stop it
          try { micStream.getTracks().forEach(track => track.stop()); } catch(e){}
          micStream = null;
          micBtn.textContent = '🎙️ Thổi Bằng Micro Thật';
          return;
        }

        try {
          micBtn.textContent = '🌬️ Đang nghe... Hãy thổi vào mic!';
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          micStream = stream;
          const AC = window.AudioContext || window.webkitAudioContext;
          micAudioCtx = new AC();
          const source = micAudioCtx.createMediaStreamSource(stream);
          const analyser = micAudioCtx.createAnalyser();
          analyser.fftSize = 256;
          source.connect(analyser);

          const bufferLength = analyser.frequencyBinCount;
          const dataArray = new Uint8Array(bufferLength);

          function detectBlow() {
            if (!micStream || isBlown) return;
            analyser.getByteFrequencyData(dataArray);
            let sum = 0;
            for (let i = 0; i < bufferLength; i++) {
              sum += dataArray[i];
            }
            const avg = sum / bufferLength;
            // High energy sound like blowing onto mic
            if (avg > 50) {
              blowOutCandle();
              return;
            }
            requestAnimationFrame(detectBlow);
          }
          detectBlow();
        } catch(err) {
          console.warn('Microphone access denied or error:', err);
          micBtn.textContent = '⚠️ Hãy dùng nút Chạm Thổi Nến';
          setTimeout(() => {
            if (micBtn) micBtn.textContent = '🎙️ Thổi Bằng Micro Thật';
          }, 3000);
        }
      });
    }
  }

  /* 📸 Image Export Helper (html2canvas) */
  function exportElementAsImage(element, filename) {
    if (!element) return;
    if (typeof playSynthSound === 'function') playSynthSound('magic');

    if (typeof html2canvas === 'function') {
      html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: null
      }).then(canvas => {
        const dataUrl = canvas.toDataURL('image/png');
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth < 768;
        if (isMobile) {
          let modal = document.querySelector('.photo-export-modal');
          if (!modal) {
            modal = document.createElement('div');
            modal.className = 'photo-export-modal';
            modal.innerHTML = `
              <div class="photo-export-content">
                <img src="${dataUrl}" alt="${filename}">
                <p class="photo-export-tip">📱 Nhấn giữ vào ảnh để "Lưu vào Thư Viện Ảnh" nhé! 💕</p>
                <button class="photo-export-close-btn">Đóng</button>
              </div>
            `;
            document.body.appendChild(modal);
            modal.querySelector('.photo-export-close-btn').addEventListener('click', () => modal.remove());
            modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
          } else {
            modal.querySelector('img').src = dataUrl;
            modal.classList.remove('hidden');
          }
        } else {
          const link = document.createElement('a');
          link.download = filename;
          link.href = dataUrl;
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
      }).catch(err => {
        console.warn('html2canvas error:', err);
        alert('✨ Hãy chụp màn hình để lưu kỷ niệm đẹp này nha! 💕');
      });
    } else {
      alert('✨ Hãy chụp màn hình để lưu kỷ niệm đẹp này nha! 💕');
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     HAPPY ENDING & FIREWORKS
     ═══════════════════════════════════════════════════════════════ */
  function happyEnding() {
    sendTelemetryEvent('accept_confession');
    // Play celebratory Tone.js romantic arpeggio and sparkles
    if (typeof LoveAudioEngine !== 'undefined') {
      LoveAudioEngine.play('toneMelody');
      setTimeout(() => LoveAudioEngine.play('sparkle'), 600);
    }

    // Restore spotify player and lyrics if hidden
    if (dom.spotifyPlayer) dom.spotifyPlayer.classList.remove('hide-for-letter');

    const lyricsOverlay = document.getElementById('lyrics-overlay');
    if (lyricsOverlay) lyricsOverlay.classList.remove('hide-for-letter');

    // Hide envelope smoothly instead of abruptly
    dom.envelopeWrapper.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    dom.envelopeWrapper.style.opacity = '0';
    dom.envelopeWrapper.style.transform = 'translateY(-20px) scale(0.9)';
    
    dom.btnNo.classList.remove('evade');
    dom.btnNo.style.pointerEvents = 'none';

    setTimeout(() => {
      dom.envelopeWrapper.classList.add('hidden');
      dom.envelopeWrapper.style.opacity = '';
      dom.envelopeWrapper.style.transform = '';
      dom.btnNo.style.display = 'none'; // fully remove No button

      // Show ending card
      dom.happyEndingCard.classList.remove('hidden');

      // Initialize tabs
      initEndingTabs();

      // Fire fireworks
      if (typeof initFireworks === 'function') initFireworks();

      // Start Realtime Love clock
      if (typeof startLoveClock === 'function') startLoveClock();

      // Update progress step
      if (typeof updateProgressionStep === 'function') {
        updateProgressionStep('ending');
      }

      // Initialize scratch card
      if (typeof initScratchCard === 'function') initScratchCard();

      // Initialize Birthday Candle Blow
      if (typeof initBirthdayCandle === 'function') initBirthdayCandle();

      // Hook up download certificate button
      const certBtn = document.getElementById('download-cert-btn');
      if (certBtn) {
        certBtn.addEventListener('click', () => {
          exportElementAsImage(document.querySelector('.cert-border'), 'GiayChungNhan_Sirius_NonHong.png');
        });
      }
      
      // Initialize Love Hub
      if (typeof initLoveHub === 'function') initLoveHub();

      // Initialize Google Drive Universe Gallery
      if (typeof initUniverseGallery === 'function') initUniverseGallery();

      // Initialize Arcade Game
      initArcadeGame();
    }, 800);
  }

  /* ═══════════════════════════════════════════════════════════════
     🎮 ARCADE GAME: Bắt Trái Tim Rơi (30 giây)
     ═══════════════════════════════════════════════════════════════ */
  function initArcadeGame() {
    const wrapper     = document.getElementById('game-canvas-wrapper');
    const catcher     = document.getElementById('game-catcher');
    const overlay     = document.getElementById('game-start-overlay');
    const playBtn     = document.getElementById('game-play-btn');
    const scoreEl     = document.getElementById('game-score');
    const timerEl     = document.getElementById('game-timer');
    const highEl      = document.getElementById('game-highscore');
    const rewardNote  = document.getElementById('game-reward-note');
    const finalScore  = document.getElementById('final-score');
    if (!wrapper || !catcher || !playBtn) return;

    const HEARTS = ['💖','💕','❤️','🌸','✨','💗','💓'];
    const DURATION = 30;
    let score = 0;
    let highScore = parseInt(localStorage.getItem('arcadeHigh') || '0', 10);
    let running = false;
    let remaining = DURATION;
    let timerInterval = null;
    let spawnInterval = null;
    let catcherX = wrapper.offsetWidth / 2;
    const CATCHER_W = 50;

    if (highEl) highEl.textContent = highScore;

    // Move catcher via mouse
    wrapper.addEventListener('mousemove', (e) => {
      if (!running) return;
      const rect = wrapper.getBoundingClientRect();
      catcherX = e.clientX - rect.left;
      moveCatcher();
    });

    // Move catcher via touch
    wrapper.addEventListener('touchmove', (e) => {
      if (!running) return;
      e.preventDefault();
      const rect = wrapper.getBoundingClientRect();
      catcherX = e.touches[0].clientX - rect.left;
      moveCatcher();
    }, { passive: false });

    function moveCatcher() {
      const half = CATCHER_W / 2;
      const maxX = wrapper.offsetWidth - half;
      catcherX = Math.max(half, Math.min(catcherX, maxX));
      catcher.style.left = catcherX + 'px';
      catcher.style.transform = 'translateX(-50%)';
    }

    playBtn.addEventListener('click', startGame);

    function startGame() {
      score = 0;
      remaining = DURATION;
      running = true;
      if (scoreEl) scoreEl.textContent = '0';
      if (timerEl) timerEl.textContent = DURATION + 's';
      if (rewardNote) rewardNote.classList.add('hidden');
      overlay.style.display = 'none';

      // Clear old hearts
      wrapper.querySelectorAll('.falling-heart').forEach(h => h.remove());

      timerInterval = setInterval(() => {
        remaining--;
        if (timerEl) timerEl.textContent = remaining + 's';
        if (remaining <= 0) endGame();
      }, 1000);

      // Spawn hearts at increasing rate
      let spawnDelay = 800;
      function scheduleSpawn() {
        if (!running) return;
        spawnHeart();
        spawnDelay = Math.max(250, spawnDelay - 12);
        spawnInterval = setTimeout(scheduleSpawn, spawnDelay);
      }
      scheduleSpawn();
    }

    function spawnHeart() {
      if (!running) return;
      const heart = document.createElement('div');
      heart.className = 'falling-heart';
      heart.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
      const leftPct = 5 + Math.random() * 90;
      heart.style.left = leftPct + '%';
      const fallDur = 1.8 + Math.random() * 1.5;
      heart.style.animationDuration = fallDur + 's';

      wrapper.appendChild(heart);

      // Check catch on animation frame basis
      const checkInterval = setInterval(() => {
        if (!running) { clearInterval(checkInterval); heart.remove(); return; }
        const hr = heart.getBoundingClientRect();
        const wr = wrapper.getBoundingClientRect();
        const cr = catcher.getBoundingClientRect();
        const heartBottom = hr.bottom;
        const catcherTop  = cr.top;
        const catcherLeft = cr.left;
        const catcherRight = cr.right;
        const heartMidX = hr.left + hr.width / 2;

        if (heartBottom >= catcherTop && heartBottom <= cr.bottom
            && heartMidX >= catcherLeft && heartMidX <= catcherRight) {
          // Caught!
          score++;
          if (scoreEl) scoreEl.textContent = score;
          playSynthSound('magic');
          clearInterval(checkInterval);
          heart.remove();
          // Pop animation on catcher
          catcher.style.transform = 'translateX(-50%) scale(1.3)';
          setTimeout(() => { catcher.style.transform = 'translateX(-50%) scale(1)'; }, 150);
        } else if (heartBottom > wr.bottom - wr.top + 60) {
          clearInterval(checkInterval);
          heart.remove();
        }
      }, 40);
    }

    function endGame() {
      running = false;
      clearInterval(timerInterval);
      clearTimeout(spawnInterval);
      wrapper.querySelectorAll('.falling-heart').forEach(h => h.remove());

      if (score > highScore) {
        highScore = score;
        localStorage.setItem('arcadeHigh', highScore);
        if (highEl) highEl.textContent = highScore;
      }

      // Show overlay with restart
      overlay.style.display = 'flex';
      playBtn.textContent = '🔄 Chơi Lại (' + DURATION + 's)';

      if (rewardNote && finalScore) {
        finalScore.textContent = score;
        rewardNote.classList.remove('hidden');
      }
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     🌌 GOOGLE DRIVE LIVE CLOUD UNIVERSE GALLERY
     ═══════════════════════════════════════════════════════════════ */
  function initUniverseGallery() {
    const grid = document.getElementById('universe-grid');
    const countEl = document.getElementById('universe-photo-count');
    const lightbox = document.getElementById('universe-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxCaption = document.getElementById('lightbox-caption');

    if (!grid || !CONFIG.DRIVE_PHOTOS || CONFIG.DRIVE_PHOTOS.length === 0) return;

    if (countEl) countEl.textContent = `${CONFIG.DRIVE_PHOTOS.length} Ảnh`;

    grid.innerHTML = '';
    let currentLightboxIdx = 0;

    CONFIG.DRIVE_PHOTOS.forEach((fileId, idx) => {
      const card = document.createElement('div');
      card.className = 'universe-card';
      card.dataset.index = idx;

      // Google Drive Direct Thumbnail URL (sz=w600 for crisp quality)
      const driveThumbUrl = `https://drive.google.com/thumbnail?id=${fileId}&sz=w600`;
      const driveFullUrl = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;

      card.innerHTML = `
        <div class="u-img-wrapper">
          <img src="${driveThumbUrl}" alt="Kỷ niệm ${idx + 1}" loading="lazy" onerror="this.src='assets/scene-01.png'">
          <div class="u-hover-overlay">
            <span class="u-zoom-icon">🔍</span>
            <span class="u-star-badge">✨ Kỷ niệm #${idx + 1}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        currentLightboxIdx = idx;
        openLightbox(driveFullUrl, idx);
        if (typeof playSynthSound === 'function') playSynthSound('click');
      });

      grid.appendChild(card);
    });

    function openLightbox(url, idx) {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = url;
      if (lightboxCaption) {
        lightboxCaption.innerHTML = `🌟 Vì sao kỷ niệm <strong>#${idx + 1} / ${CONFIG.DRIVE_PHOTOS.length}</strong> — Tình Yêu Của Anh & Em 💕`;
      }
      lightbox.classList.remove('hidden');
    }

    function closeLightbox() {
      if (lightbox) lightbox.classList.add('hidden');
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentLightboxIdx = (currentLightboxIdx - 1 + CONFIG.DRIVE_PHOTOS.length) % CONFIG.DRIVE_PHOTOS.length;
        const id = CONFIG.DRIVE_PHOTOS[currentLightboxIdx];
        openLightbox(`https://drive.google.com/thumbnail?id=${id}&sz=w1600`, currentLightboxIdx);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentLightboxIdx = (currentLightboxIdx + 1) % CONFIG.DRIVE_PHOTOS.length;
        const id = CONFIG.DRIVE_PHOTOS[currentLightboxIdx];
        openLightbox(`https://drive.google.com/thumbnail?id=${id}&sz=w1600`, currentLightboxIdx);
      });
    }
  }

  /* ─── Fireworks Engine ─── */
  function initFireworks() {
    const canvas = dom.fireworksCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    const particles = [];
    const colors = ['#FF69B4', '#FF1493', '#FFD700', '#00FFFF', '#FF00FF', '#7CFC00'];

    class FireworkParticle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 6 + 2;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.radius = Math.random() * 2 + 1;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.005;
        this.gravity = 0.04;
      }

      update() {
        this.x += this.vx;
        this.vy += this.gravity;
        this.y += this.vy;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function spawnExplosion(x, y) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 60; i++) {
        particles.push(new FireworkParticle(x, y, color));
      }
    }

    // Continuously spawn fireworks
    const spawnTimer = setInterval(() => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * (canvas.height * 0.6);
      spawnExplosion(x, y);
    }, 800);

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render Active Shooting Stars
      for (let i = activeShootingStars.length - 1; i >= 0; i--) {
        const star = activeShootingStars[i];

        ctx.save();
        // star tail
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.lineWidth = star.size;
        ctx.moveTo(star.x, star.y);
        if (star.trail.length > 0) {
          ctx.lineTo(star.trail[0].x, star.trail[0].y);
        }
        ctx.stroke();

        // star glow head
        ctx.beginPath();
        ctx.fillStyle = '#fff';
        ctx.shadowColor = '#fff';
        ctx.shadowBlur = 10;
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // update trail coords
        star.trail.unshift({ x: star.x, y: star.y });
        if (star.trail.length > 8) star.trail.pop();

        const angle = Math.atan2(star.targetY - star.y, star.targetX - star.x);
        star.x += Math.cos(angle) * star.speed;
        star.y += Math.sin(angle) * star.speed;

        const dist = Math.hypot(star.targetX - star.x, star.targetY - star.y);
        if (dist < 20) {
          star.opacity -= 0.05;
          if (star.opacity <= 0) {
            activeShootingStars.splice(i, 1);
          }
        }
      }

      // Render Fireworks
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.alpha <= 0) {
          particles.splice(i, 1);
        } else {
          p.draw();
        }
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  /* ─── Realtime Love Clock ─── */
  function startLoveClock() {
    // Starting date is the current timestamp when Yes is clicked
    const startDate = new Date();

    function updateClock() {
      const now = new Date();
      const difference = now - startDate;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      dom.clockDays.textContent = days;
      dom.clockHours.textContent = hours;
      dom.clockMinutes.textContent = minutes;
      dom.clockSeconds.textContent = seconds;
    }

    // Run immediately and then every second
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ═══════════════════════════════════════════════════════════════
     PREMIUM CAROUSEL & STAR WISH
     ═══════════════════════════════════════════════════════════════ */
  let activeCardIndex = 0;
  const totalCards = 4;

  function initCardStack() {
    const cards = dom.cardStack.querySelectorAll('.stack-card');

    function updateStack() {
      cards.forEach((card, idx) => {
        card.classList.remove('active', 'prev');
        if (idx === activeCardIndex) {
          card.classList.add('active');
        } else if (idx < activeCardIndex) {
          card.classList.add('prev');
        }
      });
      dom.stackIndicator.textContent = `${activeCardIndex + 1} / ${totalCards}`;
    }

    dom.stackPrev.addEventListener('click', () => {
      if (activeCardIndex > 0) {
        activeCardIndex--;
        updateStack();
      }
    });

    dom.stackNext.addEventListener('click', () => {
      if (activeCardIndex < totalCards - 1) {
        activeCardIndex++;
        updateStack();
      }
    });

    // Mobile Touch Swipe for Card Stack
    let stackTouchStartX = 0;
    let stackTouchStartY = 0;
    if (dom.cardStack) {
      dom.cardStack.addEventListener('touchstart', (e) => {
        stackTouchStartX = e.touches[0].clientX;
        stackTouchStartY = e.touches[0].clientY;
      }, { passive: true });

      dom.cardStack.addEventListener('touchend', (e) => {
        const diffX = stackTouchStartX - e.changedTouches[0].clientX;
        const diffY = stackTouchStartY - e.changedTouches[0].clientY;
        if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX > 0 && activeCardIndex < totalCards - 1) {
            activeCardIndex++;
            updateStack();
            if (typeof playSynthSound === 'function') playSynthSound('paper');
          } else if (diffX < 0 && activeCardIndex > 0) {
            activeCardIndex--;
            updateStack();
            if (typeof playSynthSound === 'function') playSynthSound('paper');
          }
        }
      }, { passive: true });
    }

    updateStack();
  }

  function initWishStar() {
    dom.wishBtn.addEventListener('click', () => {
      dom.wishPopup.classList.remove('hidden');
      dom.wishInput.value = '';
    });

    dom.wishCancel.addEventListener('click', () => {
      dom.wishPopup.classList.add('hidden');
    });

    dom.wishSubmit.addEventListener('click', () => {
      const wishVal = dom.wishInput.value.trim();
      if (wishVal) {
        dom.wishPopup.classList.add('hidden');
        launchShootingStar(wishVal);
      }
    });

    initConstellationCanvas();
  }

  function initConstellationCanvas() {
    const canvas = document.getElementById('constellation-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      canvas.width = rect.width * (window.devicePixelRatio || 1);
      canvas.height = rect.height * (window.devicePixelRatio || 1);
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    }
    resize();
    window.addEventListener('resize', resize);

    const stars = [];
    for (let i = 0; i < 18; i++) {
      stars.push({
        x: Math.random() * (canvas.offsetWidth || 300),
        y: Math.random() * (canvas.offsetHeight || 180),
        r: 1 + Math.random() * 1.5,
        alpha: 0.3 + Math.random() * 0.7,
        speed: 0.02 + Math.random() * 0.03,
        userPlanted: false
      });
    }

    function addStar(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      stars.push({
        x, y,
        r: 3.5,
        alpha: 1,
        speed: 0.01,
        userPlanted: true
      });
      if (typeof playSynthSound === 'function') playSynthSound('magic');
    }

    canvas.addEventListener('click', (e) => addStar(e.clientX, e.clientY));
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        addStar(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    function render() {
      const w = canvas.offsetWidth || 300;
      const h = canvas.offsetHeight || 180;
      ctx.clearRect(0, 0, w, h);

      // Connect user planted stars with glowing starlight lines
      const userStars = stars.filter(s => s.userPlanted);
      if (userStars.length >= 2) {
        ctx.strokeStyle = 'rgba(244, 114, 182, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let i = 0; i < userStars.length; i++) {
          for (let j = i + 1; j < userStars.length; j++) {
            const dx = userStars[i].x - userStars[j].x;
            const dy = userStars[i].y - userStars[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 160) {
              ctx.moveTo(userStars[i].x, userStars[i].y);
              ctx.lineTo(userStars[j].x, userStars[j].y);
            }
          }
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw all twinkling stars
      stars.forEach(s => {
        s.alpha += Math.sin(Date.now() * s.speed) * 0.02;
        const currentAlpha = Math.max(0.2, Math.min(1, s.alpha));
        
        ctx.fillStyle = s.userPlanted ? `rgba(255, 182, 193, ${currentAlpha})` : `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.shadowColor = s.userPlanted ? '#ec4899' : '#fff';
        ctx.shadowBlur = s.userPlanted ? 8 : 3;
        
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(render);
    }
    render();
  }

  function launchShootingStar(wishText) {
    sendTelemetryEvent('wish_star', { wish: wishText });
    if (typeof LoveAudioEngine !== 'undefined') {
      LoveAudioEngine.play('toneLoveChord');
      setTimeout(() => LoveAudioEngine.play('ding'), 400);
    }
    // Inject shooting star settings to draw on loop
    activeShootingStars.push({

      x: 0,
      y: window.innerHeight * 0.8,
      targetX: window.innerWidth * 0.8,
      targetY: window.innerHeight * 0.1,
      speed: 12,
      size: 4,
      opacity: 1,
      trail: []
    });

    // Bubble message notice
    const notice = document.createElement('div');
    notice.className = 'wish-notice';
    notice.innerHTML = `🌟 Điều ước <em>"${wishText}"</em> của em đã bay lên trời sao và anh sẽ là người thực hiện nó! 💕`;
    notice.style.cssText = `
      position: fixed;
      bottom: 120px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: rgba(255, 105, 180, 0.9);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      padding: 12px 24px;
      border-radius: 20px;
      font-family: var(--font-romantic);
      font-size: 1.25rem;
      color: white;
      box-shadow: 0 8px 30px rgba(255, 105, 180, 0.4);
      z-index: 10001;
      opacity: 0;
      transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
      text-align: center;
      max-width: 90%;
    `;
    document.body.appendChild(notice);

    setTimeout(() => {
      notice.style.opacity = '1';
      notice.style.transform = 'translateX(-50%) translateY(0)';
    }, 100);

    setTimeout(() => {
      notice.style.opacity = '0';
      notice.style.transform = 'translateX(-50%) translateY(-20px)';
      setTimeout(() => notice.remove(), 500);
    }, 6000);
  }

  /* ═══════════════════════════════════════════════════════════════
     INTERACTIVE CURSOR TRAIL (Magic Hearts)
     ═══════════════════════════════════════════════════════════════ */
  function initCursorTrail() {
    let lastTime = 0;
    const icons = ['💖', '✨', '🌸', '💕', '❤️'];

    function spawn(x, y) {
      const el = document.createElement('span');
      el.className = 'cursor-heart';
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;

      const rotate = Math.random() * 360;
      el.style.transform = `translate(-50%, -50%) scale(${0.5 + Math.random() * 0.7}) rotate(${rotate}deg)`;

      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }

    document.addEventListener('mousemove', (e) => {
      const now = Date.now();
      if (now - lastTime > 40) {
        spawn(e.clientX, e.clientY);
        lastTime = now;
      }
    });

    document.addEventListener('touchmove', (e) => {
      const now = Date.now();
      if (now - lastTime > 60) {
        const touch = e.touches[0];
        spawn(touch.clientX, touch.clientY);
        lastTime = now;
      }
    }, { passive: true });
  }

  /* ═══════════════════════════════════════════════════════════════
     INITIALIZATION
     ═══════════════════════════════════════════════════════════════ */
  function init() {
    try {
      // Setup scene backgrounds
      initSceneBackgrounds();

      // Init particles
      if (dom.particlesCanvas) {
        const particles = new ParticlesEngine(dom.particlesCanvas);
        particles.init(50);
      }

      // Init story (but don't auto-play yet - wait for cinematic intro)
      initStory();

      // Init calendar pickers
      if (dom.calAnh && dom.calGridAnh) {
        new CalendarPicker(
          dom.calAnh,
          dom.calGridAnh,
          document.getElementById('year-picker-anh'),
          'selectedDobAnh',
          CONFIG.CORRECT_DOB_ANH
        );
      }
      if (dom.calEm && dom.calGridEm) {
        new CalendarPicker(
          dom.calEm,
          dom.calGridEm,
          document.getElementById('year-picker-em'),
          'selectedDobEm',
          CONFIG.CORRECT_DOB_EM
        );
      }

      // Init PIN pad
      initPinPad();

      // Init Step-by-step Login
      initStepByStepLogin();

      // Start petal rain
      startPetalRain();

      // Start cursor trail effect
      initCursorTrail();

      // Start 3D Parallax Tilt & Gyroscope Engine
      if (typeof initTiltAndGyroscope === 'function') {
        initTiltAndGyroscope();
      }

      // Initialize Multimedia Suite
      initThemeSwitcher();
      initSFXSoundboard();
      initKalimba();
      initFloatingLanterns();

      // Register PWA Service Worker
      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('PWA Service Worker registered:', reg.scope))
            .catch(err => console.warn('PWA Service Worker registration failed:', err));
        });
      }

      // PWA Install Prompt & iOS Support
      (function initPWAInstall() {
        let deferredPrompt = null;
        const pwaInstallPill = document.getElementById('pwa-install-pill');
        const pwaModal = document.getElementById('pwa-modal');
        const pwaModalClose = document.getElementById('pwa-modal-close');
        const pwaInstallActionBtn = document.getElementById('pwa-install-action-btn');
        const pwaIosInstructions = document.getElementById('pwa-ios-instructions');
        const pwaActionBox = document.getElementById('pwa-action-box');

        const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

        if (isStandalone && pwaInstallPill) {
          pwaInstallPill.style.display = 'none';
        }

        window.addEventListener('beforeinstallprompt', (e) => {
          e.preventDefault();
          deferredPrompt = e;
          if (pwaInstallPill) {
            pwaInstallPill.classList.add('pwa-pulse');
          }
        });

        if (pwaInstallPill) {
          pwaInstallPill.addEventListener('click', () => {
            playSynthSound('click');
            if (pwaModal) pwaModal.classList.add('active');
            if (isIos) {
              if (pwaIosInstructions) pwaIosInstructions.classList.remove('hidden');
              if (pwaActionBox) pwaActionBox.classList.add('hidden');
            } else {
              if (pwaIosInstructions) pwaIosInstructions.classList.add('hidden');
              if (pwaActionBox) pwaActionBox.classList.remove('hidden');
            }
          });
        }

        if (pwaModalClose && pwaModal) {
          pwaModalClose.addEventListener('click', () => {
            playSynthSound('click');
            pwaModal.classList.remove('active');
          });
        }

        if (pwaInstallActionBtn) {
          pwaInstallActionBtn.addEventListener('click', async () => {
            if (deferredPrompt) {
              deferredPrompt.prompt();
              const { outcome } = await deferredPrompt.userChoice;
              if (outcome === 'accepted') {
                playSynthSound('success');
                if (pwaModal) pwaModal.classList.remove('active');
                if (pwaInstallPill) pwaInstallPill.style.display = 'none';
              }
              deferredPrompt = null;
            } else {
              alert('Hãy nhấn vào nút menu của trình duyệt (dấu 3 chấm ⋮) rồi chọn "Cài đặt ứng dụng" hoặc "Thêm vào màn hình chính" nhé!');
            }
          });
        }

        window.addEventListener('appinstalled', () => {
          if (pwaInstallPill) pwaInstallPill.style.display = 'none';
          if (pwaModal) pwaModal.classList.remove('active');
          console.log('Confession PWA installed successfully');
        });
      })();

      // 📸 Polaroid Memory Album Lightbox
      (function initPolaroidAlbum() {
        const POLAROID_STORIES = [
          {
            scene: 1,
            img: 'assets/scene-01.png',
            title: '1. Chuyến Xe Quốc Lộ 1A 🚌',
            desc: 'Khoảnh khắc anh đứng chờ em từ xa, nhìn thấy bóng dáng nhỏ nhắn và chiếc nón hồng pastel quen thuộc, tim anh đập rộn ràng không ngừng.',
            date: 'Phan Rí Cửa • Ngày Gặp Lại'
          },
          {
            scene: 2,
            img: 'assets/scene-02.png',
            title: '2. Ly Trà Sữa Đầu Tiên 🧋',
            desc: 'Quán nước ven đường lộng gió, vị ngọt của trà sữa cũng chẳng thể sánh bằng nụ cười dịu dàng và ánh mắt lấp lánh của em.',
            date: 'Hẹn Hò • Nụ Cười Em Bé'
          },
          {
            scene: 3,
            img: 'assets/scene-03.png',
            title: '3. Đôi Nón Bảo Hiểm Định Mệnh 🛵',
            desc: 'Chiếc nón xanh mint của anh sánh đôi bên chiếc nón hồng pastel của em. Hai gam màu ngọt ngào gắn liền với mọi nẻo đường.',
            date: 'Sirius & Nón Hồng • Mảnh Ghép Đôi'
          },
          {
            scene: 4,
            img: 'assets/scene-04.png',
            title: '4. Khung Hình Photobooth Nhí Nhảnh 📸',
            desc: 'Bốn bức ảnh 4-cut ghi lại từng biểu cảm ngốc xít, em làm trò đáng yêu khiến anh chỉ biết cười ngắm nhìn say đắm.',
            date: 'Kỷ Niệm • Photobooth 4-Cut'
          },
          {
            scene: 5,
            img: 'assets/scene-05.png',
            title: '5. Thổi Nến Sinh Nhật Tuổi 19 🎂',
            desc: 'Ánh nến lung linh soi sáng nụ cười em. Điều ước của em là bí mật, còn điều ước của anh là được cùng em thổi nến mọi năm sau.',
            date: '23/11/2026 • Sinh Nhật 19 Tuổi'
          },
          {
            scene: 6,
            img: 'assets/scene-06.png',
            title: '6. Nụ Hôn Ngọt Ngào Vụng Về 💋',
            desc: 'Khoảnh khắc ngượng ngùng ấm áp nhất đời anh. Thời gian như ngừng trôi, chỉ còn tiếng sóng biển và nhịp tim hai đứa.',
            date: 'Ngọt Ngào • Bên Nhau'
          },
          {
            scene: 7,
            img: 'assets/scene-07.png',
            title: '7. Chiều Lộng Gió Bờ Kè Biển 🌊',
            desc: 'Bờ kè biển Phan Rí rì rào sóng vỗ, gió biển thổi bay lọn tóc rau tôm của em. Anh chỉ ước con đường này dài vô tận.',
            date: 'Bờ Kè Phan Rí • Hoàng Hôn Biển'
          },
          {
            scene: 8,
            img: 'assets/scene-08.png',
            title: '8. Lời Tỏ Tình Dưới Bầu Trời Sao 🌌',
            desc: 'Ngày 05/10/2024, ngày anh gom hết mọi can đảm để nắm lấy tay em và ngỏ lời: Làm người yêu anh nhé, em bé của anh?',
            date: '05/10/2024 • Kỷ Niệm Tỏ Tình'
          },
          {
            scene: 9,
            img: 'assets/scene-09.png',
            title: '9. Nụ Cười Xinh Của Em Bé Nón Hồng 🌸',
            desc: 'Dù có bao nhiêu mệt mỏi ngoài kia, chỉ cần nhìn thấy em mỉm cười là lòng anh lại bình yên và tràn ngập hạnh phúc.',
            date: 'Bình Yên • Nụ Cười Em Bé'
          },
          {
            scene: 10,
            img: 'assets/scene-10.png',
            title: '10. Phố Đêm Trên Chiếc Sirius 🏍️',
            desc: 'Xe Sirius đen lăn bánh qua từng góc phố quen, hai bàn tay nhỏ bé ôm chặt lấy anh từ phía sau sưởi ấm cả mùa đông.',
            date: 'Sirius Đen • Đêm Phan Rí'
          },
          {
            scene: 11,
            img: 'assets/scene-11.png',
            title: '11. Ổ Khóa Vàng Phan Rí Cửa 🔒',
            desc: 'Khắc tên hai đứa lên chiếc ổ khóa vàng, bấm chốt khóa chặt và ném chìa xuống biển sâu. Tình yêu này vĩnh viễn không đổi thay.',
            date: 'Love Lock Bridge • 1314 Trọn Đời'
          },
          {
            scene: 12,
            img: 'assets/scene-12.png',
            title: '12. Đêm Ngắm Sao Băng Ước Nguyện 🌠',
            desc: 'Những chiếc đèn lồng và dải sao băng bay lên trời cao, mang theo muôn vàn lời chúc bình an, hạnh phúc gửi đến tuổi 19 của em.',
            date: 'Đêm Sao • Điều Ước Thành Sự Thật'
          },
          {
            scene: 13,
            img: 'assets/scene-13.png',
            title: '13. Chiếc Hộp Thời Gian Tuổi 20 ⏳',
            desc: 'Gửi vào chiếc hộp thời gian lời hẹn ước đến ngày 23/11/2027, khi em tròn 20 tuổi, anh vẫn sẽ nắm chặt tay em như ngày đầu.',
            date: '23/11/2027 • Time Capsule Hẹn Ước'
          },
          {
            scene: 14,
            img: 'assets/scene-14.png',
            title: '14. Lời Hứa Mãi Mãi Một Đời 💍',
            desc: 'Trọn đời trọn kiếp, anh mãi là chỗ dựa vững chãi, người che mưa che nắng và yêu thương em bé nón hồng bằng cả trái tim.',
            date: 'Mãi Mãi • Yêu Em Trọn Đời 1314'
          }
        ];

        const polaroidModal = document.getElementById('polaroid-modal');
        const polaroidClose = document.getElementById('polaroid-modal-close');
        const photoView = document.getElementById('polaroid-photo-view');
        const storyTitle = document.getElementById('polaroid-story-title');
        const storyDesc = document.getElementById('polaroid-story-desc');
        const dateStamp = document.getElementById('polaroid-date-stamp');
        const prevBtn = document.getElementById('polaroid-prev-btn');
        const nextBtn = document.getElementById('polaroid-next-btn');
        const indexBadge = document.getElementById('polaroid-index-badge');
        const openAllBtn = document.getElementById('open-polaroid-album-btn');
        const cards = document.querySelectorAll('.polaroid-card');

        if (!polaroidModal) return;

        let currentIndex = 0;

        function showStory(index) {
          if (index < 0) index = POLAROID_STORIES.length - 1;
          if (index >= POLAROID_STORIES.length) index = 0;
          currentIndex = index;

          const story = POLAROID_STORIES[currentIndex];
          if (!story) return;

          if (photoView) {
            photoView.style.opacity = '0';
            photoView.style.transform = 'scale(0.96)';
            setTimeout(() => {
              photoView.style.backgroundImage = `url('${story.img}')`;
              photoView.style.opacity = '1';
              photoView.style.transform = 'scale(1)';
            }, 150);
          }
          if (storyTitle) storyTitle.textContent = story.title;
          if (storyDesc) storyDesc.textContent = story.desc;
          if (dateStamp) dateStamp.textContent = story.date;
          if (indexBadge) indexBadge.textContent = `${currentIndex + 1} / ${POLAROID_STORIES.length}`;
        }

        cards.forEach(card => {
          card.addEventListener('click', () => {
            playSynthSound('camera');
            const sceneNum = parseInt(card.dataset.scene || '1', 10);
            const foundIdx = POLAROID_STORIES.findIndex(s => s.scene === sceneNum);
            showStory(foundIdx !== -1 ? foundIdx : 0);
            polaroidModal.classList.add('active');
          });
        });

        if (openAllBtn) {
          openAllBtn.addEventListener('click', () => {
            playSynthSound('magic');
            showStory(0);
            polaroidModal.classList.add('active');
          });
        }

        if (polaroidClose) {
          polaroidClose.addEventListener('click', () => {
            playSynthSound('click');
            polaroidModal.classList.remove('active');
          });
        }

        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            playSynthSound('paper');
            showStory(currentIndex - 1);
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            playSynthSound('paper');
            showStory(currentIndex + 1);
          });
        }
      })();

      // 🎬 Cinematic Story Movie Engine (Dựng Video Tái Hiện Câu Chuyện Tình Yêu)
      (function initStoryMovieEngine() {
        const movieModal = document.getElementById('story-video-modal');
        const openMovieBtn = document.getElementById('story-movie-btn');
        const closeMovieBtn = document.getElementById('story-video-close');
        const canvas = document.getElementById('movie-canvas');
        if (!movieModal || !canvas) return;

        const ctx = canvas.getContext('2d');
        const playBtn = document.getElementById('movie-play-btn');
        const prevBtn = document.getElementById('movie-prev-btn');
        const nextBtn = document.getElementById('movie-next-btn');
        const downloadBtn = document.getElementById('movie-download-btn');
        const subtitleEl = document.getElementById('movie-subtitle');
        const timelineFill = document.getElementById('movie-timeline-fill');
        const timelineBar = document.getElementById('movie-timeline-bar');
        const timeDisplay = document.getElementById('movie-time-display');
        const flashEl = document.getElementById('movie-flash');

        const MOVIE_CHAPTERS = [
          {
            scene: 1,
            src: 'assets/scene-01.png',
            subtitle: 'Trời Phan Rí chiều hôm ấy lộng gió. Nàng đứng ngóng, hai lọn tóc "rau tôm" bay lất phất... Anh trễ hẹn 3 phút 24 giây!',
            sound: 'tick',
            pan: { sx: 0, sy: 0, ex: -30, ey: -15, scale: 1.15 }
          },
          {
            scene: 2,
            src: 'assets/scene-02.png',
            subtitle: '"Em ăn gì cũng được!" — Đại chiến quán lẩu bò & đĩa ốc cay xé lưỡi, nàng ăn cay đỏ cả mũi còn anh thì cười trêu!',
            sound: 'bubble',
            pan: { sx: -20, sy: -10, ex: 10, ey: 0, scale: 1.18 }
          },
          {
            scene: 3,
            src: 'assets/scene-03.png',
            subtitle: 'Cú lừa "xe hụt xăng" ngoạn mục: Anh bất ngờ rút ra bó hoa hồng phấn khổng lồ tặng công chúa của anh 🌸',
            sound: 'paper',
            pan: { sx: 0, sy: -10, ex: 0, ey: -30, scale: 1.12 }
          },
          {
            scene: 4,
            src: 'assets/scene-04.png',
            subtitle: 'Quậy nát tiệm Photobooth Hàn Quốc: Đeo kính khổng lồ, chu môi, véo má, anh lén hôn trộm làm nàng ngơ ngác!',
            sound: 'camera',
            pan: { sx: -10, sy: 0, ex: 20, ey: -10, scale: 1.2 }
          },
          {
            scene: 5,
            src: 'assets/scene-05.png',
            subtitle: 'Thổi 19 ngọn nến sinh nhật lung linh... vừa mở mắt, anh đã quẹt một vệt kem trắng ngọt lịm lên chóp mũi em 🎂',
            sound: 'sparkle',
            pan: { sx: 15, sy: -15, ex: -15, ey: 0, scale: 1.15 }
          },
          {
            scene: 6,
            src: 'assets/scene-06.png',
            subtitle: 'Đêm định mệnh bờ kè biển Phan Rí (05/10/2024): Nắm chặt tay em, trao chiếc ví mã QR 1314 và nụ hôn nồng nàn trọn đời! 💍💕',
            sound: 'kiss',
            pan: { sx: 0, sy: 0, ex: -10, ey: -20, scale: 1.22 }
          }
        ];

        let images = [];
        let isLoaded = false;
        let isPlaying = false;
        let currentChapter = 0;
        let chapterProgress = 0;
        let animId = null;
        let lastTime = 0;
        const CHAPTER_DURATION = 5500;

        function loadImages() {
          if (isLoaded) return;
          let loadedCount = 0;
          MOVIE_CHAPTERS.forEach((ch, idx) => {
            const img = new Image();
            img.src = ch.src;
            img.onload = () => {
              loadedCount++;
              if (loadedCount === MOVIE_CHAPTERS.length) {
                isLoaded = true;
                drawCurrentFrame();
              }
            };
            images[idx] = img;
          });
        }

        function triggerFlash() {
          if (!flashEl) return;
          flashEl.classList.add('flashing');
          setTimeout(() => flashEl.classList.remove('flashing'), 180);
        }

        function drawCurrentFrame() {
          if (!isLoaded || !images[currentChapter]) return;
          const ch = MOVIE_CHAPTERS[currentChapter];
          const img = images[currentChapter];

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          const p = chapterProgress;
          const curScale = 1.0 + (ch.pan.scale - 1.0) * p;
          const curX = ch.pan.sx + (ch.pan.ex - ch.pan.sx) * p;
          const curY = ch.pan.sy + (ch.pan.ey - ch.pan.sy) * p;

          ctx.save();
          ctx.translate(canvas.width / 2 + curX, canvas.height / 2 + curY);
          ctx.scale(curScale, curScale);

          const imgRatio = img.width / img.height;
          const canvasRatio = canvas.width / canvas.height;
          let drawW = canvas.width;
          let drawH = canvas.height;

          if (imgRatio > canvasRatio) {
            drawH = canvas.height;
            drawW = drawH * imgRatio;
          } else {
            drawW = canvas.width;
            drawH = drawW / imgRatio;
          }

          ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.restore();

          const grad = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, canvas.height * 0.35,
            canvas.width / 2, canvas.height / 2, canvas.width * 0.7
          );
          grad.addColorStop(0, 'rgba(255, 182, 193, 0.05)');
          grad.addColorStop(1, 'rgba(15, 5, 25, 0.65)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
          for (let i = 0; i < 12; i++) {
            const seed = (i * 97 + p * 200) % canvas.width;
            const seedY = (i * 53 + p * 150) % canvas.height;
            ctx.beginPath();
            ctx.arc(seed, seedY, (i % 3) + 1, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        function playMovie() {
          isPlaying = true;
          if (playBtn) playBtn.textContent = '⏸';
          lastTime = performance.now();
          if (typeof playSynthSound === 'function') {
            playSynthSound(MOVIE_CHAPTERS[currentChapter].sound);
          }
          if (currentChapter === 3) triggerFlash();
          runLoop();
        }

        function pauseMovie() {
          isPlaying = false;
          if (playBtn) playBtn.textContent = '▶';
          if (animId) cancelAnimationFrame(animId);
        }

        function setChapter(idx) {
          if (idx < 0) idx = 0;
          if (idx >= MOVIE_CHAPTERS.length) idx = 0;
          currentChapter = idx;
          chapterProgress = 0;

          if (subtitleEl) {
            subtitleEl.textContent = MOVIE_CHAPTERS[currentChapter].subtitle;
          }
          if (timeDisplay) {
            timeDisplay.textContent = `Cảnh ${currentChapter + 1} / ${MOVIE_CHAPTERS.length}`;
          }
          if (currentChapter === 3) triggerFlash();
          if (typeof playSynthSound === 'function') {
            playSynthSound(MOVIE_CHAPTERS[currentChapter].sound);
          }
          updateTimeline();
          drawCurrentFrame();
        }

        function updateTimeline() {
          const totalProgress = (currentChapter + chapterProgress) / MOVIE_CHAPTERS.length;
          if (timelineFill) {
            timelineFill.style.width = `${Math.min(100, Math.max(0, totalProgress * 100))}%`;
          }
        }

        function runLoop(now = performance.now()) {
          if (!isPlaying) return;
          const dt = now - lastTime;
          lastTime = now;

          chapterProgress += dt / CHAPTER_DURATION;
          if (chapterProgress >= 1) {
            chapterProgress = 0;
            if (currentChapter < MOVIE_CHAPTERS.length - 1) {
              setChapter(currentChapter + 1);
            } else {
              pauseMovie();
              setChapter(0);
              if (typeof confetti === 'function') {
                confetti({ particleCount: 60, spread: 80, origin: { y: 0.6 } });
              }
              return;
            }
          }

          updateTimeline();
          drawCurrentFrame();
          animId = requestAnimationFrame(runLoop);
        }

        if (openMovieBtn) {
          openMovieBtn.addEventListener('click', () => {
            playSynthSound('magic');
            loadImages();
            movieModal.classList.add('active');
            setChapter(0);
            playMovie();
          });
        }

        if (closeMovieBtn) {
          closeMovieBtn.addEventListener('click', () => {
            pauseMovie();
            movieModal.classList.remove('active');
          });
        }

        if (playBtn) {
          playBtn.addEventListener('click', () => {
            if (isPlaying) pauseMovie();
            else playMovie();
          });
        }

        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            setChapter(currentChapter - 1);
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            setChapter(currentChapter + 1);
          });
        }

        if (timelineBar) {
          timelineBar.addEventListener('click', (e) => {
            const rect = timelineBar.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            const targetPos = ratio * MOVIE_CHAPTERS.length;
            const targetCh = Math.floor(targetPos);
            currentChapter = Math.min(MOVIE_CHAPTERS.length - 1, Math.max(0, targetCh));
            chapterProgress = targetPos - currentChapter;
            setChapter(currentChapter);
          });
        }

        if (downloadBtn) {
          downloadBtn.addEventListener('click', () => {
            playSynthSound('click');
            if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
              alert('Trình duyệt của bạn chưa hỗ trợ xuất video trực tiếp từ Canvas.');
              return;
            }

            downloadBtn.textContent = '⏳ Đang dựng video...';
            downloadBtn.style.pointerEvents = 'none';

            const stream = canvas.captureStream(30);
            const recordedChunks = [];
            let recorder;
            try {
              recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
            } catch (err) {
              recorder = new MediaRecorder(stream);
            }

            recorder.ondataavailable = (e) => {
              if (e.data.size > 0) recordedChunks.push(e.data);
            };

            recorder.onstop = () => {
              const blob = new Blob(recordedChunks, { type: 'video/webm' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'CauChuyenTinhYeu_Sirius_NonHong.webm';
              document.body.appendChild(a);
              a.click();
              setTimeout(() => {
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                downloadBtn.textContent = '💾 Tải Video';
                downloadBtn.style.pointerEvents = 'auto';
                if (typeof playSynthSound === 'function') playSynthSound('success');
              }, 600);
            };

            recorder.start();
            setChapter(0);
            playMovie();

            setTimeout(() => {
              if (recorder.state === 'recording') {
                recorder.stop();
                pauseMovie();
              }
            }, 9200);
          });
        }
      })();

      // 🎵 Free Online Music API Streamer (Apple Music / iTunes API)
      (function initOnlineMusicStreamer() {
        const musicPill = document.getElementById('music-search-pill');
        const openMusicBtn = document.getElementById('open-music-api-btn');
        const musicModal = document.getElementById('music-modal');
        const musicClose = document.getElementById('music-modal-close');
        const searchInput = document.getElementById('music-search-input');
        const searchBtn = document.getElementById('music-search-btn');
        const loadingState = document.getElementById('music-loading-state');
        const musicList = document.getElementById('music-list');
        const tagBtns = document.querySelectorAll('.music-tag-btn');

        if (!musicModal) return;

        let hasLoadedInitial = false;

        function openModal() {
          playSynthSound('click');
          musicModal.classList.add('active');
          if (!hasLoadedInitial) {
            hasLoadedInitial = true;
            searchMusic(searchInput.value || 'Noi Nay Co Anh');
          }
        }

        if (musicPill) musicPill.addEventListener('click', openModal);
        if (openMusicBtn) openMusicBtn.addEventListener('click', openModal);
        if (musicClose) {
          musicClose.addEventListener('click', () => {
            playSynthSound('click');
            musicModal.classList.remove('active');
          });
        }

        async function searchMusic(query) {
          if (!query.trim()) return;
          if (loadingState) loadingState.style.display = 'block';
          if (musicList) musicList.innerHTML = '';

          try {
            // First attempt: internal server proxy
            let res = await fetch(`/api/music/search?q=${encodeURIComponent(query)}&limit=15`);
            let data = null;
            if (res.ok) {
              data = await res.json();
            }

            // Fallback: direct call to Apple iTunes Search API
            if (!data || !data.results || !data.results.length) {
              const directRes = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=15`);
              const directData = await directRes.json();
              data = {
                results: (directData.results || []).map(item => ({
                  id: item.trackId,
                  title: item.trackName,
                  artist: item.artistName,
                  album: item.collectionName,
                  artwork: item.artworkUrl100 ? item.artworkUrl100.replace('100x100bb', '300x300bb') : '',
                  previewUrl: item.previewUrl
                }))
              };
            }

            if (loadingState) loadingState.style.display = 'none';

            if (!data.results || !data.results.length) {
              musicList.innerHTML = '<div style="text-align:center; padding: 20px; color: #888;">Không tìm thấy bài hát nào. Hãy thử từ khóa khác nha! 🌸</div>';
              return;
            }

            renderMusicResults(data.results);
          } catch (err) {
            console.warn('Music API search error:', err);
            if (loadingState) loadingState.style.display = 'none';
            musicList.innerHTML = '<div style="text-align:center; padding: 20px; color: #c0392b;">Không thể tải bài hát lúc này. Hãy kiểm tra kết nối mạng nhé! 🎶</div>';
          }
        }

        function renderMusicResults(tracks) {
          if (!musicList) return;
          musicList.innerHTML = '';

          tracks.forEach(track => {
            if (!track.previewUrl) return;

            const item = document.createElement('div');
            item.className = 'music-item-card';

            const art = document.createElement('img');
            art.className = 'music-item-art';
            art.src = track.artwork || 'assets/icon.svg';
            art.alt = track.title;
            art.onerror = () => { art.src = 'assets/icon.svg'; };

            const info = document.createElement('div');
            info.className = 'music-item-info';
            info.innerHTML = `
              <div class="music-item-title">${track.title}</div>
              <div class="music-item-artist">${track.artist}</div>
            `;

            const playBtn = document.createElement('button');
            playBtn.className = 'music-play-pill-btn';
            playBtn.innerHTML = '▶ Phát';

            item.appendChild(art);
            item.appendChild(info);
            item.appendChild(playBtn);

            item.addEventListener('click', () => {
              playSynthSound('magic');
              document.querySelectorAll('.music-item-card').forEach(c => c.classList.remove('playing'));
              item.classList.add('playing');
              playOnlineTrack(track);
            });

            musicList.appendChild(item);
          });
        }

        function playOnlineTrack(track) {
          if (!dom.bgMusic) return;

          dom.bgMusic.src = track.previewUrl;
          dom.bgMusic.load();
          dom.bgMusic.play().then(() => {
            if (dom.spotifyPlayer) dom.spotifyPlayer.classList.add('playing');
            if (dom.playerPlayBtn) dom.playerPlayBtn.textContent = '❚❚';

            const titleEl = document.querySelector('.player-info .track-title');
            const artistEl = document.querySelector('.player-info .track-artist');
            if (titleEl) titleEl.textContent = track.title;
            if (artistEl) artistEl.textContent = `${track.artist} (Online)`;

            const disc = document.getElementById('music-btn');
            if (disc && track.artwork) {
              disc.style.backgroundImage = `url('${track.artwork}')`;
              disc.style.backgroundSize = 'cover';
              disc.style.backgroundPosition = 'center';
              disc.textContent = '';
            }

            if (typeof showFloatingToast === 'function') {
              showFloatingToast(`🎵 Đang phát: ${track.title} - ${track.artist}`);
            }

            sendTelemetryEvent('online_music_played', { song: track.title, artist: track.artist });
          }).catch(err => {
            console.warn('Playback error:', err);
          });
        }

        if (searchBtn && searchInput) {
          searchBtn.addEventListener('click', () => {
            playSynthSound('click');
            searchMusic(searchInput.value);
          });

          searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              playSynthSound('click');
              searchMusic(searchInput.value);
            }
          });
        }

        tagBtns.forEach(tag => {
          tag.addEventListener('click', () => {
            playSynthSound('click');
            const q = tag.dataset.query || tag.textContent.trim();
            if (searchInput) searchInput.value = q;
            searchMusic(q);
          });
        });
      })();
    } catch (e) {
      console.error("Initialization error:", e);
      if (typeof showDebugError === 'function') {
        showDebugError(e.message, 'script.js', 2522);
      }
    }

    // Hide loading screen after 2.3s (2300ms - her birthday date) -> then start cinematic intro
    setTimeout(() => {
      if (dom.loadingScreen) {
        dom.loadingScreen.classList.add('hidden');
        dom.loadingScreen.style.display = 'none';
      }
      // Start cinematic intro after loading
      try {
        const cinema = new CinematicIntro();
        cinema.start();
      } catch (e) {
        console.error("Cinematic intro error:", e);
        // Fallback: If cinematic intro fails, skip directly to story
        const cinematicIntro = document.getElementById('cinematic-intro');
        if (cinematicIntro) {
          cinematicIntro.classList.add('hidden');
        }
        const storySection = document.getElementById('story-section');
        if (storySection) {
          storySection.classList.remove('hidden-initially');
          storySection.classList.add('reveal');
        }
        if (typeof startStory === 'function') {
          startStory();
        }
      }
    }, 2300);

    // Bypass browser autoplay policy on first user interaction
    const startMusicOnInteraction = () => {
      if (dom.bgMusic && dom.bgMusic.paused) {
        playMusic();
      }
      document.removeEventListener('click', startMusicOnInteraction);
    };
    document.addEventListener('click', startMusicOnInteraction);

    // Prevent common inspect shortcuts
    document.addEventListener('keydown', (e) => {
      if (
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
      }
    });
  }

  function initStepByStepLogin() {
    const loginNextBtn = document.getElementById('login-next-btn');
    const loginBackBtn = document.getElementById('login-back-btn');
    const calendarsWrapper = document.querySelector('.calendars-wrapper');
    const pinSection = document.getElementById('login-pin-section');
    const submitBtn = dom.submitBtn;

    // Tabs elements
    const tabBtnAnh = document.getElementById('tab-btn-anh');
    const tabBtnEm = document.getElementById('tab-btn-em');
    const formGroupAnh = document.getElementById('form-group-anh');
    const formGroupEm = document.getElementById('form-group-em');
    const dobTabs = document.querySelector('.dob-tabs');

    if (tabBtnAnh && tabBtnEm && formGroupAnh && formGroupEm) {
      const switchTab = (tab) => {
        if (tab === 'anh') {
          tabBtnAnh.classList.add('active');
          tabBtnEm.classList.remove('active');
          formGroupAnh.classList.remove('hidden');
          formGroupEm.classList.add('hidden');
        } else {
          tabBtnAnh.classList.remove('active');
          tabBtnEm.classList.add('active');
          formGroupAnh.classList.add('hidden');
          formGroupEm.classList.remove('hidden');
        }
      };

      tabBtnAnh.addEventListener('click', () => {
        if (typeof playSynthSound === 'function') playSynthSound('click');
        switchTab('anh');
      });

      tabBtnEm.addEventListener('click', () => {
        // Only allow switching to Em tab if Anh's date is correct
        const dobAnhValid = state.selectedDobAnh &&
          state.selectedDobAnh.day === CONFIG.CORRECT_DOB_ANH.day &&
          state.selectedDobAnh.month === CONFIG.CORRECT_DOB_ANH.month &&
          state.selectedDobAnh.year === CONFIG.CORRECT_DOB_ANH.year;

        if (dobAnhValid) {
          if (typeof playSynthSound === 'function') playSynthSound('click');
          switchTab('em');
        } else {
          if (typeof playSynthSound === 'function') playSynthSound('fail');
          showError('Em hãy điền đúng ngày sinh của anh trước nhé 💕');
          highlightCalendar(document.getElementById('cal-anh'));
        }
      });
    }

    if (loginNextBtn) {
      loginNextBtn.addEventListener('click', () => {
        if (checkDOBStep()) {
          if (typeof playSynthSound === 'function') playSynthSound('success');
          
          if (calendarsWrapper) calendarsWrapper.classList.add('hidden');
          if (dobTabs) dobTabs.classList.add('hidden');
          loginNextBtn.classList.add('hidden');
          if (pinSection) pinSection.classList.remove('hidden');
          if (submitBtn) submitBtn.classList.remove('hidden');
          
          if (dom.errorMsg) dom.errorMsg.classList.remove('show');
        } else {
          if (typeof playSynthSound === 'function') playSynthSound('fail');
        }
      });
    }

    if (loginBackBtn) {
      loginBackBtn.addEventListener('click', () => {
        if (typeof playSynthSound === 'function') playSynthSound('click');
        
        if (calendarsWrapper) calendarsWrapper.classList.remove('hidden');
        if (dobTabs) dobTabs.classList.remove('hidden');
        if (loginNextBtn) loginNextBtn.classList.remove('hidden');
        if (pinSection) pinSection.classList.add('hidden');
        if (submitBtn) submitBtn.classList.add('hidden');
        
        if (dom.errorMsg) dom.errorMsg.classList.remove('show');
      });
    }
  }

  function checkDOBStep() {
    const dobAnhValid = state.selectedDobAnh &&
      state.selectedDobAnh.day === CONFIG.CORRECT_DOB_ANH.day &&
      state.selectedDobAnh.month === CONFIG.CORRECT_DOB_ANH.month &&
      state.selectedDobAnh.year === CONFIG.CORRECT_DOB_ANH.year;

    const dobEmValid = state.selectedDobEm &&
      state.selectedDobEm.day === CONFIG.CORRECT_DOB_EM.day &&
      state.selectedDobEm.month === CONFIG.CORRECT_DOB_EM.month &&
      state.selectedDobEm.year === CONFIG.CORRECT_DOB_EM.year;

    if (!state.selectedDobAnh) {
      showError('Em ơi chọn ngày sinh của anh nha 💕');
      highlightCalendar(dom.calAnh);
      return false;
    }
    if (!dobAnhValid) {
      showError('Ngày sinh của anh chưa đúng rồi 🥺');
      highlightCalendar(dom.calAnh);
      return false;
    }
    if (!state.selectedDobEm) {
      showError('Giờ chọn ngày sinh của em nha 💕');
      highlightCalendar(dom.calEm);
      return false;
    }
    if (!dobEmValid) {
      showError('Ngày sinh của em chưa đúng nè 🥺');
      highlightCalendar(dom.calEm);
      return false;
    }
    return true;
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* ═══════════════════════════════════════════════════════════════
   SCRATCH CARD MINI-GAME
   ═══════════════════════════════════════════════════════════════ */
function initScratchCard() {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const wrapper = document.getElementById('scratch-card-wrapper');
  const messageEl = document.getElementById('scratch-card-message');
  const newBtn = document.getElementById('scratch-new-btn');

  let isDrawing = false;
  let isRevealed = false;

  const messages = [
    '🎂 Chúc Mừng Sinh Nhật: Tiệc lãng mạn & Quà to từ Sirius! 🎁',
    '🎉 Jackpot Sinh Nhật: Cùng anh thổi nến & 1000 nụ hôn! 💋',
    '🍓 Quà Đặc Biệt: Bánh kem dâu ngọt ngào & Một đời bên anh! 💕',
    'Anh yêu em mãi mãi — Chúc em tuổi 19 thật rạng rỡ! 🎂',
    'Jackpot: Trái tim anh là quà sinh nhật vô giá của em 💖',
    'Trúng rồi: Được anh nấu ăn sinh nhật 1 tuần 🍳',
    'Giải đặc biệt: Chuyến du lịch sinh nhật biển Phan Rí 🏖️',
    'Em là công chúa nhỏ tuổi 19 của anh 👑',
    'Trúng lớn: Trà sữa sinh nhật anh bao 1 tháng 🧋',
    'Giải độc đắc: Chở em đi vi vu Sirius đen đón tuổi mới 🛵'
  ];

  function setupCanvas() {
    canvas.width = wrapper.offsetWidth;
    canvas.height = wrapper.offsetHeight;
    
    // Fill with silver scratch-off color
    ctx.fillStyle = '#c0c0c0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add text over scratch-off
    ctx.fillStyle = '#666';
    ctx.font = '20px Quicksand';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Cào thẻ', canvas.width / 2, canvas.height / 2);
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 20;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    
    isRevealed = false;
    wrapper.classList.remove('sparkle');
    messageEl.textContent = messages[Math.floor(Math.random() * messages.length)];
  }

  function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function scratch(e) {
    if (!isDrawing || isRevealed) return;
    
    e.preventDefault(); // Prevent scrolling on touch
    
    const pos = getMousePos(e);
    
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    
    checkScratched();
  }

  function checkScratched() {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;
    
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) {
        transparentPixels++;
      }
    }
    
    const scratchPercent = (transparentPixels / (pixels.length / 4)) * 100;
    
    if (scratchPercent > 60) {
      revealAll();
    }
  }

  function revealAll() {
    if (isRevealed) return;
    isRevealed = true;
    
    // Animate clearing the canvas
    canvas.style.transition = 'opacity 0.5s ease';
    canvas.style.opacity = '0';
    
    setTimeout(() => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.opacity = '1';
      wrapper.classList.add('sparkle');
      
      // Optionally remove canvas pointer events when revealed
      canvas.style.pointerEvents = 'none';
    }, 500);
  }

  // Events
  canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    const pos = getMousePos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  });
  canvas.addEventListener('mousemove', scratch);
  canvas.addEventListener('mouseup', () => { isDrawing = false; });
  canvas.addEventListener('mouseleave', () => { isDrawing = false; });

  // Touch Events for Mobile
  canvas.addEventListener('touchstart', (e) => {
    if(e.cancelable) e.preventDefault();
    isDrawing = true;
    const pos = getMousePos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }, { passive: false });
  canvas.addEventListener('touchmove', scratch, { passive: false });
  canvas.addEventListener('touchend', () => { isDrawing = false; });
  canvas.addEventListener('touchcancel', () => { isDrawing = false; });

  newBtn.addEventListener('click', () => {
    canvas.style.pointerEvents = 'auto'; // Restore pointer events
    setupCanvas();
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    if (!isRevealed) {
      setupCanvas();
    }
  });

  // Init first card
  setupCanvas();
}

/* ═════════════════════════════════════════════════════════════════
   ⚡ SMART CANVAS LIFECYCLE & PERFORMANCE OPTIMIZER (MCP P0)
   ═════════════════════════════════════════════════════════════════ */
(function setupCanvasPerformanceOptimizer() {
  if (!('IntersectionObserver' in window)) return;

  const canvasObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const canvas = entry.target;
      if (!entry.isIntersecting) {
        canvas.dataset.paused = "true";
      } else {
        delete canvas.dataset.paused;
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('canvas').forEach(canvas => {
    canvasObserver.observe(canvas);
  });
})();

/* ═════════════════════════════════════════════════════════════════
   🔮 3D PARALLAX TILT & GYROSCOPE ENGINE (LUXURY 2026 WEB UX)
   ═════════════════════════════════════════════════════════════════ */
function initTiltAndGyroscope() {
  const tiltCards = document.querySelectorAll('.tilt-card');
  if (!tiltCards.length) return;

  tiltCards.forEach(card => {
    // Add specular glare overlay if missing
    if (!card.querySelector('.tilt-glare')) {
      const glare = document.createElement('div');
      glare.className = 'tilt-glare';
      card.appendChild(glare);
    }

    let isHovered = false;

    card.addEventListener('mouseenter', () => {
      isHovered = true;
      card.style.transition = 'transform 0.1s ease-out';
      const glare = card.querySelector('.tilt-glare');
      if (glare) glare.style.setProperty('--tilt-opacity', '1');
    });

    card.addEventListener('mousemove', (e) => {
      if (!isHovered) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xPct = (x / rect.width) * 100;
      const yPct = (y / rect.height) * 100;
      
      const rotateY = ((x / rect.width) - 0.5) * 14; // max 7 deg
      const rotateX = -((y / rect.height) - 0.5) * 14; // max 7 deg

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      
      const glare = card.querySelector('.tilt-glare');
      if (glare) {
        glare.style.setProperty('--tilt-x', `${xPct.toFixed(1)}%`);
        glare.style.setProperty('--tilt-y', `${yPct.toFixed(1)}%`);
      }
    });

    card.addEventListener('mouseleave', () => {
      isHovered = false;
      card.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      const glare = card.querySelector('.tilt-glare');
      if (glare) glare.style.setProperty('--tilt-opacity', '0');
    });
  });

  // Mobile Gyroscope support
  if (window.DeviceOrientationEvent && window.innerWidth <= 768) {
    let lastTilt = 0;
    window.addEventListener('deviceorientation', (e) => {
      const now = Date.now();
      if (now - lastTilt < 40) return; // limit to 25fps for battery efficiency
      lastTilt = now;

      const gamma = e.gamma; // Left-to-Right (-90 to 90)
      const beta = e.beta;   // Front-to-Back (-180 to 180)
      if (gamma === null || beta === null) return;

      const rotY = Math.min(Math.max(gamma / 3, -10), 10);
      const rotX = Math.min(Math.max((beta - 45) / 4, -10), 10);

      // Only tilt cards currently visible in viewport
      tiltCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
        }
      });
    }, { passive: true });
  }
}

/* ═════════════════════════════════════════════════════════════════
   🎨 MULTI-THEME ENGINE (4 AESTHETIC PALETTES)
   ═════════════════════════════════════════════════════════════════ */
function initThemeSwitcher() {
  const themeBtn = document.getElementById('theme-switcher-btn');
  const themeModal = document.getElementById('theme-modal');
  const themeClose = document.getElementById('theme-modal-close');
  const themeCardBtns = document.querySelectorAll('.theme-card-btn');

  // Load saved theme
  const savedTheme = localStorage.getItem('confession_theme') || 'pastel';
  if (savedTheme !== 'pastel') {
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeCardBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.setTheme === savedTheme);
    });
  }

  if (themeBtn && themeModal) {
    themeBtn.addEventListener('click', () => {
      themeModal.classList.add('active');
      if (typeof playSynthSound === 'function') playSynthSound('click');
    });

    if (themeClose) {
      themeClose.addEventListener('click', () => {
        themeModal.classList.remove('active');
      });
    }

    themeModal.addEventListener('click', (e) => {
      if (e.target === themeModal) themeModal.classList.remove('active');
    });

    themeCardBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.setTheme;
        themeCardBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (theme === 'pastel') {
          document.documentElement.removeAttribute('data-theme');
        } else {
          document.documentElement.setAttribute('data-theme', theme);
        }
        localStorage.setItem('confession_theme', theme);

        if (typeof playSynthSound === 'function') playSynthSound('magic');
        setTimeout(() => themeModal.classList.remove('active'), 250);
      });
    });
  }
}

/* ═════════════════════════════════════════════════════════════════
   🔔 INTERACTIVE SFX SOUNDBOARD (WEB AUDIO SYNTHESIS)
   ═════════════════════════════════════════════════════════════════ */
function initSFXSoundboard() {
  const sfxBtn = document.getElementById('sfx-soundboard-btn');
  const sfxModal = document.getElementById('sfx-modal');
  const sfxClose = document.getElementById('sfx-modal-close');
  const sfxBtns = document.querySelectorAll('.sfx-btn');

  if (sfxBtn && sfxModal) {
    sfxBtn.addEventListener('click', () => {
      sfxModal.classList.add('active');
      if (typeof playSynthSound === 'function') playSynthSound('click');
    });

    if (sfxClose) {
      sfxClose.addEventListener('click', () => {
        sfxModal.classList.remove('active');
      });
    }

    sfxModal.addEventListener('click', (e) => {
      if (e.target === sfxModal) sfxModal.classList.remove('active');
    });

    function getAudioCtx() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!window._sfxAudioCtx) window._sfxAudioCtx = new AC();
      if (window._sfxAudioCtx.state === 'suspended') window._sfxAudioCtx.resume();
      return window._sfxAudioCtx;
    }

    sfxBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const sfx = btn.dataset.sfx;
        const ctx = getAudioCtx();

        if (sfx === 'kiss') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(450, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.05);
          osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.12);
          gain.gain.setValueAtTime(0.2, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(); osc.stop(ctx.currentTime + 0.13);
          spawnFloatingEmoji('💋');
        } else if (sfx === 'heartbeat') {
          [0, 0.18].forEach(delay => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(75, ctx.currentTime + delay);
            osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + delay + 0.12);
            gain.gain.setValueAtTime(0.3, ctx.currentTime + delay);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.12);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(ctx.currentTime + delay); osc.stop(ctx.currentTime + delay + 0.13);
          });
          spawnFloatingEmoji('💓');
        } else if (sfx === 'sparkle') {
          [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = f;
            gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.07 + 0.3);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(ctx.currentTime + i * 0.07); osc.stop(ctx.currentTime + i * 0.07 + 0.35);
          });
          spawnFloatingEmoji('✨');
        } else if (sfx === 'bubble') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(250, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.1);
          gain.gain.setValueAtTime(0.18, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(); osc.stop(ctx.currentTime + 0.11);
          spawnFloatingEmoji('🫧');
        } else if (sfx === 'camera') {
          const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.04), ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.2));
          const noise = ctx.createBufferSource();
          noise.buffer = buf;
          const gain = ctx.createGain();
          gain.gain.value = 0.25;
          noise.connect(gain); gain.connect(ctx.destination);
          noise.start();
          spawnFloatingEmoji('📸');
        } else if (sfx === 'windchime') {
          [880, 1174.66, 1318.51, 1760].forEach((f, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = f;
            gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.05 + 1.2);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(ctx.currentTime + i * 0.05); osc.stop(ctx.currentTime + i * 0.05 + 1.3);
          });
          spawnFloatingEmoji('🎐');
        }
      });
    });
  }

  function spawnFloatingEmoji(emoji) {
    const el = document.createElement('div');
    el.textContent = emoji;
    el.style.cssText = `
      position: fixed;
      left: ${20 + Math.random() * 60}vw;
      top: 60vh;
      font-size: 2.2rem;
      pointer-events: none;
      z-index: 100005;
      transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
      transform: translateY(0) scale(0.6);
      opacity: 1;
    `;
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.transform = `translateY(-140px) scale(1.4) rotate(${Math.random() * 40 - 20}deg)`;
      el.style.opacity = '0';
    }, 20);
    setTimeout(() => el.remove(), 1300);
  }
}

/* ═════════════════════════════════════════════════════════════════
   🎵 LOVE KALIMBA / MUSIC BOX (PLAYABLE SYNTHESIZER)
   ═════════════════════════════════════════════════════════════════ */
function initKalimba() {
  const keys = document.querySelectorAll('.kalimba-key');
  const autoBtn = document.getElementById('kalimba-auto-btn');
  if (!keys.length) return;

  function getAudioCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!window._kalimbaCtx) window._kalimbaCtx = new AC();
    if (window._kalimbaCtx.state === 'suspended') window._kalimbaCtx.resume();
    return window._kalimbaCtx;
  }

  function playNote(freq, el = null) {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.value = freq;

    osc2.type = 'triangle';
    osc2.frequency.value = freq * 2.01;

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.5);
    osc2.stop(now + 1.5);

    if (el) {
      el.classList.add('active');
      setTimeout(() => el.classList.remove('active'), 200);
    }
  }

  keys.forEach(key => {
    const freq = parseFloat(key.dataset.freq);
    key.addEventListener('mousedown', () => playNote(freq, key));
    key.addEventListener('touchstart', (e) => {
      e.preventDefault();
      playNote(freq, key);
    }, { passive: false });
  });

  if (autoBtn) {
    let isPlayingAuto = false;
    autoBtn.addEventListener('click', () => {
      if (isPlayingAuto) return;
      isPlayingAuto = true;
      autoBtn.textContent = '🎶 Đang đàn Happy Birthday...';

      const birthdayMelody = [
        [261.63, 320], [261.63, 320], [293.66, 620], [261.63, 620], [349.23, 620], [329.63, 1050],
        [261.63, 320], [261.63, 320], [293.66, 620], [261.63, 620], [392.00, 620], [349.23, 1050],
        [261.63, 320], [261.63, 320], [523.25, 620], [440.00, 620], [349.23, 620], [329.63, 620], [293.66, 820]
      ];

      let t = 0;
      birthdayMelody.forEach(([f, dur], idx) => {
        setTimeout(() => {
          const matchKey = Array.from(keys).find(k => Math.abs(parseFloat(k.dataset.freq) - f) < 15) || keys[3];
          playNote(f, matchKey);
          if (idx === birthdayMelody.length - 1) {
            setTimeout(() => {
              autoBtn.textContent = '🎂 Tự Đàn Bài Happy Birthday';
              isPlayingAuto = false;
            }, 1000);
          }
        }, t);
        t += dur;
      });
    });
  }
}

/* ═════════════════════════════════════════════════════════════════
   🏮 FLOATING WISH LANTERN (3D THẢ ĐÈN TRỜI ƯỚC NGUYỆN)
   ═════════════════════════════════════════════════════════════════ */
function initFloatingLanterns() {
  const btn = document.getElementById('lantern-fly-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    sendTelemetryEvent('launch_lantern');
    if (typeof playSynthSound === 'function') playSynthSound('magic');

    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const lantern = document.createElement('div');
        lantern.className = 'lantern-particle';
        lantern.style.left = `${15 + Math.random() * 70}vw`;
        lantern.style.animationDelay = `${i * 0.4}s`;
        lantern.innerHTML = `<span>🏮<br><small>19 Tuổi 💖</small></span>`;
        document.body.appendChild(lantern);
        setTimeout(() => lantern.remove(), 11000);
      }, i * 500);
    }

    const notice = document.createElement('div');
    notice.style.cssText = `
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.95), rgba(217, 119, 6, 0.95));
      color: white;
      padding: 10px 20px;
      border-radius: 20px;
      font-size: 0.88rem;
      font-weight: 700;
      z-index: 100000;
      box-shadow: 0 4px 18px rgba(245, 158, 11, 0.4);
      pointer-events: none;
      font-family: var(--font-body, 'Quicksand', sans-serif);
    `;
    notice.textContent = '🏮 Đèn lồng mang điều ước sinh nhật của em đang bay lên trời cao! 💖';
    document.body.appendChild(notice);
    setTimeout(() => {
      notice.style.transition = 'opacity 0.6s ease';
      notice.style.opacity = '0';
      setTimeout(() => notice.remove(), 600);
    }, 4000);
  });
}


