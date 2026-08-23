/* =========================================================
   GOTHAM BIRTHDAY — SCRIPT.JS
   Handles: page transitions, rain generation, lightning flashes,
   music toggle, gallery lightbox, mission dossier flip cards,
   final mystery-box surprise + confetti, and replay.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Generate rain drops ---------- */
  const rain = document.getElementById('rain');
  const DROP_COUNT = 70;
  for (let i = 0; i < DROP_COUNT; i++) {
    const drop = document.createElement('span');
    drop.style.left = Math.random() * 100 + '%';
    drop.style.animationDuration = (0.6 + Math.random() * 0.8) + 's';
    drop.style.animationDelay = (Math.random() * 2) + 's';
    drop.style.opacity = 0.2 + Math.random() * 0.5;
    rain.appendChild(drop);
  }

  /* ---------- Random ambient lightning flashes ---------- */
  const flashEl = document.getElementById('lightningFlash');
  function scheduleFlash() {
    const delay = 6000 + Math.random() * 12000;
    setTimeout(() => {
      flashEl.classList.remove('flash');
      // force reflow so animation restarts
      void flashEl.offsetWidth;
      flashEl.classList.add('flash');
      scheduleFlash();
    }, delay);
  }
  scheduleFlash();

  /* ---------- Screen navigation ---------- */
  const screens = {
    origin: document.getElementById('screen-origin'),
    access: document.getElementById('screen-access'),
        cake: document.getElementById('screen-cake'),
    hero: document.getElementById('screen-hero'),
    memories: document.getElementById('screen-memories'),
    missions: document.getElementById('screen-missions'),
    surprise: document.getElementById('screen-surprise'),
    final: document.getElementById('screen-final'),
  };

  function goToScreen(key, opts = {}) {
    Object.values(screens).forEach(s => {
      s.classList.remove('active', 'reveal');
    });
    const target = screens[key];
    target.classList.add('active');
    // trigger reveal animation on next frame
    requestAnimationFrame(() => target.classList.add('reveal'));
    if (!opts.skipScroll) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Play the fade-in animation on the very first screen too, instead of
  // leaving it to rely solely on the CSS opacity:1 fallback. Skip the
  // scroll-into-view here since we're already at the top of the page.
  goToScreen('origin', { skipScroll: true });

  /* ---------- Origin story: cinematic scene sequencer ----------
     Scenes 1–5 auto-advance on a timer. Scene 6 (the baby photo
     reveal) waits for the visitor to tap "CONTINUE THE MISSION".
  ---------------------------------------------------------------- */
  const originScenes = Array.from(document.querySelectorAll('#originStage .origin-scene'));
  // Roughly how long each scene stays on screen before advancing to
  // the next one. Tweak these (in milliseconds) to slow down or
  // speed up the story.
  const originSceneDurations = [7000, 7000, 7000, 7000, 7000];


  function showOriginScene(index) {
    originScenes.forEach(s => s.classList.remove('active'));
    const scene = originScenes[index];
    if (!scene) return;
    scene.classList.add('active');
    // Dramatic lightning flash right as "THE BATMAN WAS BORN" appears.
    if (scene.dataset.scene === '4') {
      flashEl.classList.remove('flash');
      void flashEl.offsetWidth;
      flashEl.classList.add('flash');
    }
  }

  function playOriginSequence(i = 0) {
    showOriginScene(i);
    if (i < originSceneDurations.length) {
      setTimeout(() => playOriginSequence(i + 1), originSceneDurations[i]);
    }
    // After the last duration elapses we land on scene index 5
    // (the 6th scene) and simply stop — it waits for the button.
  }

  if (originScenes.length) {
    playOriginSequence(0);
  }

  const continueMissionBtn = document.getElementById('continueMissionBtn');
  if (continueMissionBtn) {
    continueMissionBtn.addEventListener('click', () => {
      goToScreen('access');
    });
  }

  /* ---------- Page 1 -> Page 2 ---------- */
  const enterBtn = document.getElementById('enterBtn');
  const musicToggle = document.getElementById('musicToggle');
       enterBtn.addEventListener('click', () => {
    flashEl.classList.remove('flash');
    void flashEl.offsetWidth;
    flashEl.classList.add('flash');
    setTimeout(() => { goToScreen('cake'); playCakeSlide(); }, 350);
  });

    /* ---------- New slide: cake countdown ---------- */
  function playCakeSlide() {
    const countdownEl = document.getElementById('cakeCountdown');
    const cakeWrap = document.getElementById('cakeWrap');
    const flame = document.getElementById('candleFlame');
    const balloonLayer = document.getElementById('balloonLayer');

        const sfxBalloon = document.getElementById('sfxBalloon');
    const sfxCake = document.getElementById('sfxCake');
    const sfxBlow = document.getElementById('sfxBlow');
    sfxBalloon.currentTime = 0;
    sfxBalloon.play().catch(() => {});
    balloonLayer.innerHTML = '';
    const balloonColors = ['#f2c14e', '#8a1f2b', '#c9cbd6', '#b8912f'];
    for (let i = 0; i < 10; i++) {
      const b = document.createElement('div');
      b.className = 'balloon';
      b.style.left = Math.random() * 90 + '%';
      b.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
      b.style.animationDuration = (5 + Math.random() * 3) + 's';
      b.style.animationDelay = (Math.random() * 1.2) + 's';
      balloonLayer.appendChild(b);
    }

    cakeWrap.classList.add('hidden');
    flame.classList.remove('out');
            cakeWrap.classList.remove('hidden');
        sfxCake.currentTime = 0;
        sfxCake.play().catch(() => {});
    countdownEl.textContent = '3';

    let count = 3;
    const countdownTimer = setInterval(() => {
      count--;
      if (count > 0) {
        countdownEl.textContent = String(count);
      } else {
        clearInterval(countdownTimer);
        countdownEl.classList.add('hidden');
        cakeWrap.classList.remove('hidden');
      }
    }, 800);

        const candleHitArea = flame.closest('.candle');
    candleHitArea.style.cursor = 'pointer';
    candleHitArea.addEventListener('click', () => {
      if (flame.classList.contains('out')) return;
            flame.classList.add('out');
      sfxBlow.currentTime = 0;
      sfxBlow.play().catch(() => {});
      setTimeout(() => goToScreen('hero'), 900);
    }, { once: true });
  }

    /* ---------- New slide: cake countdown ---------- */
  function playCakeSlide() {
    const countdownEl = document.getElementById('cakeCountdown');
    const cakeWrap = document.getElementById('cakeWrap');
    const flame = document.getElementById('candleFlame');
    const balloonLayer = document.getElementById('balloonLayer');

    balloonLayer.innerHTML = '';
    const balloonColors = ['#f2c14e', '#8a1f2b', '#c9cbd6', '#b8912f'];
    for (let i = 0; i < 10; i++) {
      const b = document.createElement('div');
      b.className = 'balloon';
      b.style.left = Math.random() * 90 + '%';
      b.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
      b.style.animationDuration = (5 + Math.random() * 3) + 's';
      b.style.animationDelay = (Math.random() * 1.2) + 's';
      balloonLayer.appendChild(b);
    }

    cakeWrap.classList.add('hidden');
    flame.classList.remove('out');
    countdownEl.classList.remove('hidden');
    countdownEl.textContent = '3';

    let count = 3;
    const countdownTimer = setInterval(() => {
      count--;
      if (count > 0) {
        countdownEl.textContent = String(count);
      } else {
        clearInterval(countdownTimer);
        countdownEl.classList.add('hidden');
        cakeWrap.classList.remove('hidden');
      }
    }, 800);

    const candleHitArea = flame.closest('.candle');
candleHitArea.style.cursor = 'pointer';
candleHitArea.addEventListener('click', () => {
      if (flame.classList.contains('out')) return;
      flame.classList.add('out');
      setTimeout(() => goToScreen('hero'), 900);
    }, { once: true });
  }

  /* ---------- Page 2 -> Page 3 ---------- */
  document.getElementById('beginMissionBtn').addEventListener('click', () => {
    goToScreen('memories');
  });

  /* ---------- Background music toggle ----------
     EDIT: point #bgMusic's <source src> in index.html to your
     own audio file. If no file is provided, this simply does
     nothing harmful — the play() call fails silently.
  ---------------------------------------------------------- */
  const bgMusic = document.getElementById('bgMusic');
  const musicIcon = document.getElementById('musicIcon');
  let musicPlaying = false;
  musicToggle.addEventListener('click', () => {
    if (!musicPlaying) {
      bgMusic.play().then(() => {
        musicPlaying = true;
        musicIcon.textContent = '🔊';
      }).catch(() => {
        // No audio file supplied yet — fail silently.
        musicIcon.textContent = '🔇';
      });
    } else {
      bgMusic.pause();
      musicPlaying = false;
      musicIcon.textContent = '🔇';
    }
  });

  /* ---------- Polaroid tilt + lightbox ---------- */
  const polaroids = document.querySelectorAll('.polaroid');
  polaroids.forEach(p => {
    const tilt = p.getAttribute('data-tilt') || 0;
    p.style.setProperty('--tilt', tilt);
    p.addEventListener('click', () => {
      const img = p.querySelector('img');
      const caption = p.querySelector('figcaption').textContent;
      openLightbox(img.src, img.alt, caption);
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ---------- Auto-advance from memories to missions ----------
     A small "continue" nudge: after scrolling to the bottom of the
     gallery, users can proceed manually. To keep things simple and
     robust, we let scroll/anchor navigation carry them naturally,
     but also allow direct navigation via mission cards section.
  ---------------------------------------------------------------- */

  /* ---------- Mission dossiers flip ---------- */
  const dossiers = document.querySelectorAll('.dossier');
  dossiers.forEach(d => {
    d.addEventListener('click', () => {
      d.classList.toggle('open');
    });
  });

  /* ---------- Mystery box -> final letter + confetti ---------- */
  const mysteryBox = document.getElementById('mysteryBox');
  const finalLetter = document.getElementById('finalLetter');
  const confettiLayer = document.getElementById('confettiLayer');

  function spawnConfetti() {
    const colors = ['#f2c14e', '#eceae3', '#b8912f', '#8a1f2b'];
    const pieceCount = 60;
    for (let i = 0; i < pieceCount; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = (2 + Math.random() * 2) + 's';
      piece.style.animationDelay = (Math.random() * 0.6) + 's';
      confettiLayer.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  }

  let surpriseOpened = false;
  mysteryBox.addEventListener('click', () => {
    if (surpriseOpened) return;
    surpriseOpened = true;

    flashEl.classList.remove('flash');
    void flashEl.offsetWidth;
    flashEl.classList.add('flash');

    mysteryBox.classList.add('opened');
    spawnConfetti();

    setTimeout(() => {
      finalLetter.classList.remove('hidden');
    }, 500);
  });

  /* ---------- Replay button ---------- */
  document.getElementById('replayBtn').addEventListener('click', () => {
    // reset surprise state for a clean replay
    surpriseOpened = false;
    mysteryBox.classList.remove('opened');
    finalLetter.classList.add('hidden');
    goToScreen('access');
  });

  /* ---------- Reveal-on-scroll for scrollable sections ---------- */
  const scrollables = document.querySelectorAll('.screen--scrollable');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active', 'reveal');
      }
    });
  }, { threshold: 0.15 });
  scrollables.forEach(s => observer.observe(s));

});
