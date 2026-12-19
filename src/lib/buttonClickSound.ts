const CLICK_SOUND_URL = "/click.wav";
const CLICK_VOLUME = 0.65;
/** Стеклянный «тук» для кнопок навигации (таббар и верхнее меню на мобилке) */
export const NAV_SOUND_URL = "/sounds/nav-glass-knock.wav";
const NAV_VOLUME = 0.5;
/** Шорох карты при наведении на фото-карточки на главной */
const CARD_SOUND_URL = "/sounds/card-flick.wav";
const CARD_VOLUME = 0.35;

let audioContext: AudioContext | null = null;
let clickAudio: HTMLAudioElement | null = null;
let navBuffer: AudioBuffer | null = null;
let navBytes: Promise<ArrayBuffer | null> | null = null;
let navDecoding: Promise<void> | null = null;
let navFallback: HTMLAudioElement | null = null;
let unlocked = false;
let cardBuffer: AudioBuffer | null = null;
let cardBytes: Promise<ArrayBuffer | null> | null = null;
let cardDecoding: Promise<void> | null = null;
let lastCardSound = 0;

function getAudioContext() {
  if (typeof window === "undefined") return null;

  if (!audioContext) {
    const AudioCtx =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return null;
    audioContext = new AudioCtx();
  }

  return audioContext;
}

function getClickAudio() {
  if (!clickAudio) {
    clickAudio = new Audio(CLICK_SOUND_URL);
    clickAudio.volume = CLICK_VOLUME;
    clickAudio.preload = "auto";
    clickAudio.load();
  }

  return clickAudio;
}

/**
 * Звук навигации: файл скачивается сразу при открытии страницы,
 * а при первом касании страницы (ещё до отпускания кнопки) декодируется в Web Audio буфер.
 * Так звук играет без задержки уже с первого нажатия.
 */
export function preloadNavSound() {
  if (typeof window === "undefined" || navBytes) return;
  navBytes = fetch(NAV_SOUND_URL, { cache: "force-cache" })
    .then((res) => (res.ok ? res.arrayBuffer() : null))
    .catch(() => null);
  if (!navFallback) {
    navFallback = new Audio(NAV_SOUND_URL);
    navFallback.volume = NAV_VOLUME;
    navFallback.preload = "auto";
  }
}

function decodeNavSound(ctx: AudioContext) {
  if (navBuffer || navDecoding) return navDecoding ?? Promise.resolve();
  preloadNavSound();
  navDecoding = (navBytes ?? Promise.resolve(null)).then(async (bytes) => {
    if (!bytes) return;
    try {
      // slice: decodeAudioData забирает буфер себе, а он может понадобиться повторно
      navBuffer = await ctx.decodeAudioData(bytes.slice(0));
    } catch {
      navDecoding = null;
    }
  });
  return navDecoding;
}

export function isButtonSoundUnlocked() {
  return unlocked;
}

export function primeButtonClickSound() {
  if (typeof window === "undefined") return;

  const ctx = getAudioContext();
  if (ctx?.state === "suspended") {
    void ctx.resume();
  }

  getClickAudio();
  if (ctx) void decodeNavSound(ctx);
  if (ctx) void decodeCardSound(ctx);

  if (unlocked) return;

  const probe = new Audio(CLICK_SOUND_URL);
  probe.volume = 0.001;
  probe.preload = "auto";

  void probe
    .play()
    .then(() => {
      unlocked = true;
      probe.pause();
      probe.currentTime = 0;
    })
    .catch(() => {});
}

function playSyntheticClick() {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    void ctx.resume();
  }

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(720, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(280, ctx.currentTime + 0.06);

  gain.gain.setValueAtTime(0.22, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.07);
}

export function playButtonClickSound() {
  if (typeof window === "undefined") return;

  const ctx = getAudioContext();
  if (ctx?.state === "suspended") {
    void ctx.resume();
  }

  const audio = getClickAudio();
  audio.currentTime = 0;

  void audio.play().then(() => {
    unlocked = true;
  }).catch(() => {
    playSyntheticClick();
  });
}

function startNavBuffer(ctx: AudioContext) {
  if (!navBuffer) return false;
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  gain.gain.value = NAV_VOLUME;
  source.buffer = navBuffer;
  source.connect(gain);
  gain.connect(ctx.destination);
  source.start();
  unlocked = true;
  return true;
}

export function playNavSound() {
  if (typeof window === "undefined") return;

  const ctx = getAudioContext();
  if (ctx?.state === "suspended") void ctx.resume();

  if (ctx && startNavBuffer(ctx)) return;

  // Буфер ещё не готов (самое первое касание): тот же звук через обычный <audio>
  preloadNavSound();
  if (navFallback) {
    navFallback.currentTime = 0;
    void navFallback.play().catch(() => {});
  }
  if (ctx) void decodeNavSound(ctx);
}

/** Файл звука карточек скачивается сразу при показе блока с фото */
export function preloadCardSound() {
  if (typeof window === "undefined" || cardBytes) return;
  cardBytes = fetch(CARD_SOUND_URL, { cache: "force-cache" })
    .then((res) => (res.ok ? res.arrayBuffer() : null))
    .catch(() => null);
}

function decodeCardSound(ctx: AudioContext) {
  if (cardBuffer || cardDecoding) return cardDecoding ?? Promise.resolve();
  preloadCardSound();
  cardDecoding = (cardBytes ?? Promise.resolve(null)).then(async (bytes) => {
    if (!bytes) return;
    try {
      cardBuffer = await ctx.decodeAudioData(bytes.slice(0));
    } catch {
      cardDecoding = null;
    }
  });
  return cardDecoding;
}

/**
 * Звук «перелистывания карты» при наведении на фото.
 * Браузеры разрешают звук только после первого клика/касания страницы, поэтому до него наведение беззвучно.
 * Каждый раз чуть меняется высота, чтобы звук не повторялся одинаково; не чаще раза в 60 мс.
 */
export function playCardSound() {
  if (typeof window === "undefined") return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
    void decodeCardSound(ctx);
    return;
  }
  if (!cardBuffer) {
    void decodeCardSound(ctx);
    return;
  }
  const now = performance.now();
  if (now - lastCardSound < 60) return;
  lastCardSound = now;
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  gain.gain.value = CARD_VOLUME;
  source.buffer = cardBuffer;
  source.playbackRate.value = 0.9 + Math.random() * 0.25;
  source.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}
