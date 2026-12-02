/* ═══════════════════════════════════════════════════════════════
   UNIFIED SPACES JS — 100% Auto-Flow & Zero-Typing Touch-First UX
   Self-contained IIFE to prevent global scope conflicts with script.js
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function initUnifiedSpaces() {
    initAutoFlowEngine();
    initWalletComic();
    initDailyLoveNote();
    initStardustTrail();
    initHeartTankAndJourney();
    initTimeline();
    initCollageAndTreasures();
    initOneTapChips();
    initLettersAndLyrics();
    initNganShortcuts();
    initAutoTour();
    initMemoryMapLazy();
    initLetterVoiceOver();
    initLongPressHug();
    initSmartTimeAtmosphere();
    initGiftShower();
    initSiriusCruise();
    initLoveSpinWheel();
    initEnhancedVideoTheater();
    initKeepsakeExport();
    initCoupleRadio();
    initLoveTarot();
    initQuickDobHelper();
    initAutoSlideshow();
    initSocialTrendModules();
    initAiGuideAssistant();
    initWrappedCard();
    initUniverseFiltersAndTilt();
    initLoveBadgesAndTapBloom();
    initAutoEventsAndNightLamp();
    initAmbientSoundMixer();
    initNightReaderAndImageGuard();
    initMoodCheckinHistory();
    initLoveUnitsAndShareQr();
    initThemedLoveNotes();
    initShootingStarShower();
    initSeasonMemorySpotlight();
    initInteractiveHeartbeat();
    initQuickBgmToggle();
    initVisitCounterAndBackTop();
    initCollageLightbox();
    initAmbientFallingFx();
    initWeekendAndRandomSweet();
    initStoryBookChapters();
    initTwentyEverydayStories();
    initTenReasonsCards();
    initFutureTripsStory();
    initWeekdayMessages();
    initLoreDictionary();
    initBehindTheScenesStory();
    initVirgoPromises();
    initFoodieMemories();
    initProfileWhispers();
    initSongsMemoryStories();
    initSeasonWishes();
  }

  // ── 0. 100% Auto-Flow Engine (Intro, Story Tap-Zones & Auto-Advance) ──
  function initAutoFlowEngine() {
    // Auto-advance Cinematic Intro after 14.5s if still visible
    const introEl = document.getElementById('cinematic-intro');
    const cinemaSkip = document.getElementById('cinema-skip');
    if (introEl && cinemaSkip) {
      setTimeout(() => {
        if (introEl.style.display !== 'none' && !introEl.classList.contains('hidden')) {
          cinemaSkip.click();
        }
      }, 14500);

      // Tap anywhere on intro background to advance immediately
      introEl.addEventListener('click', (e) => {
        if (e.target.closest('button, video, .cinema-video-float, .video-modal-overlay')) return;
        cinemaSkip.click();
      });
    }

    // Story Manga: Auto-advance + Left/Right Tap Zones + Hold-to-Pause
    const storySection = document.getElementById('story-section');
    const viewport = document.getElementById('manga-viewport');
    const prevBtn = document.getElementById('story-prev');
    const nextBtn = document.getElementById('story-next');
    let storyPaused = false;

    if (viewport && prevBtn && nextBtn) {
      viewport.addEventListener('pointerdown', () => { storyPaused = true; });
      window.addEventListener('pointerup', () => { storyPaused = false; });

      viewport.addEventListener('click', (e) => {
        if (e.target.closest('button, .story-nav, .skip-btn')) return;
        const rect = viewport.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        if (relX < 0.3) {
          prevBtn.click();
        } else {
          nextBtn.click();
        }
      });

      setInterval(() => {
        if (storyPaused) return;
        if (!storySection || storySection.classList.contains('hidden-initially') || storySection.style.display === 'none') return;
        const walletModal = document.getElementById('wallet-comic-modal');
        const movieModal = document.getElementById('story-video-modal');
        if ((walletModal && walletModal.classList.contains('active')) || (movieModal && movieModal.classList.contains('active'))) return;
        nextBtn.click();
      }, 7000);
    }

    // Auto-populate preset music list when Music Modal opens (zero typing)
    const musicPill = document.getElementById('music-search-pill');
    if (musicPill) {
      musicPill.addEventListener('click', () => {
        setTimeout(() => {
          const firstPreset = document.querySelector('#music-modal .music-tag-btn');
          const listEl = document.getElementById('music-list');
          if (firstPreset && listEl && listEl.children.length === 0) {
            firstPreset.click();
          }
        }, 120);
      });
    }
  }

  // ── 1. Wallet QR Comic Reel (8 frames + Auto-Advance + Tap Zones) ──
  function initWalletComic() {
    const modal = document.getElementById('wallet-comic-modal');
    const openBtn1 = document.getElementById('wallet-comic-open-btn');
    const openBtn2 = document.getElementById('u-open-wallet-comic-2');
    const closeBtn = document.getElementById('wallet-comic-close');
    const prevBtn = document.getElementById('wallet-comic-prev');
    const nextBtn = document.getElementById('wallet-comic-next');
    const stageEl = modal ? modal.querySelector('.wallet-comic-stage') : null;
    const imgEl = document.getElementById('wallet-comic-img');
    const qrCardEl = document.getElementById('wallet-comic-qr-card');
    const qrCaptionEl = document.getElementById('wallet-qr-custom-caption');
    const captionEl = document.getElementById('wallet-comic-caption');
    const counterEl = document.getElementById('wallet-comic-counter');
    if (!modal || !imgEl || !captionEl || !counterEl) return;

    const slides = [
      {
        img: 'assets/images/comic_1_ride.png',
        text: 'Chiều mát, tớ chở em bé Ngân trên chiếc Sirius đen đỏ quen thuộc, chạy tà tà qua mấy con đường làng Phan Rí Cửa rợp bóng dừa mát rượi... 🛵🌾'
      },
      {
        img: 'assets/images/comic_2_hug.png',
        text: 'Cái ôm tạm biệt siêu ấm dưới ánh đèn đường vàng nhạt trước hiên nhà Ngân, hai đứa cứ đứng lưu luyến mãi chẳng muốn về... 🥰🌌'
      },
      {
        img: 'assets/images/comic_3_enter.png',
        text: 'Ngân bước vào tiệm tạp hóa nhỏ mộc mạc của ba, lễ phép thưa ba một tiếng rồi cởi chiếc mũ bảo hiểm hồng xuống... 🏡'
      },
      {
        img: 'assets/images/comic_4_gift.png',
        text: 'Ngân thay bộ đồ ngủ thoải mái rồi đi ra bàn tròn cũ thì ngạc nhiên thấy có hộp quà đặt ngay ngắn ở đó tự bao giờ... 🎁'
      },
      {
        img: 'assets/images/comic_5_letter.png',
        text: 'Mở hộp quà ra, tim Ngân đập rộn ràng khi thấy chiếc ví canvas cùng bức thư tay tớ viết nắn nót từng chữ gửi riêng cho em bé Ngân... 💌'
      },
      {
        img: 'assets/images/comic_6_wallet.png',
        text: 'Còn có cả móc khóa Nick và Judy siêu đáng yêu nữa, món quà nhỏ này chứa đựng tất cả tình thương tớ gửi đến Ngân đó... 🦊🐰'
      },
      {
        customQr: true,
        qrText: 'Mở chiếc ví ra là thấy ngay mã QR kèm trái tim đỏ thắm đang chờ Ngân quét thử để xem điều bất ngờ... 📱💚',
        text: 'Chiếc ví canvas giữ trọn mã QR trái tim — chỉ cần Ngân mở ra là thế giới của hai đứa hiện lên ngay trước mắt 💚'
      },
      {
        customQr: true,
        qrText: 'ĐANG QUÉT MÃ TÌNH YÊU CỦA ĐĂNG... ✅ Quét thành công!',
        text: 'Ngân quét mã QR của tớ, thế là cánh cửa kỉ niệm mở ra, kéo gần khoảng cách từ Phan Rí Cửa xa xôi lên tận Sài Gòn... 🔓✨'
      }
    ];

    let idx = 0;
    let paused = false;
    function renderSlide() {
      const s = slides[idx];
      if (s.customQr) {
        imgEl.style.display = 'none';
        if (qrCardEl) qrCardEl.classList.remove('hidden');
        if (qrCaptionEl) qrCaptionEl.textContent = s.qrText;
      } else {
        imgEl.style.display = 'block';
        imgEl.src = s.img;
        if (qrCardEl) qrCardEl.classList.add('hidden');
      }
      captionEl.textContent = s.text;
      counterEl.textContent = `Cảnh ${idx + 1} / ${slides.length}`;
    }

    function openModal() {
      idx = 0;
      renderSlide();
      modal.classList.add('active');
    }

    if (openBtn1) openBtn1.addEventListener('click', openModal);
    if (openBtn2) openBtn2.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    if (prevBtn) prevBtn.addEventListener('click', () => { idx = (idx - 1 + slides.length) % slides.length; renderSlide(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { idx = (idx + 1) % slides.length; renderSlide(); });

    if (stageEl) {
      stageEl.addEventListener('pointerdown', () => { paused = true; });
      window.addEventListener('pointerup', () => { paused = false; });
      stageEl.addEventListener('click', (e) => {
        const rect = stageEl.getBoundingClientRect();
        if ((e.clientX - rect.left) / rect.width < 0.3) {
          idx = (idx - 1 + slides.length) % slides.length;
        } else {
          idx = (idx + 1) % slides.length;
        }
        renderSlide();
      });
    }

    setInterval(() => {
      if (!paused && modal.classList.contains('active')) {
        idx = (idx + 1) % slides.length;
        renderSlide();
      }
    }, 6000);
  }

  // ── 2. Daily Love Note Toast ──
  function initDailyLoveNote() {
    const toast = document.getElementById('daily-love-note');
    const textEl = document.getElementById('daily-note-text');
    const dismissBtn = document.getElementById('daily-note-dismiss');
    if (!toast || !textEl) return;

    const notes = [
      'Hôm nay Khánh Ngân nhớ uống đủ nước và cười thật tươi nhé 🌸',
      'Dù bận đến đâu, vẫn luôn có một chàng trai Xử Nữ nhớ về em mỗi ngày 💚',
      'Chiếc Sirius đen luôn sẵn sàng chở công chúa nón hồng đi khắp mọi nơi 🛵',
      'Cảm ơn Ngân vì đã luôn là điều dịu dàng nhất trong cuộc sống của Đăng 💖',
      'Nhớ hai lọn tóc râu tôm bay trong gió chiều Phan Rí Cửa quá đi mất 🌾',
      'Hôm nay nếu có mệt một chút, cứ chạm nút Ôm Đăng bất cứ lúc nào nha 🫂',
      'Mật mã 1314 không chỉ để mở khóa web, mà còn là lời hứa bên em thật lâu 🔐',
      'Cặp đôi Nick & Judy chúc công chúa Nhân Mã một ngày thật nhiều niềm vui 🦊🐰',
      'Bất cứ khi nào Ngân muốn ăn lẩu cay hay uống trà sữa, nhắn anh liền nha 🍲🧋',
      'Từ 05/10/2024 đến nay, mỗi ngày có em đều là một ngày đáng nhớ ✨',
      'Đừng quên giữ ấm và ngủ sớm nhé cô gái đáng yêu nhất trần đời 🌙',
      'Tất cả mọi góc nhỏ trên trang web này đều được viết riêng cho Khánh Ngân 💌'
    ];
    let noteIdx = Math.floor(Date.now() / 86400000) % notes.length;
    textEl.textContent = notes[noteIdx];

    const nextNoteBtn = document.getElementById('u-daily-note-next');
    if (nextNoteBtn) {
      nextNoteBtn.addEventListener('click', () => {
        noteIdx = (noteIdx + 1) % notes.length;
        textEl.textContent = notes[noteIdx];
      });
    }

    setTimeout(() => {
      if (!document.body.classList.contains('letter-reading')) {
        toast.classList.remove('hide');
      }
    }, 3500);

    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => toast.classList.add('hide'));
    }

    const speakBtn = document.getElementById('u-daily-note-speak');
    if (speakBtn && ('speechSynthesis' in window)) {
      speakBtn.addEventListener('click', () => {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(textEl.textContent || '');
        u.lang = 'vi-VN';
        u.rate = 0.96;
        window.speechSynthesis.speak(u);
      });
    } else if (speakBtn) {
      speakBtn.style.display = 'none';
    }
  }

  // ── 3. Stardust Trail Canvas ──
  function initStardustTrail() {
    const canvas = document.getElementById('stardust-trail-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function spawn(x, y) {
      if (particles.length > 45) return;
      particles.push({
        x,
        y,
        r: Math.random() * 2.5 + 1.2,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8 - 0.3,
        alpha: 0.85,
        color: Math.random() > 0.5 ? '#ff6b9d' : '#3ecf8e'
      });
    }

    window.addEventListener('mousemove', (e) => spawn(e.clientX, e.clientY));
    window.addEventListener('touchstart', (e) => {
      if (e.touches[0]) spawn(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter((p) => p.alpha > 0.03);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha *= 0.94;
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  // ── 4. Heart Tank & Love Journey ──
  function initHeartTankAndJourney() {
    const tank = document.getElementById('u-tank-hearts');
    const daysEl = document.getElementById('u-days-together');
    const nextEl = document.getElementById('u-next-milestone');
    const fillEl = document.getElementById('u-journey-fill');

    const start = new Date('2024-10-05T00:00:00+07:00');
    const now = new Date();
    const days = Math.max(0, Math.floor((now - start) / 86400000));
    if (daysEl) daysEl.textContent = String(days);

    const nextHundred = Math.ceil((days + 1) / 100) * 100;
    const remain = nextHundred - days;
    if (nextEl) nextEl.textContent = `Còn ${remain} ngày nữa chạm mốc ${nextHundred} ngày bên nhau 🎉`;
    if (fillEl) fillEl.style.width = `${Math.min(100, Math.max(12, ((days % 100) / 100) * 100))}%`;

    if (tank) {
      const icons = ['💚', '💖', '🌸', '✨'];
      for (let i = 0; i < 8; i++) {
        const el = document.createElement('span');
        el.className = 'u-tank-heart';
        el.textContent = icons[i % icons.length];
        el.style.left = `${10 + i * 11}%`;
        el.style.animationDelay = `${i * 0.45}s`;
        tank.appendChild(el);
      }
    }
  }

  // ── 5. Timeline Expand ──
  function initTimeline() {
    const btn = document.getElementById('u-timeline-toggle');
    if (!btn) return;
    let expanded = false;
    btn.addEventListener('click', () => {
      expanded = !expanded;
      document.querySelectorAll('.u-tl-extra').forEach((el) => {
        el.classList.toggle('hidden', !expanded);
      });
      btn.textContent = expanded ? '🔼 Thu gọn dấu mốc' : '✨ Xem thêm các dấu mốc';
    });
  }

  // ── 6. Photo Collage & Treasures ──
  function initCollageAndTreasures() {
    const filterBtn = document.getElementById('u-collage-filter-btn');
    const grid = document.getElementById('u-collage-grid');
    if (filterBtn && grid) {
      filterBtn.addEventListener('click', () => {
        const isVintage = grid.classList.toggle('vintage');
        filterBtn.textContent = isVintage ? '🎞️ Màu Cổ Điển: Bật' : '🎞️ Màu Cổ Điển: Tắt';
      });
    }

    const treasureDescriptions = {
      '1': '📷 Lần Đầu Gặp Gỡ (Tháng 10, 2024): Những bỡ ngỡ ban đầu nhanh chóng tan biến bằng những câu chuyện hợp cạ đến lạ.',
      '2': '☕ Những Buổi Trà Sữa: Kể đủ thứ chuyện trên đời từ học tập, cuộc sống tới những sở thích nhỏ xíu chỉ tụi mình biết.',
      '3': '🌙 Tâm Sự Đêm Khuya (2h sáng): Khi cả thế giới đi ngủ, hai đứa vẫn thức nghe nhau kể mọi nỗi niềm.',
      '4': '🛵 Những Chuyến Đi Phan Rí Cửa: Đèo nhau trên chiếc Sirius đen qua bờ kè biển lộng gió.',
      '5': '🎵 Giai Điệu Chung: Gửi cho nhau nghe những bài hát hợp tâm trạng và giữ làm kỷ niệm chung.',
      '6': '✨ Ước Hẹn Tương Lai: Cùng nhau trưởng thành, che chở và luôn là chỗ dựa vững chắc cho nhau.'
    };
    const detailBox = document.getElementById('u-treasure-detail');
    document.querySelectorAll('.u-treasure-card').forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-treasure');
        if (detailBox && key && treasureDescriptions[key]) {
          detailBox.textContent = treasureDescriptions[key];
          detailBox.classList.remove('hidden');
        }
      });
    });
  }

  // ── 7. One-Tap Chips (Zero-Typing Replacement for Capsule & Wish) ──
  function initOneTapChips() {
    // Time Capsule 1-Tap Seal
    const capsuleChips = document.querySelectorAll('#u-capsule-chips .u-tap-chip');
    const capsuleText = document.getElementById('capsule-text');
    const capsuleSealBtn = document.getElementById('capsule-seal-btn');
    capsuleChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        capsuleChips.forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
        const msg = chip.getAttribute('data-capsule');
        if (capsuleText && msg) capsuleText.value = msg;
        if (capsuleSealBtn) capsuleSealBtn.click();
      });
    });

    // Wish 1-Tap Constellation Star
    const wishChips = document.querySelectorAll('#u-wish-chips .u-tap-chip');
    const wishInput = document.getElementById('wish-input');
    const wishSubmit = document.getElementById('wish-submit');
    wishChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        wishChips.forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
        const msg = chip.getAttribute('data-wish');
        if (wishInput && msg) wishInput.value = msg;
        if (wishSubmit) wishSubmit.click();
      });
    });
  }

  // ── 8. Two-way Letters (1-Tap Reply Chips), Folded Letters & Auto-Lyrics ──
  function initLettersAndLyrics() {
    const tabs = document.querySelectorAll('.u-letter-tab');
    const dangPane = document.getElementById('u-letter-dang');
    const nganPane = document.getElementById('u-letter-ngan');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.getAttribute('data-ltab');
        if (dangPane) dangPane.classList.toggle('hidden', target !== 'dang');
        if (nganPane) nganPane.classList.toggle('hidden', target !== 'ngan');
      });
    });

    const savedBox = document.getElementById('u-ngan-saved-box');
    const savedText = document.getElementById('u-ngan-saved-text');
    const savedTime = document.getElementById('u-ngan-saved-time');

    function showSavedLetter(entry) {
      if (!entry || !entry.text || !savedBox || !savedText || !savedTime) return;
      savedText.textContent = entry.text;
      savedTime.textContent = entry.updatedAt ? `Đã gửi lúc ${entry.updatedAt}` : 'Đã gửi';
      savedBox.classList.remove('hidden');
    }

    fetch('/api/letters')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.nganToDang) {
          showSavedLetter(data.nganToDang);
        } else {
          const local = localStorage.getItem('ngan_reply_letter');
          if (local) showSavedLetter(JSON.parse(local));
        }
      })
      .catch(() => {
        const local = localStorage.getItem('ngan_reply_letter');
        if (local) showSavedLetter(JSON.parse(local));
      });

    // 1-Tap Reply Chips
    const replyChips = document.querySelectorAll('#u-ngan-reply-chips .u-tap-chip');
    replyChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        replyChips.forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
        const text = chip.getAttribute('data-reply');
        if (!text) return;

        const localEntry = { text, updatedAt: new Date().toLocaleString('vi-VN') };
        localStorage.setItem('ngan_reply_letter', JSON.stringify(localEntry));
        showSavedLetter(localEntry);

        fetch('/api/letters', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text })
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((res) => {
            if (res && res.nganToDang) showSavedLetter(res.nganToDang);
          })
          .catch(() => {});
      });
    });

    // Folded letters
    document.querySelectorAll('.u-folded-item').forEach((item) => {
      item.addEventListener('click', () => {
        const opened = item.getAttribute('data-opened') === 'true';
        item.setAttribute('data-opened', opened ? 'false' : 'true');
      });
    });

    // Lyrics auto-scroll (auto-starts when opening Tiếng Lòng tab)
    const lyricsBtn = document.getElementById('u-lyrics-scroll-btn');
    const lyricsBox = document.getElementById('u-lyrics-box');
    const lettersNavBtn = document.querySelector('.ending-nav-btn[data-ending-tab="letters"]');
    let scrollTimer = null;

    function startLyricsScroll() {
      if (scrollTimer || !lyricsBox || !lyricsBtn) return;
      lyricsBtn.textContent = '⏸ Đang Cuộn Lời...';
      scrollTimer = setInterval(() => {
        lyricsBox.scrollTop += 1;
        if (lyricsBox.scrollTop + lyricsBox.clientHeight >= lyricsBox.scrollHeight - 2) {
          lyricsBox.scrollTop = 0;
        }
      }, 60);
    }

    function stopLyricsScroll() {
      if (!scrollTimer || !lyricsBtn) return;
      clearInterval(scrollTimer);
      scrollTimer = null;
      lyricsBtn.textContent = '▶ Tự Động Cuộn Lời';
    }

    if (lyricsBtn && lyricsBox) {
      lyricsBtn.addEventListener('click', () => {
        if (scrollTimer) stopLyricsScroll();
        else startLyricsScroll();
      });
    }
    if (lettersNavBtn) {
      lettersNavBtn.addEventListener('click', () => setTimeout(startLyricsScroll, 300));
    }
  }

  // ── 9. Vương Quốc Khánh Ngân Shortcuts ──
  function initNganShortcuts() {
    document.querySelectorAll('[data-jump-ending]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-jump-ending');
        const targetNav = document.querySelector(`.ending-nav-btn[data-ending-tab="${tabName}"]`);
        if (targetNav) targetNav.click();
      });
    });
  }

  // ── 10. Auto-Tour Mode (Cycles Happy Ending tabs automatically) ──
  function initAutoTour() {
    const tourBtn = document.getElementById('u-autotour-btn');
    const navBtns = Array.from(document.querySelectorAll('.ending-nav-btn'));
    if (!tourBtn || navBtns.length === 0) return;

    let tourTimer = null;
    function stopTour() {
      if (!tourTimer) return;
      clearInterval(tourTimer);
      tourTimer = null;
      tourBtn.classList.remove('active');
      tourBtn.textContent = '✨ Tự Động Tham Quan (Auto-Tour)';
    }

    tourBtn.addEventListener('click', () => {
      if (tourTimer) {
        stopTour();
      } else {
        tourBtn.classList.add('active');
        tourBtn.textContent = '⏸ Đang Tự Động Tham Quan (Chạm để dừng)';
        tourTimer = setInterval(() => {
          const currentIdx = navBtns.findIndex((b) => b.classList.contains('active'));
          const nextIdx = (currentIdx + 1) % navBtns.length;
          navBtns[nextIdx].click();
        }, 7500);
      }
    });

    // Stop auto-tour if user manually taps any tab
    navBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (e.isTrusted) stopTour();
      });
    });
  }

  // ── 11. Lazy Leaflet Memory Map ──
  function initMemoryMapLazy() {
    let mapInitialized = false;
    const ourStoryBtn = document.querySelector('.ending-nav-btn[data-ending-tab="ourstory"]');
    const sendHeartBtn = document.getElementById('u-send-heart-btn');

    function setupMap() {
      if (mapInitialized || typeof window.L === 'undefined') return;
      const mapEl = document.getElementById('u-memory-map');
      if (!mapEl) return;
      mapInitialized = true;

      const phanRi = [11.1833, 108.5667];
      const saiGon = [10.7769, 106.7009];
      const map = window.L.map(mapEl).setView([10.98, 107.63], 7);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
      }).addTo(map);

      window.L.marker(phanRi).addTo(map).bindPopup('<b>Phan Rí Cửa 💚</b><br>Nơi chiếc Sirius đen chở em bé Ngân').openPopup();
      window.L.marker(saiGon).addTo(map).bindPopup('<b>TP. Hồ Chí Minh 💖</b><br>Dù cách bao xa vẫn hướng về nhau');
      window.L.polyline([phanRi, saiGon], { color: '#ff6b9d', dashArray: '6, 8', weight: 3 }).addTo(map);
    }

    if (ourStoryBtn) {
      ourStoryBtn.addEventListener('click', () => setTimeout(setupMap, 250));
    }

    if (sendHeartBtn) {
      sendHeartBtn.addEventListener('click', () => {
        sendHeartBtn.textContent = '💖 Đã Gửi Một Nhịp Tim Tới Đối Phương!';
        setTimeout(() => {
          sendHeartBtn.textContent = '💖 Gửi Một Nhịp Tim Cho Nhau';
        }, 2500);
      });
    }
  }

  // ── 12. Voice-Over Auto-Reader for Đăng's Letter ──
  function initLetterVoiceOver() {
    const voiceBtn = document.getElementById('u-letter-voice-btn');
    const bodyEl = document.getElementById('u-letter-dang-body');
    const bgMusic = document.getElementById('bg-music');
    if (!voiceBtn || !bodyEl || !('speechSynthesis' in window)) {
      if (voiceBtn) voiceBtn.style.display = 'none';
      return;
    }

    let reading = false;
    function stopReading() {
      window.speechSynthesis.cancel();
      reading = false;
      voiceBtn.textContent = '🔊 Nghe Đọc Tâm Thư';
      if (bgMusic) bgMusic.volume = 0.7;
    }

    voiceBtn.addEventListener('click', () => {
      if (reading) {
        stopReading();
        return;
      }
      window.speechSynthesis.cancel();
      const text = bodyEl.innerText.replace(/\s+/g, ' ').trim();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'vi-VN';
      utter.rate = 0.92;
      utter.pitch = 1.0;

      if (bgMusic) bgMusic.volume = 0.2;
      reading = true;
      voiceBtn.textContent = '⏹️ Dừng Đọc Tâm Thư';

      utter.onend = stopReading;
      utter.onerror = stopReading;
      window.speechSynthesis.speak(utter);
    });
  }

  // ── 13. Long-Press Virtual Hug (72 BPM Heartbeat) ──
  function initLongPressHug() {
    const hugBtn = document.getElementById('u-hug-btn');
    const hugLabel = document.getElementById('u-hug-label');
    const hugStatus = document.getElementById('u-hug-status');
    if (!hugBtn || !hugLabel || !hugStatus) return;

    let timer = null;
    let startTime = 0;

    function startHug(e) {
      e.preventDefault();
      if (timer) return;
      startTime = Date.now();
      hugBtn.classList.add('hugging');
      if (navigator.vibrate) navigator.vibrate([40, 80, 40]);
      timer = setInterval(() => {
        const sec = ((Date.now() - startTime) / 1000).toFixed(1);
        hugLabel.textContent = `Đang Ôm Đăng (${sec}s) 🫂`;
      }, 100);
    }

    function endHug() {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
      const sec = ((Date.now() - startTime) / 1000).toFixed(1);
      hugBtn.classList.remove('hugging');
      hugLabel.textContent = 'Chạm & Giữ Để Ôm Đăng (0.0s)';
      if (parseFloat(sec) >= 0.4) {
        hugStatus.textContent = `💖 Ngân vừa gửi cho Đăng một cái ôm ấm áp dài ${sec} giây!`;
        fetch('/api/event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'hug_sent', device: navigator.userAgent, details: { seconds: sec } })
        }).catch(() => {});
      }
    }

    hugBtn.addEventListener('pointerdown', startHug);
    window.addEventListener('pointerup', endHug);
    window.addEventListener('pointercancel', endHug);
  }

  // ── 14. Smart Time-of-Day Greeting & Atmosphere ──
  function initSmartTimeAtmosphere() {
    const badge = document.getElementById('u-time-greeting-badge');
    if (!badge) return;
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      badge.textContent = '☀️ Chào buổi sáng Công Chúa Nón Hồng • Nhân Mã ♐';
    } else if (hour >= 12 && hour < 18) {
      badge.textContent = '🌸 Chiều bình yên nhé Khánh Ngân • Nhân Mã ♐';
    } else if (hour >= 18 && hour < 22) {
      badge.textContent = '🌆 Tối ấm áp bên nhau nhé em bé Ngân • Nhân Mã ♐';
    } else {
      badge.textContent = '🌙 Khuya rồi, ngủ thật ngon nhé Công Chúa • Nhân Mã ♐';
    }

    // Cycle 37: Gentle Midnight Letter Toast (22h - 04h)
    if (hour >= 22 || hour < 4) {
      const noteText = document.getElementById('daily-note-text');
      const noteToast = document.getElementById('daily-love-note');
      if (noteText && noteToast) {
        noteText.textContent = '🌙 Đã khuya rồi đó công chúa nón hồng ơi — nhớ ngủ sớm giữ gìn sức khỏe nha, anh thương em nhiều 💚';
        noteToast.classList.remove('hide');
      }
    }
  }

  // ── 15. 1-Tap Virtual Gift Shower ──
  function initGiftShower() {
    const pills = document.querySelectorAll('.u-gift-pill');
    const toast = document.getElementById('u-gift-toast');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const emoji = pill.getAttribute('data-emoji') || '💖';
        const msg = pill.getAttribute('data-msg') || '';
        if (toast) toast.textContent = msg;

        for (let i = 0; i < 16; i++) {
          const drop = document.createElement('span');
          drop.className = 'u-gift-falling';
          drop.textContent = emoji;
          drop.style.left = `${Math.random() * 94 + 2}vw`;
          drop.style.animationDuration = `${2.2 + Math.random() * 1.4}s`;
          drop.style.animationDelay = `${Math.random() * 0.4}s`;
          document.body.appendChild(drop);
          setTimeout(() => drop.remove(), 4000);
        }
      });
    });
  }

  // ── 16. Sirius Scenic Ride Cruise ──
  function initSiriusCruise() {
    const stops = document.querySelectorAll('#u-sirius-stops .u-tap-chip');
    const bike = document.getElementById('u-sirius-bike');
    const sky = document.getElementById('u-sirius-sky');
    const story = document.getElementById('u-sirius-story');
    if (!bike || !sky || !story) return;

    stops.forEach((btn) => {
      btn.addEventListener('click', () => {
        stops.forEach((s) => s.classList.remove('selected'));
        btn.classList.add('selected');
        const pos = btn.getAttribute('data-pos') || '12';
        const skyIcon = btn.getAttribute('data-sky') || '🌅';
        const text = btn.getAttribute('data-story') || '';
        bike.style.left = `${pos}%`;
        sky.textContent = skyIcon;
        story.textContent = text;
      });
    });
  }

  // ── 17. 1-Tap Love Spin Wheel ──
  function initLoveSpinWheel() {
    const disc = document.getElementById('u-wheel-disc');
    const spinBtn = document.getElementById('u-wheel-spin-btn');
    const resultEl = document.getElementById('u-wheel-result');
    if (!disc || !spinBtn || !resultEl) return;

    const rewards = [
      '🍲 Lẩu bò cay xé lưỡi — Chàng trai Sirius bao trọn gói!',
      '🧋 Trà sữa full topping — Uống ngọt như nụ cười của em!',
      '🌊 Dạo bờ kè biển Phan Rí hóng gió chiều cùng nhau!',
      '🫂 Một cái ôm thật chặt trong 10 giây không buông!',
      '🍓 Bánh kem dâu tây ngọt ngào cho em bé Nhân Mã!',
      '🎬 Đi xem một bộ phim thật hay & nắm tay suốt buổi!'
    ];

    let currentDeg = 0;
    let spinning = false;

    function spin() {
      if (spinning) return;
      spinning = true;
      const pick = Math.floor(Math.random() * rewards.length);
      const extraSpins = 360 * 5;
      const targetAngle = 360 - (pick * 60 + 30);
      currentDeg = currentDeg - (currentDeg % 360) + extraSpins + targetAngle;
      disc.style.transform = `rotate(${currentDeg}deg)`;
      resultEl.classList.add('hidden');

      setTimeout(() => {
        spinning = false;
        resultEl.textContent = `🎉 Kết quả: ${rewards[pick]}`;
        resultEl.classList.remove('hidden');
      }, 3900);
    }

    spinBtn.addEventListener('click', spin);
    disc.addEventListener('click', spin);
  }

  // ── 18. Enhanced Visual Video Theater (Thumbnails, Tap Zones & Voice Narration) ──
  function initEnhancedVideoTheater() {
    const movieModal = document.getElementById('story-video-modal');
    const openBtn2 = document.getElementById('u-open-movie-theater-2');
    const mainMovieBtn = document.getElementById('story-movie-btn');
    const tapZones = document.getElementById('theater-tap-zones');
    const prevBtn = document.getElementById('movie-prev-btn');
    const playBtn = document.getElementById('movie-play-btn');
    const nextBtn = document.getElementById('movie-next-btn');
    const timeDisplay = document.getElementById('movie-time-display');
    const subtitleEl = document.getElementById('movie-subtitle');
    const narrateBtn = document.getElementById('movie-narrate-btn');
    const chapBtns = document.querySelectorAll('#theater-chapter-strip .t-chap-btn');

    if (openBtn2 && mainMovieBtn) {
      openBtn2.addEventListener('click', () => mainMovieBtn.click());
    }

    if (tapZones && prevBtn && playBtn && nextBtn) {
      tapZones.addEventListener('click', (e) => {
        const rect = tapZones.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        if (relX < 0.25) prevBtn.click();
        else if (relX > 0.75) nextBtn.click();
        else playBtn.click();
      });
    }

    function getCurrentChapIndex() {
      if (!timeDisplay) return 0;
      const m = timeDisplay.textContent.match(/(\d+)/);
      return m ? Math.max(0, parseInt(m[1], 10) - 1) : 0;
    }

    function syncThumbnails() {
      const activeIdx = getCurrentChapIndex();
      chapBtns.forEach((btn, i) => btn.classList.toggle('active', i === activeIdx));
    }

    chapBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = parseInt(btn.getAttribute('data-chap') || '0', 10);
        const cur = getCurrentChapIndex();
        const diff = target - cur;
        if (diff > 0 && nextBtn) {
          for (let i = 0; i < diff; i++) nextBtn.click();
        } else if (diff < 0 && prevBtn) {
          for (let i = 0; i < Math.abs(diff); i++) prevBtn.click();
        }
        setTimeout(syncThumbnails, 80);
      });
    });

    if (timeDisplay) {
      const obs = new MutationObserver(syncThumbnails);
      obs.observe(timeDisplay, { childList: true, characterData: true, subtree: true });
    }

    // Optional Voice Narration for Video Subtitles
    let narrateOn = false;
    let lastSpoken = '';
    if (narrateBtn && ('speechSynthesis' in window)) {
      narrateBtn.addEventListener('click', () => {
        narrateOn = !narrateOn;
        narrateBtn.textContent = narrateOn ? '🎙️ Thuyết Minh: Bật' : '🎙️ Thuyết Minh: Tắt';
        if (!narrateOn) {
          window.speechSynthesis.cancel();
          lastSpoken = '';
        } else if (subtitleEl) {
          speakSub(subtitleEl.textContent);
        }
      });

      function speakSub(text) {
        if (!narrateOn || !text || text === lastSpoken || !movieModal || !movieModal.classList.contains('active')) return;
        lastSpoken = text;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'vi-VN';
        u.rate = 0.95;
        window.speechSynthesis.speak(u);
      }

      if (subtitleEl) {
        const subObs = new MutationObserver(() => speakSub(subtitleEl.textContent));
        subObs.observe(subtitleEl, { childList: true, characterData: true, subtree: true });
      }
    } else if (narrateBtn) {
      narrateBtn.style.display = 'none';
    }
  }

  // ── 19. 1-Tap Keepsake Card PNG Export ──
  function initKeepsakeExport() {
    const btn = document.getElementById('u-save-keepsake-btn');
    const card = document.querySelector('#ending-panel-ngan .ngan-spotlight');
    if (!btn || !card) return;

    btn.addEventListener('click', () => {
      if (typeof window.html2canvas === 'undefined') return;
      const prevText = btn.textContent;
      btn.textContent = '⏳ Đang tạo thiệp xinh...';
      window.html2canvas(card, { scale: 2, backgroundColor: '#fff5fa', useCORS: true })
        .then((canvas) => {
          const link = document.createElement('a');
          link.download = 'the-gioi-khanh-ngan.png';
          link.href = canvas.toDataURL('image/png');
          link.click();
          btn.textContent = '✅ Đã tải thiệp kỷ niệm!';
          setTimeout(() => { btn.textContent = prevText; }, 2500);
        })
        .catch(() => {
          btn.textContent = prevText;
        });
    });
  }

  // ── 20. Late-Night Couple Radio (1-Tap Channels + Optional Speech) ──
  function initCoupleRadio() {
    const channels = document.querySelectorAll('#u-radio-channels .u-tap-chip');
    const display = document.getElementById('u-radio-display');
    const status = document.getElementById('u-radio-status');
    if (!display || !status) return;

    channels.forEach((ch) => {
      ch.addEventListener('click', () => {
        channels.forEach((c) => c.classList.remove('selected'));
        ch.classList.add('selected');
        const freq = ch.getAttribute('data-freq') || '';
        const msg = ch.getAttribute('data-msg') || '';
        status.textContent = `🔴 Đang phát ${freq}`;
        display.textContent = msg;
      });
    });
  }

  // ── 21. 1-Tap 3D Love Tarot Cards ──
  function initLoveTarot() {
    document.querySelectorAll('#u-tarot-grid .u-tarot-card').forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('flipped');
      });
    });
  }

  // ── 22. 1-Tap Quick-Select DOB Helper ──
  function initQuickDobHelper() {
    const btn = document.getElementById('u-quick-dob-btn');
    const nextBtn = document.getElementById('login-next-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const anhCells = document.querySelectorAll('#cal-grid-anh > *');
      const emCells = document.querySelectorAll('#cal-grid-em > *');
      anhCells.forEach((c) => {
        if (c.textContent.trim() === '6') c.click();
      });
      emCells.forEach((c) => {
        if (c.textContent.trim() === '23') c.click();
      });
      btn.textContent = '✅ Đã chọn sẵn 06/09 & 23/11 — Chạm Tiếp Theo nhé!';
      if (nextBtn) {
        setTimeout(() => nextBtn.click(), 450);
      }
    });
  }

  // ── 23. Auto-Playing Memory Slideshow ──
  function initAutoSlideshow() {
    const imgEl = document.getElementById('u-slideshow-img');
    const capEl = document.getElementById('u-slideshow-caption');
    const toggleBtn = document.getElementById('u-slideshow-toggle');
    const stage = document.getElementById('u-slideshow-stage');
    if (!imgEl || !capEl || !toggleBtn) return;

    const slides = [
      { src: 'assets/images/pic1.png', cap: 'Tỏ Tình — Khoảnh khắc bắt đầu tất cả 💚' },
      { src: 'assets/images/pic2.png', cap: 'Chở em đi dạo trên chiếc Sirius đen 🛵' },
      { src: 'assets/images/pic4.png', cap: 'Đi xem phim & cười thật tươi cùng nhau 🎬' },
      { src: 'assets/images/pic5.png', cap: 'Những đêm nhắn tin không muốn ngủ 💬' },
      { src: 'assets/images/pic6.png', cap: 'Khoảnh khắc ngọt ngào chỉ hai đứa hiểu 💖' },
      { src: 'assets/scene-01.png', cap: 'Chuyến xe chiều Phan Rí Cửa lộng gió 🌾' },
      { src: 'assets/scene-05.png', cap: 'Chiếc bánh kem dâu & 19 ngọn nến lung linh 🎂' },
      { src: 'assets/scene-08.png', cap: 'Dưới bầu trời sao lấp lánh bờ kè biển ✨' }
    ];

    let idx = 0;
    let playing = true;

    function nextSlide() {
      idx = (idx + 1) % slides.length;
      imgEl.src = slides[idx].src;
      capEl.textContent = slides[idx].cap;
    }

    let timer = setInterval(nextSlide, 4000);

    toggleBtn.addEventListener('click', () => {
      playing = !playing;
      if (playing) {
        timer = setInterval(nextSlide, 4000);
        toggleBtn.textContent = '⏸ Tạm Dừng';
      } else {
        clearInterval(timer);
        toggleBtn.textContent = '▶ Tiếp Tục Chiếu';
      }
    });

    if (stage) {
      stage.addEventListener('click', nextSlide);
    }
  }

  // ── 24. Social Media Trend Modules (Bingo, Then-vs-Now, Scrapbook Flip, Easter Egg) ──
  function initSocialTrendModules() {
    // Green Flags Bingo
    const bingoCells = document.querySelectorAll('#u-bingo-grid .u-bingo-cell');
    const bingoStatus = document.getElementById('u-bingo-status');
    bingoCells.forEach((cell) => {
      cell.addEventListener('click', () => {
        cell.classList.toggle('checked');
        const checked = document.querySelectorAll('#u-bingo-grid .u-bingo-cell.checked').length;
        if (bingoStatus) {
          bingoStatus.textContent = checked === bingoCells.length
            ? '🎉 BINGO 9/9! Cặp đôi 100% Green Flag của năm 💚💖'
            : `Đã đánh dấu: ${checked} / ${bingoCells.length} ô ✨`;
        }
      });
    });

    // First Impression vs Now
    const thenNowBtn = document.getElementById('u-then-now-toggle');
    const thenNowBox = document.getElementById('u-then-now-box');
    let isNow = false;
    if (thenNowBtn && thenNowBox) {
      thenNowBtn.addEventListener('click', () => {
        isNow = !isNow;
        thenNowBox.innerHTML = isNow
          ? '<strong>💖 Bây Giờ (Hiện Tại):</strong><p>Trở thành cả thế giới của nhau — chỉ cần một cái chạm tay là đủ hiểu lòng nhau rồi 🌸🛵</p>'
          : '<strong>🕰️ Ngày Đầu (Tháng 03/2024):</strong><p>Nhắn một câu phải suy nghĩ nửa ngày vì ngại, chẳng ngờ lại hợp cạ và thương nhau đến tận bây giờ 💬</p>';
      });
    }

    // Polaroid Scrapbook Flip
    document.querySelectorAll('#u-scrapbook-grid .u-scrap-card').forEach((card) => {
      card.addEventListener('click', () => card.classList.toggle('flipped'));
    });

    // Easter Egg (5 taps on 💚💖 heart)
    const eggHeart = document.getElementById('u-easter-egg-heart');
    let eggTaps = 0;
    if (eggHeart) {
      eggHeart.style.cursor = 'pointer';
      eggHeart.addEventListener('click', () => {
        eggTaps++;
        if (eggTaps === 5) {
          eggTaps = 0;
          const toast = document.getElementById('daily-love-note');
          const textEl = document.getElementById('daily-note-text');
          if (toast && textEl) {
            textEl.textContent = '🥚 Bí mật 1314: Cảm ơn Khánh Ngân đã tìm thấy điều ẩn giấu này — Đăng thương em rất nhiều! 💚💖';
            toast.classList.remove('hide');
          }
        }
      });
    }
  }

  // ── 25. Floating Antigravity AI Guide (Free Pollinations AI + Auto-Navigation) ──
  function initAiGuideAssistant() {
    const fab = document.getElementById('u-ai-guide-fab');
    const panel = document.getElementById('u-ai-guide-panel');
    const closeBtn = document.getElementById('u-ai-guide-close');
    const voiceBtn = document.getElementById('u-ai-voice-toggle');
    const bubble = document.getElementById('u-ai-guide-bubble');
    const chips = document.querySelectorAll('#u-ai-guide-chips .u-tap-chip');
    if (!fab || !panel || !bubble) return;

    let speakReplies = false;

    fab.addEventListener('click', () => panel.classList.toggle('hidden'));
    if (closeBtn) closeBtn.addEventListener('click', () => panel.classList.add('hidden'));

    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        speakReplies = !speakReplies;
        voiceBtn.textContent = speakReplies ? '🔊 Đang Bật' : '🔊';
        if (!speakReplies && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      });
    }

    function speakText(text) {
      if (!speakReplies || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'vi-VN';
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    }

    function performSuggestedAction(action) {
      if (!action) return;
      if (action === 'movie') {
        const movieBtn = document.getElementById('story-movie-btn');
        if (movieBtn) movieBtn.click();
      } else if (action === 'ngan' || action === 'ourstory') {
        const tab = document.querySelector(`.ending-nav-btn[data-ending-tab="${action}"]`);
        if (tab) tab.click();
      } else if (action === 'autotour') {
        const tourBtn = document.getElementById('u-autotour-btn');
        if (tourBtn && !tourBtn.classList.contains('active')) tourBtn.click();
      }
    }

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
        const prompt = chip.getAttribute('data-ai-prompt') || '';
        const action = chip.getAttribute('data-ai-action') || '';
        bubble.textContent = '✨ Antigravity đang suy nghĩ để trả lời Ngân nè...';

        performSuggestedAction(action);

        fetch('/api/ai-guide', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, currentSection: document.title })
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            const reply = (data && data.reply)
              ? data.reply
              : 'Chào Khánh Ngân 🌸! Đây là thế giới nhỏ mà Đăng làm riêng cho em — chạm vào các tab phía trên để khám phá nhé!';
            bubble.textContent = reply;
            speakText(reply);
          })
          .catch(() => {
            const fallback = 'Chào Khánh Ngân 🌸! Mình luôn ở đây hướng dẫn em khám phá mọi góc nhỏ trên web nè!';
            bubble.textContent = fallback;
            speakText(fallback);
          });
      });
    });
  }

  // ── 26. Spotify Wrapped 9:16 Love Card (Cycle 4) ──
  function initWrappedCard() {
    const daysEl = document.getElementById('u-wrapped-days');
    const cardEl = document.getElementById('u-wrapped-card');
    const dlBtn = document.getElementById('u-wrapped-download-btn');
    if (daysEl) {
      const start = new Date('2024-10-05T00:00:00+07:00');
      const days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
      daysEl.textContent = String(days);
    }

    // Cycle 17: 1-Tap Wrapped Theme Switcher
    const themeBtns = document.querySelectorAll('#u-wrapped-themes .u-mini-pill');
    if (cardEl && themeBtns.length > 0) {
      themeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          themeBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const t = btn.getAttribute('data-wtheme') || 'night';
          cardEl.classList.remove('theme-pink', 'theme-mint', 'theme-sunset');
          if (t !== 'night') cardEl.classList.add(`theme-${t}`);
        });
      });
    }
    if (dlBtn && cardEl) {
      dlBtn.addEventListener('click', () => {
        if (typeof window.html2canvas === 'undefined') return;
        const prev = dlBtn.textContent;
        dlBtn.textContent = '⏳ Đang xuất ảnh Wrapped 9:16...';
        window.html2canvas(cardEl, { scale: 2, useCORS: true })
          .then((canvas) => {
            const a = document.createElement('a');
            a.download = 'dang-ngan-love-wrapped.png';
            a.href = canvas.toDataURL('image/png');
            a.click();
            dlBtn.textContent = '✅ Đã tải thẻ Wrapped!';
            setTimeout(() => { dlBtn.textContent = prev; }, 2500);
          })
          .catch(() => { dlBtn.textContent = prev; });
      });
    }
  }

  // ── 27. Universe Filters & 3D Parallax Tilt (Cycle 2) ──
  function initUniverseFiltersAndTilt() {
    const filterBtns = document.querySelectorAll('#u-universe-filters .u-mini-pill');
    const uGrid = document.getElementById('universe-grid');
    if (uGrid && filterBtns.length > 0) {
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          filterBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const mode = btn.getAttribute('data-ufilter') || 'normal';
          uGrid.classList.remove('u-filter-pastel', 'u-filter-mint', 'u-filter-retro');
          if (mode !== 'normal') uGrid.classList.add(`u-filter-${mode}`);
        });
      });
    }

    // Subtle 3D Tilt on Wrapped Card & Treasure Cards
    document.querySelectorAll('.u-wrapped-card, .u-treasure-card').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  // ── 28. Love Badges & Tap-to-Bloom Micro-Interaction (Cycle 5) ──
  function initLoveBadgesAndTapBloom() {
    function unlockBadge(key) {
      try {
        const saved = JSON.parse(localStorage.getItem('ngan_love_badges') || '{}');
        saved[key] = true;
        localStorage.setItem('ngan_love_badges', JSON.stringify(saved));
      } catch (e) {}
      const el = document.querySelector(`.u-badge-item[data-badge="${key}"]`);
      if (el) el.classList.add('unlocked');
    }

    // Restore previously unlocked badges
    try {
      const saved = JSON.parse(localStorage.getItem('ngan_love_badges') || '{}');
      Object.keys(saved).forEach((k) => {
        if (saved[k]) unlockBadge(k);
      });
    } catch (e) {}

    // Listen to interactions
    const hugBtn = document.getElementById('u-hug-btn');
    if (hugBtn) hugBtn.addEventListener('pointerdown', () => unlockBadge('hug'));

    document.querySelectorAll('#u-tarot-grid .u-tarot-card').forEach((c) => {
      c.addEventListener('click', () => unlockBadge('tarot'));
    });

    document.querySelectorAll('#u-bingo-grid .u-bingo-cell').forEach((b) => {
      b.addEventListener('click', () => unlockBadge('bingo'));
    });

    // Subtle Tap-to-Bloom blossom on clicks/taps inside Happy Ending
    const endingCard = document.getElementById('happy-ending-card');
    if (endingCard) {
      const icons = ['🌸', '💚', '💖', '✨'];
      endingCard.addEventListener('pointerdown', (e) => {
        const span = document.createElement('span');
        span.className = 'u-tap-bloom';
        span.textContent = icons[Math.floor(Math.random() * icons.length)];
        span.style.left = `${e.clientX}px`;
        span.style.top = `${e.clientY}px`;
        document.body.appendChild(span);
        setTimeout(() => span.remove(), 880);
      });
    }
  }

  // ── 29. Auto Events Countdown & Soft Night Glow (Cycle 6) ──
  function initAutoEventsAndNightLamp() {
    function daysUntil(month, day) {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      let target = new Date(now.getFullYear(), month - 1, day);
      if (target < today) target = new Date(now.getFullYear() + 1, month - 1, day);
      const diff = Math.round((target - today) / 86400000);
      return diff === 0 ? 'Hôm nay 🎉' : `Còn ${diff} ngày`;
    }

    const annivEl = document.getElementById('u-cd-anniv');
    const nganEl = document.getElementById('u-cd-ngan');
    const dangEl = document.getElementById('u-cd-dang');
    if (annivEl) annivEl.textContent = daysUntil(10, 5);
    if (nganEl) nganEl.textContent = daysUntil(11, 23);
    if (dangEl) dangEl.textContent = daysUntil(9, 6);

    // Cycle 21: 1000-Day Milestone + Title Tap Heart Burst
    const m1000El = document.getElementById('u-cd-1000');
    if (m1000El) {
      const start = new Date('2024-10-05T00:00:00+07:00');
      const target1000 = new Date(start.getTime() + 1000 * 86400000);
      const remain = Math.ceil((target1000.getTime() - Date.now()) / 86400000);
      m1000El.textContent = remain > 0 ? `Còn ${remain} ngày` : 'Đã chạm mốc 🎉';
    }

    const clockTitle = document.querySelector('#ending-panel-clock h1');
    if (clockTitle) {
      clockTitle.addEventListener('click', () => {
        for (let i = 0; i < 10; i++) {
          const h = document.createElement('span');
          h.className = 'u-tap-bloom';
          h.textContent = i % 2 === 0 ? '💖' : '💚';
          h.style.left = `${20 + Math.random() * 60}vw`;
          h.style.top = `${25 + Math.random() * 35}vh`;
          document.body.appendChild(h);
          setTimeout(() => h.remove(), 900);
        }
      });
    }

    const lampBtn = document.getElementById('u-night-lamp-btn');
    function setLamp(on) {
      document.body.classList.toggle('u-night-lamp', on);
      if (lampBtn) {
        lampBtn.classList.toggle('active', on);
        lampBtn.textContent = on ? '🌙 Đèn Ngủ: Bật' : '🌙 Đèn Ngủ';
      }
    }

    const hour = new Date().getHours();
    if (hour >= 21 || hour < 5) {
      setLamp(true);
    }

    if (lampBtn) {
      lampBtn.addEventListener('click', () => {
        setLamp(!document.body.classList.contains('u-night-lamp'));
      });
    }
  }

  // ── 30. 1-Tap Ambient Sound Mixer (Web Audio API, 100% Offline-Ready) (Cycle 7) ──
  function initAmbientSoundMixer() {
    const btns = document.querySelectorAll('#u-ambient-mixer .u-mix-btn');
    if (btns.length === 0) return;

    let audioCtx = null;
    const activeNodes = {};

    function ensureCtx() {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }

    function createNoiseBuffer(ctx) {
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      return buffer;
    }

    function startTrack(type) {
      const ctx = ensureCtx();
      if (!ctx || activeNodes[type]) return;

      if (type === 'rain' || type === 'waves') {
        const src = ctx.createBufferSource();
        src.buffer = createNoiseBuffer(ctx);
        src.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = type === 'rain' ? 950 : 420;

        const gain = ctx.createGain();
        gain.gain.value = type === 'rain' ? 0.06 : 0.08;

        let lfo = null;
        if (type === 'waves') {
          lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = 0.14;
          lfoGain.gain.value = 0.05;
          lfo.connect(lfoGain);
          lfoGain.connect(gain.gain);
          lfo.start();
        }

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start();
        activeNodes[type] = { stop: () => { try { src.stop(); if (lfo) lfo.stop(); } catch (e) {} } };
      } else if (type === 'chime') {
        const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
        const interval = setInterval(() => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
          g.gain.setValueAtTime(0.04, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 1.45);
        }, 1800);
        activeNodes[type] = { stop: () => clearInterval(interval) };
      }
    }

    function stopTrack(type) {
      if (activeNodes[type]) {
        activeNodes[type].stop();
        delete activeNodes[type];
      }
    }

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-mix');
        if (!type) return;
        const isActive = btn.classList.toggle('active');
        if (isActive) startTrack(type);
        else stopTrack(type);
      });
    });
  }

  // ── 31. Night Reader Mode & Image Health Guard (Cycle 9) ──
  function initNightReaderAndImageGuard() {
    const readerBtn = document.getElementById('u-night-reader-btn');
    if (readerBtn) {
      readerBtn.addEventListener('click', () => {
        const active = document.body.classList.toggle('u-night-reader');
        readerBtn.classList.toggle('active', active);
        readerBtn.textContent = active ? '📖 Đọc Đêm: Bật' : '📖 Đọc Đêm';
      });
    }

    // Automatic graceful fallback for any broken image
    function attachFallback(img) {
      if (!img || img.dataset.guardAttached) return;
      img.dataset.guardAttached = '1';
      img.addEventListener('error', function onErr() {
        if (img.dataset.fallbackStep === '2') return;
        if (!img.dataset.fallbackStep) {
          img.dataset.fallbackStep = '1';
          img.src = 'assets/scene-01.png';
        } else {
          img.dataset.fallbackStep = '2';
          img.src = 'assets/icon.svg';
        }
      });
    }

    document.querySelectorAll('img').forEach(attachFallback);
    const imgObserver = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.tagName === 'IMG') attachFallback(node);
          else if (node.querySelectorAll) node.querySelectorAll('img').forEach(attachFallback);
        });
      });
    });
    imgObserver.observe(document.body, { childList: true, subtree: true });
  }

  // ── 32. 1-Tap Mood Check-in History (Cycle 10) ──
  function initMoodCheckinHistory() {
    const picks = document.querySelectorAll('#u-mood-checkin-pills .u-mood-pick');
    const replyEl = document.getElementById('u-mood-reply');
    const listEl = document.getElementById('u-mood-history-list');
    if (picks.length === 0 || !listEl) return;

    function loadHistory() {
      try {
        return JSON.parse(localStorage.getItem('ngan_mood_history') || '[]');
      } catch (e) {
        return [];
      }
    }

    function renderHistory() {
      const items = loadHistory();
      listEl.innerHTML = '';
      items.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'u-mood-log-item';
        const label = document.createElement('span');
        label.textContent = item.mood;
        const time = document.createElement('small');
        time.textContent = item.time;
        row.appendChild(label);
        row.appendChild(time);
        listEl.appendChild(row);
      });
    }

    renderHistory();

    picks.forEach((btn) => {
      btn.addEventListener('click', () => {
        picks.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mood = btn.getAttribute('data-mood') || '';
        const reply = btn.getAttribute('data-reply') || '';
        if (replyEl) replyEl.textContent = reply;

        const nowStr = new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
        const items = loadHistory();
        items.unshift({ mood, time: nowStr });
        if (items.length > 5) items.pop();
        try {
          localStorage.setItem('ngan_mood_history', JSON.stringify(items));
        } catch (e) {}
        renderHistory();

        fetch('/api/event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'mood_checkin', device: navigator.userAgent, details: { mood } })
        }).catch(() => {});
      });
    });
  }

  // ── 33. Love Units (Weeks/Months/Years) & Quick Share QR (Cycle 11) ──
  function initLoveUnitsAndShareQr() {
    const start = new Date('2024-10-05T00:00:00+07:00');
    const now = new Date();
    const diffDays = Math.max(0, Math.floor((now - start) / 86400000));

    const weeksEl = document.getElementById('u-unit-weeks');
    const monthsEl = document.getElementById('u-unit-months');
    const yearsEl = document.getElementById('u-unit-years');

    if (weeksEl) weeksEl.textContent = String(Math.floor(diffDays / 7));
    if (monthsEl) {
      const m = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
      monthsEl.textContent = String(Math.max(0, m));
    }
    if (yearsEl) yearsEl.textContent = (diffDays / 365.25).toFixed(1);

    const copyBtn = document.getElementById('u-copy-link-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            copyBtn.textContent = '✅ Đã sao chép link!';
            setTimeout(() => { copyBtn.textContent = '📋 Sao Chép Link Trang Web'; }, 2200);
          }).catch(() => {});
        }
      });
    }
  }

  // ── 34. 1-Tap Themed Love Notes (Cycle 12) ──
  function initThemedLoveNotes() {
    const btns = document.querySelectorAll('#u-topic-pills .u-topic-btn');
    const display = document.getElementById('u-topic-note-display');
    if (btns.length === 0 || !display) return;

    const bank = {
      night: [
        '🌙 Ngủ thật ngon nhé công chúa nón hồng! Ngày mai thức dậy lại có anh bên cạnh rồi 💚',
        '🌙 Đêm nay nhớ đắp chăn ấm, bỏ điện thoại xuống sớm và mơ đẹp về chuyến đi Phan Rí nha ✨'
      ],
      morning: [
        '☀️ Chào buổi sáng Khánh Ngân! Chúc em một ngày mới thật nhiều năng lượng và luôn mỉm cười 🌸',
        '☀️ Dậy uống một ngụm nước ấm rồi bắt đầu ngày mới thật rực rỡ nhé cô gái Nhân Mã 💖'
      ],
      cheer: [
        '💪 Mệt quá thì tựa vào vai anh một chút nha — mọi chuyện rồi sẽ ổn thôi vì luôn có Đăng ở đây 🫂',
        '💪 Em giỏi lắm rồi, đừng tự tạo áp lực cho mình nhé. Hôm nào rảnh anh chở đi ăn lẩu bù đắp! 🍲'
      ],
      sirius: [
        '🛵 Chiếc Sirius đen lúc nào cũng sẵn sàng đèo em bé mái râu tôm đi qua mọi con đường đầy gió 💚',
        '🛵 Chỉ cần em đội chiếc nón hồng pastel lên là mọi cung đường đều trở thành kỷ niệm đẹp 🌅'
      ]
    };

    const indices = { night: 0, morning: 0, cheer: 0, sirius: 0 };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.getAttribute('data-topic') || 'night';
        const list = bank[key] || bank.night;
        const idx = indices[key] % list.length;
        indices[key]++;
        display.textContent = list[idx];
      });
    });
  }

  // ── 35. 1-Tap Shooting Star Shower (Cycle 13) ──
  function initShootingStarShower() {
    const btn = document.getElementById('u-shooting-star-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      for (let i = 0; i < 14; i++) {
        setTimeout(() => {
          const star = document.createElement('div');
          star.className = 'u-shooting-star';
          star.style.left = `${30 + Math.random() * 75}vw`;
          star.style.top = `${Math.random() * 45}vh`;
          document.body.appendChild(star);
          setTimeout(() => star.remove(), 1200);
        }, i * 220);
      }
    });
  }

  // ── 36. 1-Tap 4-Season Memory Spotlight (Cycle 15) ──
  function initSeasonMemorySpotlight() {
    const btns = document.querySelectorAll('#u-season-pills .u-season-btn');
    const imgEl = document.getElementById('u-season-img');
    const textEl = document.getElementById('u-season-text');
    if (btns.length === 0 || !imgEl || !textEl) return;

    const seasons = {
      spring: {
        img: 'assets/images/pic5.png',
        text: '🌸 Mùa Xuân (03/2024): Những tin nhắn đầu tiên đầy háo hức mở ra hành trình của hai đứa.'
      },
      summer: {
        img: 'assets/images/pic2.png',
        text: '☀️ Mùa Hạ (07/2024): Lần đầu gặp mặt, em ngồi sau chiếc Sirius đen đi qua con đường rợp bóng dừa Phan Rí.'
      },
      autumn: {
        img: 'assets/images/pic1.png',
        text: '🍂 Mùa Thu (05/10/2024): Đêm tỏ tình định mệnh bên bờ kè biển — nơi mọi yêu thương chính thức bắt đầu.'
      },
      winter: {
        img: 'assets/scene-05.png',
        text: '❄️ Mùa Đông (23/11 & 24/12): Sinh nhật rực rỡ của em bé Nhân Mã và mùa Giáng Sinh ấm áp bên nhau.'
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.getAttribute('data-season') || 'spring';
        const data = seasons[key] || seasons.spring;
        imgEl.src = data.img;
        textEl.textContent = data.text;
      });
    });
  }

  // ── 37. Interactive Heartbeat 72 BPM Tap Surge (Cycle 16) ──
  function initInteractiveHeartbeat() {
    const box = document.getElementById('u-heartbeat-tap');
    const bpmText = document.getElementById('u-bpm-text');
    if (!box || !bpmText) return;

    let resetTimer = null;
    box.addEventListener('click', () => {
      box.classList.add('surge');
      const highBpm = 94 + Math.floor(Math.random() * 12);
      bpmText.innerHTML = `Nhịp tim của Anh: <strong>${highBpm} BPM</strong> (Vừa đập nhanh hơn vì Em chạm vào đó 💓)`;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        box.classList.remove('surge');
        bpmText.innerHTML = 'Nhịp tim của Anh: <strong>72 BPM</strong> (Chỉ đập vì Em • Chạm thử nha)';
      }, 3200);
    });
  }

  // ── 38. Quick 1-Tap Background Music Toggle (Cycle 18) ──
  function initQuickBgmToggle() {
    const btn = document.getElementById('u-quick-bgm-btn');
    const audio = document.getElementById('bg-music');
    if (!btn || !audio) return;

    function syncLabel() {
      const playing = !audio.paused;
      btn.classList.toggle('playing', playing);
      btn.textContent = playing ? '🎵 Nhạc: Bật' : '🎵 Nhạc: Tắt';
    }

    audio.addEventListener('play', syncLabel);
    audio.addEventListener('pause', syncLabel);
    syncLabel();

    btn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    });
  }

  // ── 39. Visit Counter & 1-Tap Back-to-Top (Cycle 19) ──
  function initVisitCounterAndBackTop() {
    const visitBadge = document.getElementById('u-visit-count-badge');
    if (visitBadge) {
      let count = 1;
      try {
        count = parseInt(localStorage.getItem('ngan_visit_count') || '0', 10) + 1;
        localStorage.setItem('ngan_visit_count', String(count));
      } catch (e) {}
      visitBadge.textContent = `🌸 Lần ghé thăm thứ ${count} của Khánh Ngân`;
    }

    const topBtn = document.getElementById('u-back-top-btn');
    const endingCard = document.getElementById('happy-ending-card');
    if (!topBtn) return;

    function toggleVisibility() {
      const winScroll = window.scrollY > 220;
      const cardScroll = endingCard && endingCard.scrollTop > 220;
      topBtn.classList.toggle('hidden', !(winScroll || cardScroll));
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    if (endingCard) endingCard.addEventListener('scroll', toggleVisibility, { passive: true });

    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (endingCard) endingCard.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── 40. 1-Tap Collage Lightbox (Cycle 20) ──
  function initCollageLightbox() {
    const items = Array.from(document.querySelectorAll('#u-collage-grid .u-collage-item'));
    const modal = document.getElementById('u-collage-lightbox');
    const imgEl = document.getElementById('u-lb-img');
    const capEl = document.getElementById('u-lb-caption');
    const closeBtn = document.getElementById('u-lb-close');
    const prevBtn = document.getElementById('u-lb-prev');
    const nextBtn = document.getElementById('u-lb-next');
    if (items.length === 0 || !modal || !imgEl || !capEl) return;

    let idx = 0;
    function show(i) {
      idx = (i + items.length) % items.length;
      const item = items[idx];
      const img = item.querySelector('img');
      imgEl.src = img ? img.src : 'assets/images/pic1.png';
      capEl.textContent = item.getAttribute('data-caption') || '';
      modal.classList.remove('hidden');
    }

    items.forEach((item, i) => {
      item.addEventListener('click', () => show(i));
    });

    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    if (prevBtn) prevBtn.addEventListener('click', () => show(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(idx + 1));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  }

  // ── 41. 1-Tap Ambient Falling FX (Cycle 22) ──
  function initAmbientFallingFx() {
    const btn = document.getElementById('u-falling-fx-btn');
    if (!btn) return;

    const modes = [
      { label: '🌸 Hoa Rơi', icon: '🌸' },
      { label: '💖 Tim Bay', icon: '💖' },
      { label: '✨ Đom Đốm', icon: '✨' },
      { label: '🍃 Tắt Rơi', icon: null }
    ];
    let modeIdx = 0;

    setInterval(() => {
      const activeIcon = modes[modeIdx].icon;
      if (!activeIcon) return;
      const drop = document.createElement('span');
      drop.className = 'u-ambient-drop';
      drop.textContent = activeIcon;
      drop.style.left = `${Math.random() * 96 + 2}vw`;
      drop.style.animationDuration = `${5 + Math.random() * 2.5}s`;
      document.body.appendChild(drop);
      setTimeout(() => drop.remove(), 7600);
    }, 1100);

    btn.addEventListener('click', () => {
      modeIdx = (modeIdx + 1) % modes.length;
      btn.textContent = modes[modeIdx].label;
    });
  }

  // ── 42. Weekend Date Countdown & Random Sweet Quote (Cycle 24) ──
  function initWeekendAndRandomSweet() {
    const weekendEl = document.getElementById('u-cd-weekend');
    if (weekendEl) {
      const now = new Date();
      const day = now.getDay(); // 0=Sun, 6=Sat
      if (day === 6 || day === 0) {
        weekendEl.textContent = 'Đang là cuối tuần rồi — Đi chơi thôi 🛵💖';
      } else {
        const daysLeft = 6 - day;
        weekendEl.textContent = `Còn ${daysLeft} ngày nữa tới Thứ 7 ✨`;
      }
    }

    const sweetBtn = document.getElementById('u-random-sweet-btn');
    const sweetBox = document.getElementById('u-random-sweet-box');
    if (sweetBtn && sweetBox) {
      const quotes = [
        '🌸 "Gặp được Khánh Ngân là điều may mắn nhất năm 2024 và mãi về sau của anh."',
        '🛵 "Chỉ cần em đội nón hồng ngồi sau xe, đi đâu cũng thấy bình yên."',
        '💚 "Xử Nữ có thể hay lo xa, nhưng yêu Nhân Mã thì chưa bao giờ do dự."',
        '💖 "Mỗi lần em cười là mọi mệt mỏi trong ngày của anh đều tan biến hết."',
        '✨ "1314 — Không chỉ là mật mã, mà là lời hứa đồng hành cùng em thật lâu."'
      ];
      sweetBtn.addEventListener('click', () => {
        const pick = quotes[Math.floor(Math.random() * quotes.length)];
        sweetBox.textContent = pick;
        sweetBox.classList.remove('hidden');
      });
    }
  }

  // ── 43. 5-Chapter Interactive Storybook (Cycle 25) ──
  function initStoryBookChapters() {
    const btns = document.querySelectorAll('#u-story-chap-pills .u-mini-pill');
    const body = document.getElementById('u-storybook-body');
    if (btns.length === 0 || !body) return;

    const chapters = [
      {
        title: 'Chương 1: Những Tin Nhắn Đầu Tiên (Tháng 03/2024)',
        text: 'Lúc mới quen, cả hai đứa còn rụt rè lắm — nhắn một câu thôi cũng phải đọc đi đọc lại cả chục lần rồi mới dám bấm gửi. Vậy mà chẳng hiểu sao câu chuyện cứ dài ra mãi từ tối đến tận khuya, để rồi từ lúc nào không hay, việc chờ tin nhắn của Ngân đã trở thành thói quen ngọt ngào nhất mỗi ngày của anh.'
      },
      {
        title: 'Chương 2: Chiều Phan Rí & Chiếc Sirius Đen (Tháng 07/2024)',
        text: 'Lần đầu tiên gặp mặt ngoài đời thật, tim anh đập nhanh đến mức chỉ sợ em nghe thấy. Em ngồi phía sau chiếc Sirius đen, hai đứa chạy chầm chậm qua mấy con đường làng rợp bóng dừa Phan Rí Cửa — ngại ngùng mà ấm áp đến lạ kỳ.'
      },
      {
        title: 'Chương 3: Đêm Bờ Kè Biển & Mã Khóa 1314 (05/10/2024)',
        text: 'Dưới bầu trời đêm đầy sao và tiếng sóng biển rì rào, anh lấy hết can đảm nắm chặt tay em, trao chiếc ví canvas có mã QR trái tim cùng móc khóa Nick và Judy. Khoảnh khắc em gật đầu đồng ý, cả thế giới như bừng sáng trong tim anh.'
      },
      {
        title: 'Chương 4: Những Ngày Thử Thách & Đêm Hàn Gắn (27/06/2026)',
        text: 'Tụi mình từng có những lúc giận hờn, từng có lúc anh vụng về làm em buồn đến mức tưởng chừng lạc mất nhau. Đêm 27/06 hôm ấy, anh ngồi viết từng dòng thật lòng nhất — cảm ơn Ngân vì vẫn mở lòng, tha thứ và cho tụi mình cơ hội bước tiếp.'
      },
      {
        title: 'Chương 5: Hành Trình Phía Trước — Tất Cả Dành Cho Em',
        text: 'Trang web này không chỉ dừng lại ở một ngày kỷ niệm nào, mà là cuốn nhật ký sống để anh tiếp tục viết thêm thật nhiều chuyến đi, nhiều bữa lẩu cay, nhiều cái ôm và những năm tháng bình yên bên Nguyễn Mỹ Khánh Ngân.'
      }
    ];

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const i = parseInt(btn.getAttribute('data-sch') || '0', 10);
        const ch = chapters[i] || chapters[0];
        body.innerHTML = `<h4>${ch.title}</h4><p>${ch.text}</p>`;
      });
    });

    // Cycle 28: Voice-Over Narration for Storybook Chapter
    const speakBtn = document.getElementById('u-storybook-speak-btn');
    const bgMusic = document.getElementById('bg-music');
    if (speakBtn && ('speechSynthesis' in window)) {
      let speaking = false;
      function stopSpeak() {
        window.speechSynthesis.cancel();
        speaking = false;
        speakBtn.textContent = '🔊 Nghe Chương Này';
        if (bgMusic) bgMusic.volume = 0.7;
      }
      speakBtn.addEventListener('click', () => {
        if (speaking) { stopSpeak(); return; }
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(body.innerText.replace(/\s+/g, ' ').trim());
        u.lang = 'vi-VN';
        u.rate = 0.94;
        if (bgMusic) bgMusic.volume = 0.2;
        speaking = true;
        speakBtn.textContent = '⏹️ Dừng Đọc';
        u.onend = stopSpeak;
        u.onerror = stopSpeak;
        window.speechSynthesis.speak(u);
      });
    } else if (speakBtn) {
      speakBtn.style.display = 'none';
    }
  }

  // ── 44. 20 Everyday Stories of Đăng & Ngân (Cycle 26) ──
  function initTwentyEverydayStories() {
    const titleEl = document.getElementById('u-story20-title');
    const textEl = document.getElementById('u-story20-text');
    const counterEl = document.getElementById('u-story20-counter');
    const prevBtn = document.getElementById('u-story20-prev');
    const nextBtn = document.getElementById('u-story20-next');
    const randBtn = document.getElementById('u-story20-rand');
    if (!titleEl || !textEl || !counterEl) return;

    const stories = [
      ['1. Cây Kẹo Mút Vị Dâu & 3 Phút Trễ Hẹn', 'Hôm đó anh chạy vội tới điểm hẹn trễ mất 3 phút 24 giây, vừa thấy em chu môi dỗi là móc ngay cây kẹo mút dâu giấu sẵn ra dỗ dành.'],
      ['2. Chiếc Nón Bảo Hiểm Hồng Pastel', 'Lần nào em bước lên xe, việc đầu tiên anh làm cũng là tự tay cài quai chiếc nón hồng cho thật vừa vặn rồi mới nổ máy.'],
      ['3. Hai Lọn Tóc Râu Tôm Bay Trong Gió', 'Nhìn qua gương chiếu hậu thấy hai lọn tóc râu tôm của em bay lất phất dưới nắng chiều Phan Rí, tự nhiên thấy đời bình yên lạ.'],
      ['4. Câu Thần Chú "Em Ăn Gì Cũng Được"', 'Mỗi lần hỏi ăn gì em đều bảo ăn gì cũng được, làm chàng trai Xử Nữ phải vắt óc đoán ý rồi cuối cùng vẫn tấp vào quán lẩu cay em mê.'],
      ['5. Nồi Lẩu Bò Cay Đỏ Cả Mũi', 'Em vừa húp sùm sụp vừa chấm khăn giấy vì cay, còn anh vừa thổi nguội vừa trêu mặt em đỏ như trái cà chua.'],
      ['6. Cú Lừa Xe Hụt Xăng & Bó Hoa Hồng', 'Giả vờ tấp xe vào lề bảo hết xăng để em lo lắng, rồi bất ngờ mở cốp lấy ra bó hoa hồng phấn khổng lồ tặng công chúa.'],
      ['7. Bốn Khung Ảnh Photobooth Tai Thỏ', 'Hai đứa chen nhau trong buồng chụp ảnh Hàn Quốc, đeo kính trái tim to đùng rồi làm đủ kiểu mặt ngố kẹp vào ốp lưng.'],
      ['8. Vệt Kem Dâu Trên Chóp Mũi', 'Sau khi em nhắm mắt ước điều ước sinh nhật, anh lẹ tay quẹt một chấm kem trắng lên chóp mũi để rồi bị em rượt khắp tiệm bánh.'],
      ['9. Con Đường Làng Rợp Bóng Dừa', 'Những buổi chiều chạy tà tà trên chiếc Sirius đen qua hàng dừa mát rượi, chẳng cần nói gì nhiều chỉ cần có em ngồi sau là đủ.'],
      ['10. Ánh Đèn Vàng Trước Hiên Nhà', 'Đưa em về tới cửa tiệm tạp hóa của ba, hai đứa đứng dưới ánh đèn đường vàng nhạt ôm tạm biệt mãi chẳng nỡ rời.'],
      ['11. Bộ Đồ Ngủ & Bàn Tròn Nhỏ', 'Cảnh em lễ phép thưa ba rồi vào nhà thay đồ thoải mái, bất ngờ phát hiện hộp quà anh đặt ngay ngắn trên bàn tròn.'],
      ['12. Móc Khóa Nick & Judy', 'Cặp đôi cáo Nick và thỏ Judy gắn trên chiếc ví canvas — giống hệt hai đứa mình, một người hay trêu và một người siêu đáng yêu.'],
      ['13. Mã QR Trái Tim Trong Chiếc Ví', 'Khoảnh khắc em quét mã QR giấu trong chiếc ví để mở ra thế giới nhỏ anh tự tay làm tặng riêng em.'],
      ['14. Tiếng Sóng Bờ Kè Biển 05/10/2024', 'Đêm bờ kè Phan Rí lộng gió, tiếng sóng biển hòa cùng nhịp tim hồi hộp khi anh lấy hết dũng khí nói lời yêu em.'],
      ['15. Những Cuộc Trò Chuyện Lúc 2 Giờ Sáng', 'Khi cả thành phố đã ngủ yên, hai đứa vẫn nhắn tin kể cho nhau nghe đủ thứ chuyện trên trời dưới biển không biết chán.'],
      ['16. Mùa Giáng Sinh Đầu Tiên 24/12', 'Trời cuối năm se se lạnh nhưng chỉ cần gửi cho nhau một lời chúc ấm áp là thấy cả mùa đông như nắng lên.'],
      ['17. Bức Thư Đêm 27/06/2026', 'Đêm anh ngồi viết từng chữ bằng tất cả sự chân thành và hối lỗi để giữ lại điều quý giá nhất đời mình — là Khánh Ngân.'],
      ['18. Khoảnh Khắc Em Tha Thứ & Ở Lại', 'Dù anh từng vụng về làm em buồn, cảm ơn em vì vẫn dịu dàng mở lòng và cho tụi mình cơ hội viết tiếp câu chuyện này.'],
      ['19. Bữa Ăn No Căng Bụng Cùng Nhau', 'Người luôn lo anh đói, luôn chia sẻ mọi món ngon không giấu giếm điều gì — chỉ có thể là cô gái Nhân Mã của anh.'],
      ['20. Lời Hứa 1314 Cho Mãi Về Sau', 'Không chỉ là một con số mật mã, 1314 là lời hứa anh sẽ luôn trân trọng, che chở và đồng hành cùng Khánh Ngân thật lâu.']
    ];

    let idx = 0;
    function render(i) {
      idx = (i + stories.length) % stories.length;
      titleEl.textContent = stories[idx][0];
      textEl.textContent = stories[idx][1];
      counterEl.textContent = `Chuyện ${idx + 1} / ${stories.length}`;
    }

    if (prevBtn) prevBtn.addEventListener('click', () => render(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => render(idx + 1));
    if (randBtn) randBtn.addEventListener('click', () => render(Math.floor(Math.random() * stories.length)));
  }

  // ── 45. 10 Reasons Why I Love Khánh Ngân (Cycle 27) ──
  function initTenReasonsCards() {
    const grid = document.getElementById('u-reasons10-grid');
    const allBtn = document.getElementById('u-reasons-all-btn');
    if (!grid) return;

    const reasons = [
      '1. Vì nụ cười rạng rỡ của em luôn làm bừng sáng cả ngày dài của anh 🌸',
      '2. Vì hai lọn tóc râu tôm bay trong gió mỗi lần ngồi sau chiếc Sirius đen 🛵',
      '3. Vì em luôn lễ phép, ngoan hiền và thương gia đình mình 🏡',
      '4. Vì em biết chia sẻ mọi niềm vui nỗi buồn mà không giấu anh điều gì 💬',
      '5. Vì những lúc em chu môi dỗi hờn nhìn đáng yêu không chịu nổi 🥺',
      '6. Vì em luôn lo anh đói, luôn nhường anh những miếng ngon nhất 🍲',
      '7. Vì cái ôm ấm áp dưới ánh đèn đường trước hiên nhà khiến anh chẳng muốn về 🫂',
      '8. Vì em vẫn chọn ở lại và tha thứ cho những lúc anh vụng về 💚',
      '9. Vì sự phóng khoáng, chân thành của cô gái Nhân Mã bù trừ hoàn hảo cho Xử Nữ ♐♍',
      '10. Vì đơn giản em là Nguyễn Mỹ Khánh Ngân — người duy nhất anh muốn thương 💖'
    ];

    reasons.forEach((text, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'u-reason-card';
      btn.textContent = `💌 Lý do #${i + 1} (Chạm để mở)`;
      btn.addEventListener('click', () => {
        btn.classList.add('revealed');
        btn.textContent = text;
      });
      grid.appendChild(btn);
    });

    if (allBtn) {
      allBtn.addEventListener('click', () => {
        grid.querySelectorAll('.u-reason-card').forEach((btn, i) => {
          btn.classList.add('revealed');
          btn.textContent = reasons[i];
        });
      });
    }
  }

  // ── 46. Future Trips 1-Tap Story (Cycle 29) ──
  function initFutureTripsStory() {
    const btns = document.querySelectorAll('#u-trip-pills .u-mini-pill');
    const box = document.getElementById('u-trip-story-box');
    if (btns.length === 0 || !box) return;

    const trips = {
      dalat: {
        title: '🌲 Đà Lạt Mờ Sương Cùng Em',
        text: 'Sáng sớm anh chở em đi săn mây, trưa ghé quán lẩu gà lá é ấm sực, tối nắm tay đi dạo chợ đêm ăn bánh tráng nướng và uống sữa đậu nành nóng hổi 🧣🍓'
      },
      phuquoc: {
        title: '🏝️ Hoàng Hôn Biển Xanh Phú Quốc',
        text: 'Hai đứa cùng đi bộ dọc bãi cát trắng ngắm mặt trời lặn, chụp thật nhiều ảnh kỷ niệm rồi tối ngồi nghe sóng vỗ như đêm bờ kè Phan Rí 🌊🌅'
      },
      hoian: {
        title: '🏮 Đêm Đèn Lồng Phố Cổ Hội An',
        text: 'Thả đèn hoa đăng trên sông Hoài ước cho tình cảm Đăng & Ngân mãi bình an, rồi cùng em ăn cao lầu và dạo quanh những con hẻm vàng ươm 🏮✨'
      },
      hanoi: {
        title: '🍂 Mùa Thu Hà Nội Ngọt Ngào',
        text: 'Dắt tay em đi qua những con đường ngập lá vàng, ăn kem Tràng Tiền giữa tiết trời se lạnh và ghi lại thêm một trang nhật ký thật đẹp của đôi ta 🍂💖'
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.getAttribute('data-trip') || 'dalat';
        const data = trips[key] || trips.dalat;
        box.innerHTML = `<strong>${data.title}</strong><p>${data.text}</p>`;
      });
    });
  }


  // ── 47. 7-Day Weekday Messages (Cycle 30) ──
  function initWeekdayMessages() {
    const btns = document.querySelectorAll('#u-weekday-pills .u-mini-pill');
    const msgEl = document.getElementById('u-weekday-msg');
    if (btns.length === 0 || !msgEl) return;

    const msgs = {
      1: '🌸 Thứ Hai: Khởi đầu tuần mới thật nhẹ nhàng nhé công chúa nón hồng! Đừng quên uống nước và cười thật tươi nha 💚',
      2: '🧋 Thứ Ba: Nếu hôm nay hơi bận một chút thì nhớ là cuối tuần vẫn có anh chờ chở đi uống trà sữa đó!',
      3: '✨ Thứ Tư: Đã đi được nửa tuần rồi nè — cố lên em bé Nhân Mã giỏi giang của anh 💖',
      4: '🛵 Thứ Năm: Chỉ còn một chút nữa thôi là tới cuối tuần được ngồi sau chiếc Sirius đen hóng gió rồi!',
      5: '🎉 Thứ Sáu: Hôm nay hoàn thành mọi việc thật gọn để tối nay mình thảnh thơi trò chuyện thật lâu nhé 💬',
      6: '🌊 Thứ Bảy: Ngày cuối tuần tuyệt vời nhất — sẵn sàng đi ăn lẩu cay và dạo bờ kè Phan Rí cùng anh chưa nào?',
      0: '🫂 Chủ Nhật: Một ngày thật bình yên để nghỉ ngơi, nạp đầy năng lượng và ôm nhau thật ấm áp nha em!'
    };

    function selectDay(d) {
      btns.forEach((b) => b.classList.toggle('active', parseInt(b.getAttribute('data-wday') || '-1', 10) === d));
      msgEl.textContent = msgs[d] || msgs[1];
    }

    selectDay(new Date().getDay());
    btns.forEach((b) => {
      b.addEventListener('click', () => selectDay(parseInt(b.getAttribute('data-wday') || '1', 10)));
    });
  }

  // ── 48. Couple Lore Dictionary (Cycle 31) ──
  function initLoreDictionary() {
    const btns = document.querySelectorAll('#u-lore-pills .u-mini-pill');
    const box = document.getElementById('u-lore-meaning');
    if (btns.length === 0 || !box) return;

    const dict = {
      '0510': {
        title: '📅 05/10/2024 — Cột Mốc Định Mệnh:',
        text: 'Đêm bờ kè biển Phan Rí Cửa nơi anh lấy hết dũng khí ngỏ lời và nhận được tiếng "Yêu anh" ngọt ngào nhất đời mình.'
      },
      '1314': {
        title: '🔐 1314 — Một Đời Một Kiếp:',
        text: 'Không chỉ là mã PIN mở khóa trang web này, 1314 là lời hứa anh sẽ luôn trân trọng, che chở và đồng hành cùng Khánh Ngân thật lâu.'
      },
      sirius: {
        title: '🛵 Chiếc Sirius Đen:',
        text: 'Người bạn đồng hành chở hai đứa qua từng con đường làng rợp bóng dừa Phan Rí, từ những buổi chiều đi ăn lẩu cay tới lúc đưa em về hiên nhà.'
      },
      nonhong: {
        title: '🪖 Chiếc Nón Bảo Hiểm Hồng Pastel:',
        text: 'Chiếc nón dành riêng cho cô công chúa của anh — lần nào lên xe anh cũng tự tay cài quai cho em thật vừa vặn.'
      },
      rautom: {
        title: '🌸 Hai Lọn Tóc Râu Tôm:',
        text: 'Nét đáng yêu độc quyền của Khánh Ngân mỗi khi gió biển thổi nhẹ, làm anh nhìn qua gương chiếu hậu chỉ biết mỉm cười.'
      },
      nickjudy: {
        title: '🦊🐰 Móc Khóa Nick & Judy:',
        text: 'Món quà nhỏ gắn trên chiếc ví canvas đựng mã QR trái tim — giống hệt hai đứa mình, một người hay trêu và một người siêu đáng yêu.'
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.getAttribute('data-lore') || '0510';
        const data = dict[key] || dict['0510'];
        box.innerHTML = `<strong>${data.title}</strong><p>${data.text}</p>`;
      });
    });
  }


  // ── 49. Behind The Scenes Story (Cycle 33) ──
  function initBehindTheScenesStory() {
    const btns = document.querySelectorAll('#u-bts-pills .u-mini-pill');
    const box = document.getElementById('u-bts-story');
    if (btns.length === 0 || !box) return;

    const bts = {
      why: {
        title: '💌 Vì sao anh lại tự làm cả một trang web cho Ngân?',
        text: 'Vì tin nhắn rồi cũng sẽ trôi đi, còn một thế giới nhỏ nằm trên web thì bất cứ lúc nào em nhớ anh hay thấy mệt mỏi, chỉ cần mở ra chạm nhẹ là mọi kỷ niệm đều ở đây chờ em 🌸'
      },
      pin: {
        title: '🔐 Tại sao mật mã luôn là 1314 và 0510?',
        text: '05/10/2024 là ngày bắt đầu chính thức của tụi mình, còn 1314 là lời hứa một đời một kiếp — anh giữ cả hai như hai chiếc chìa khóa trái tim của riêng hai đứa 💚'
      },
      color: {
        title: '🎨 Hai gam màu Hồng Pastel & Xanh Mint',
        text: 'Hồng pastel là chiếc nón bảo hiểm dịu dàng của Khánh Ngân, còn xanh mint là màu của chàng trai Xử Nữ luôn lặng lẽ ở bên che chở cho em 🪖🛵'
      },
      agy: {
        title: '🤖 Người bạn đồng hành Antigravity',
        text: 'Anh cùng trợ lý Antigravity đã tỉ mỉ ghép từng câu chuyện, từng bức ảnh và thiết kế mọi nút bấm chỉ cần chạm để Ngân trải nghiệm dễ dàng và vui nhất ✨'
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.getAttribute('data-bts') || 'why';
        const data = bts[key] || bts.why;
        box.innerHTML = `<strong>${data.title}</strong><p>${data.text}</p>`;
      });
    });
  }


  // ── 50. 6 Daily Virgo Promises (Cycle 34) ──
  function initVirgoPromises() {
    document.querySelectorAll('#u-vp-grid .u-vp-card').forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('sealed');
      });
    });
  }

  // ── 51. Couple Foodie Memories (Cycle 35) ──
  function initFoodieMemories() {
    const btns = document.querySelectorAll('#u-food-pills .u-mini-pill');
    const box = document.getElementById('u-food-story');
    if (btns.length === 0 || !box) return;

    const foods = {
      hotpot: {
        title: '🍲 Nồi Lẩu Bò Cay Cháy Lưỡi',
        text: 'Mỗi lần hỏi "Em ăn gì?" đều là "Ăn gì cũng được", vậy mà hễ tấp vào quán lẩu cay là cô bé Nhân Mã lại ăn ngon lành đến đỏ cả mũi, đáng yêu hết nấc!'
      },
      milktea: {
        title: '🧋 Ly Trà Sữa Full Topping Dỗ Dỗi',
        text: 'Vũ khí bí mật mỗi lần Ngân hơi dỗi nhẹ: chỉ cần một ly trà sữa ngọt ngào kèm nụ cười làm hòa của chàng trai Sirius là hết giận ngay!'
      },
      cake: {
        title: '🍓 Chiếc Bánh Kem Dâu & Vệt Kem Trên Mũi',
        text: 'Kỷ niệm sinh nhật tuổi 19 ngọt lịm với 19 ngọn nến lung linh và trò quẹt kem lên mũi nhau cười rộn ràng cả góc tiệm bánh.'
      },
      snails: {
        title: '🐚 Đĩa Ốc Cay Bờ Biển Phan Rí',
        text: 'Ngồi vừa thổi vừa ăn đĩa ốc nóng hổi giữa gió biển mát rượi, kể cho nhau nghe đủ thứ chuyện trên đời chẳng biết chán.'
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.getAttribute('data-food') || 'hotpot';
        const data = foods[key] || foods.hotpot;
        box.innerHTML = `<strong>${data.title}</strong><p>${data.text}</p>`;
      });
    });
  }


  // ── 52. Profile Card Tap Whispers (Cycle 36) ──
  function initProfileWhispers() {
    const dangCard = document.getElementById('u-profile-dang-card');
    const nganCard = document.getElementById('u-profile-ngan-card');
    const whisper = document.getElementById('u-profile-whisper');
    if (!whisper) return;

    if (dangCard) {
      dangCard.addEventListener('click', () => {
        whisper.textContent = '♍ Khánh Đăng: "Chàng trai Xử Nữ này có thể ít nói, nhưng lúc nào cũng âm thầm giữ trọn tình yêu và sự che chở cho em." 💚';
        whisper.classList.remove('hidden');
      });
    }
    if (nganCard) {
      nganCard.addEventListener('click', () => {
        whisper.textContent = '♐ Khánh Ngân: "Cô gái Nhân Mã mang đến ánh nắng, nụ cười và những điều ngọt ngào nhất trong cuộc đời anh." 🌸';
        whisper.classList.remove('hidden');
      });
    }
  }

  // ── 53. Songs Memory Stories (Cycle 38) ──
  function initSongsMemoryStories() {
    const btns = document.querySelectorAll('#u-song-story-pills .u-mini-pill');
    const box = document.getElementById('u-song-story-body');
    if (btns.length === 0 || !box) return;

    const songs = {
      akdkd: {
        title: '🎵 Anh Không Đi Khỏi Đây — Openverse By Dally',
        text: 'Bài hát mang trọn tâm trạng của những đêm thức khuya, dù từng lo sợ mất nhau nhưng sau cùng vẫn chọn ở lại nắm chặt tay Khánh Ngân.'
      },
      nnca: {
        title: '💖 Nơi Này Có Anh — Sơn Tùng M-TP',
        text: 'Giai điệu quen thuộc mỗi khi anh muốn nói với em rằng: dù đi đâu hay làm gì, phía sau lưng em luôn có anh che chở.'
      },
      tehn: {
        title: '🍓 Thích Em Hơi Nhiều — Hoàng Dũng',
        text: 'Đúng với cảm giác những ngày đầu mới quen 03/2024 — chỉ từ vài câu nhắn tin vu vơ mà lại thương em nhiều đến thế.'
      },
      nil: {
        title: '🌊 Người Im Lặng Gặp Người Hay Nói — HIEUTHUHAI',
        text: 'Giống hệt cặp đôi Xử Nữ ít nói gặp cô nàng Nhân Mã hay kể chuyện đáng yêu — hai mảnh ghép đối lập mà lại vừa vặn lạ thường.'
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.getAttribute('data-sstory') || 'akdkd';
        const data = songs[key] || songs.akdkd;
        box.innerHTML = `<strong>${data.title}</strong><p>${data.text}</p>`;
      });
    });
  }


  // ── 54. 4-Season Wishes 1-Tap Glow (Cycle 39) ──
  function initSeasonWishes() {
    document.querySelectorAll('#u-sw-grid .u-vp-card').forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('sealed');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUnifiedSpaces);
  } else {
    initUnifiedSpaces();
  }
})();
