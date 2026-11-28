/**
 * ЭНДШПИЛЬ · МОЯ МАМА — ДВИЖОК ИНТЕРАКТИВНОГО LYRIC PLAYER
 * Точный тайминг по спектрограмме, смена тем, виджетов и push-уведомлений.
 */

document.addEventListener("DOMContentLoaded", () => {
  const tracks = window.TRACKS_CONFIG || [];
  let currentTrackIdx = 0;
  let isPlaying = false;
  let activeLyricIdx = -1;
  let lastNotifLyricIdx = -1;

  // DOM Элементы
  const audio = document.getElementById("audio-player");
  const lyricTitleEl = document.getElementById("lyric-title");
  const timelineWrapper = document.getElementById("timeline-wrapper");
  const timelineFill = document.getElementById("timeline-fill");
  const timelineThumb = document.getElementById("timeline-thumb");
  const timeCurrentEl = document.getElementById("time-current");
  const timeRemainingEl = document.getElementById("time-remaining");
  const notificationsContainer = document.getElementById("notifications-container");
  const heartsContainer = document.getElementById("floating-hearts-container");
  const playerContainer = document.getElementById("player-container");
  const canvas = document.getElementById("scene-canvas");
  const fullscreenBtn = document.getElementById("fullscreen-btn");
  const playStatusBadge = document.getElementById("play-status-badge");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  const THEME_CLASSES = [
    "theme-night",
    "theme-warm",
    "theme-prayer",
    "theme-rose",
    "theme-sunset",
    "theme-sky",
    "theme-dawn",
    "theme-home",
    "theme-outro"
  ];

  const THEME_META_COLORS = {
    "theme-night": "#070b18",
    "theme-warm": "#1a0f1d",
    "theme-prayer": "#110d1b",
    "theme-rose": "#1b0a1c",
    "theme-sunset": "#1e1026",
    "theme-sky": "#081529",
    "theme-dawn": "#211229",
    "theme-home": "#07191d",
    "theme-outro": "#0b091c"
  };

  // Маппинг виджетов из tracks.js на карточки в index.html
  const WIDGET_MAP = {
    "intro": "w-intro",
    "first_light": "w-first-light",
    "prayer": "w-prayer",
    "love_ocean": "w-love",
    "memories": "w-memories",
    "shield": "w-shield",
    "angel": "w-angel",
    "smile": "w-smile",
    "night_pass": "w-night-pass",
    "home": "w-home",
    "grandma": "w-grandma"
  };

  // Canvas фоновых тёплых частиц / искр
  const ctx = canvas.getContext("2d");
  let canvasWidth = 0;
  let canvasHeight = 0;
  let particles = [];

  function resizeCanvas() {
    canvasWidth = canvas.parentElement.clientWidth;
    canvasHeight = canvas.parentElement.clientHeight;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    initParticles();
  }
  window.addEventListener("resize", resizeCanvas);

  class WarmSpark {
    constructor() {
      this.reset(true);
    }
    reset(initial = false) {
      this.x = Math.random() * canvasWidth;
      this.y = initial ? Math.random() * canvasHeight : canvasHeight + 10;
      this.size = Math.random() * 2.4 + 0.8;
      this.speedY = Math.random() * 0.8 + 0.25;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.opacity = Math.random() * 0.65 + 0.25;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      if (this.y < -10) this.reset();
      if (this.x < 0) this.x = canvasWidth;
      if (this.x > canvasWidth) this.x = 0;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(255, 200, 170, 0.85)";
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(55, Math.floor((canvasWidth * canvasHeight) / 7000));
    for (let i = 0; i < count; i++) {
      particles.push(new WarmSpark());
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    if (isPlaying && !audio.paused) {
      syncPlayback(audio.currentTime);
    }

    requestAnimationFrame(animateCanvas);
  }

  function syncPlayback(cur) {
    const dur = audio.duration || (tracks[currentTrackIdx] && tracks[currentTrackIdx].duration) || 164.21;
    const rem = Math.max(0, dur - cur);
    const pct = Math.min(100, Math.max(0, (cur / dur) * 100));

    timelineFill.style.width = `${pct}%`;
    timelineThumb.style.left = `${pct}%`;
    timeCurrentEl.textContent = formatTime(cur);
    timeRemainingEl.textContent = `-${formatTime(rem)}`;

    updateLyrics(cur);
  }

  function loadTrack(idx) {
    if (!tracks || tracks.length === 0) return;
    currentTrackIdx = idx % tracks.length;
    const track = tracks[currentTrackIdx];

    audio.src = encodeURI(track.audio);
    timeCurrentEl.textContent = "0:00";
    timeRemainingEl.textContent = `-${formatTime(track.duration || 164.21)}`;
    timelineFill.style.width = "0%";
    timelineThumb.style.left = "0%";

    activeLyricIdx = -1;
    lastNotifLyricIdx = -1;
    applyTheme("theme-night");
    activateWidget("w-intro");
    updatePlayUI(false);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem < 10 ? "0" : ""}${rem}`;
  }

  function updatePlayUI(playing) {
    playerContainer.classList.toggle("is-playing", playing);
    if (playStatusBadge) {
      playStatusBadge.textContent = playing ? "♫ ИГРАЕТ" : "▶ НАЖМИ НА ЭКРАН";
    }
  }

  function togglePlay() {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  }

  function playAudio() {
    audio.play().then(() => {
      isPlaying = true;
      updatePlayUI(true);
    }).catch((err) => {
      console.warn("Playback prevented:", err);
    });
  }

  function pauseAudio() {
    audio.pause();
    isPlaying = false;
    updatePlayUI(false);
  }

  function applyTheme(themeName) {
    const target = THEME_CLASSES.includes(themeName) ? themeName : "theme-night";
    THEME_CLASSES.forEach((cls) => {
      playerContainer.classList.toggle(cls, cls === target);
    });
    if (themeColorMeta && THEME_META_COLORS[target]) {
      themeColorMeta.setAttribute("content", THEME_META_COLORS[target]);
    }
  }

  function activateWidget(targetId) {
    document.querySelectorAll(".concept-card").forEach((card) => {
      card.classList.toggle("active", card.id === targetId);
    });
  }

  // Анимация печатания в "Человек номер один" (w-shield)
  let typewriterInterval = null;
  function animateTypewriter() {
    const el = document.getElementById("typing-text");
    if (!el) return;
    const fullText = "моя мама";
    let curLen = 2;
    el.textContent = fullText.slice(0, curLen);
    clearInterval(typewriterInterval);
    typewriterInterval = setInterval(() => {
      curLen++;
      if (curLen <= fullText.length) {
        el.textContent = fullText.slice(0, curLen);
      } else {
        clearInterval(typewriterInterval);
      }
    }, 170);
  }

  // Анимация счётчика любви в w-love
  let heartCount = 100;
  function tickHeartCounter() {
    const el = document.getElementById("heart-counter");
    if (!el) return;
    heartCount++;
    el.textContent = `${heartCount} ♥`;
  }

  // Анимация свечения улыбки в w-smile
  let smileInterval = null;
  function animateSmileLight() {
    const el = document.getElementById("sunrise-temp");
    if (!el) return;
    const levels = ["☀ 98%", "☀ 99%", "☀ 100%", "☀ ∞"];
    let i = 0;
    clearInterval(smileInterval);
    el.textContent = levels[0];
    smileInterval = setInterval(() => {
      i++;
      if (i < levels.length) {
        el.textContent = levels[i];
      } else {
        clearInterval(smileInterval);
      }
    }, 550);
  }

  // Пуш-уведомление в стиле iOS
  function triggerNotification(notifData) {
    if (!notifData) return;

    const notifCard = document.createElement("div");
    notifCard.className = "push-notification";
    notifCard.innerHTML = `
      <div class="push-header">
        <span>${notifData.icon || "💬"} ${notifData.app || "Telegram"}</span>
        <span>${notifData.time || "сейчас"}</span>
      </div>
      <div class="push-sender">${notifData.sender || "Мама 🤍"}</div>
      <div class="push-text">${notifData.text}</div>
    `;

    notifCard.addEventListener("click", (e) => {
      e.stopPropagation();
      spawnHeart(window.innerWidth / 2, 80);
      notifCard.classList.remove("visible");
      notifCard.classList.add("hide");
      setTimeout(() => notifCard.remove(), 400);
    });

    notificationsContainer.appendChild(notifCard);

    requestAnimationFrame(() => {
      notifCard.classList.add("visible");
    });

    setTimeout(() => {
      if (notifCard.parentElement) {
        notifCard.classList.remove("visible");
        notifCard.classList.add("hide");
        setTimeout(() => notifCard.remove(), 500);
      }
    }, 4500);
  }

  // Синхронизация слов, тем, виджетов и уведомлений
  function updateLyrics(currentTime) {
    const track = tracks[currentTrackIdx];
    if (!track || !track.lyrics || track.lyrics.length === 0) return;

    let foundIdx = -1;
    for (let i = 0; i < track.lyrics.length; i++) {
      if (currentTime >= track.lyrics[i].start) {
        foundIdx = i;
      } else {
        break;
      }
    }

    if (foundIdx !== -1 && foundIdx !== activeLyricIdx) {
      activeLyricIdx = foundIdx;
      const activeLine = track.lyrics[activeLyricIdx];

      // Обновляем заголовок строчки
      lyricTitleEl.textContent = activeLine.text;
      lyricTitleEl.classList.remove("drop-in");
      void lyricTitleEl.offsetWidth;
      lyricTitleEl.classList.add("drop-in");

      // Переключаем тему фона
      applyTheme(activeLine.theme || "theme-night");

      // Активируем карточку-виджет
      const widgetKey = activeLine.widget || "intro";
      const targetCardId = WIDGET_MAP[widgetKey] || "w-intro";
      activateWidget(targetCardId);

      // Динамические эффекты внутри карточки
      if (targetCardId === "w-shield") {
        animateTypewriter();
      } else if (targetCardId === "w-love") {
        tickHeartCounter();
      } else if (targetCardId === "w-smile") {
        animateSmileLight();
      }

      // Пуш-уведомление
      if (activeLine.notification && foundIdx !== lastNotifLyricIdx) {
        lastNotifLyricIdx = foundIdx;
        triggerNotification(activeLine.notification);
      }
    }
  }

  // Спавн сердечек при тапе
  function spawnHeart(x, y) {
    const emojis = ["🤍", "❤️", "🕊️", "✨", "🥹", "💛"];
    const chosen = emojis[Math.floor(Math.random() * emojis.length)];

    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = chosen;
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.setProperty("--rx", (Math.random() * 2 - 1).toFixed(2));

    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 1600);
  }

  // Клик по экрану — Play/Pause + сердечко
  playerContainer.addEventListener("click", (e) => {
    if (
      e.target.closest("#timeline-wrapper") ||
      e.target.closest("#fullscreen-btn") ||
      e.target.closest(".push-notification")
    ) {
      return;
    }
    togglePlay();
    spawnHeart(e.clientX, e.clientY);
  });

  // События аудио
  audio.addEventListener("timeupdate", () => {
    syncPlayback(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    pauseAudio();
    syncPlayback(0);
  });

  // Перемотка кликом и перетаскиванием по таймлайну
  function seekByClientX(clientX) {
    const rect = timelineWrapper.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const fraction = Math.max(0, Math.min(1, clickX / rect.width));
    const dur = audio.duration || (tracks[currentTrackIdx] && tracks[currentTrackIdx].duration) || 164.21;
    audio.currentTime = fraction * dur;
    syncPlayback(audio.currentTime);
  }

  let isDraggingTimeline = false;
  timelineWrapper.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    isDraggingTimeline = true;
    timelineWrapper.setPointerCapture(e.pointerId);
    seekByClientX(e.clientX);
  });

  timelineWrapper.addEventListener("pointermove", (e) => {
    if (!isDraggingTimeline) return;
    seekByClientX(e.clientX);
  });

  timelineWrapper.addEventListener("pointerup", (e) => {
    if (!isDraggingTimeline) return;
    isDraggingTimeline = false;
    timelineWrapper.releasePointerCapture(e.pointerId);
  });

  timelineWrapper.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Полноэкранный режим
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    document.addEventListener("fullscreenchange", () => {
      const isFs = !!document.fullscreenElement;
      const enterIcon = fullscreenBtn.querySelector(".fs-icon-enter");
      const exitIcon = fullscreenBtn.querySelector(".fs-icon-exit");
      if (enterIcon && exitIcon) {
        enterIcon.style.display = isFs ? "none" : "block";
        exitIcon.style.display = isFs ? "block" : "none";
      }
    });
  }

  // Клавиши (Space, стрелки, F)
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      togglePlay();
    } else if (e.code === "ArrowRight") {
      audio.currentTime = Math.min(audio.duration || 164.21, audio.currentTime + 5);
      syncPlayback(audio.currentTime);
    } else if (e.code === "ArrowLeft") {
      audio.currentTime = Math.max(0, audio.currentTime - 5);
      syncPlayback(audio.currentTime);
    } else if (e.key === "f" || e.key === "F" || e.key === "а" || e.key === "А") {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  });

  // Старт
  resizeCanvas();
  animateCanvas();
  loadTrack(0);
});
