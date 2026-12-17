const CLICK_SOUND_URL = "/click.wav";
const CLICK_VOLUME = 0.65;
/** Стеклянный «тук» для кнопок навигации (таббар и верхнее меню на мобилке) */
export const NAV_SOUND_URL = "/tab-glass.wav";
const NAV_VOLUME = 0.5;

let audioContext: AudioContext | null = null;
let clickAudio: HTMLAudioElement | null = null;
let navBuffer: AudioBuffer | null = null;
let navLoading: Promise<void> | null = null;
let unlocked = false;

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
 * Звук навигации заранее скачивается и декодируется в Web Audio буфер,
 * поэтому играет сразу с первого нажатия, без задержки HTMLAudioElement.
 */
export function preloadNavSound() {
  if (typeof window === "undefined" || navBuffer || navLoading) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  navLoading = fetch(NAV_SOUND_URL)
    .then((res) => res.arrayBuffer())
    .then((data) => ctx.decodeAudioData(data))
    .then((buffer) => {
      navBuffer = buffer;
    })
    .catch(() => {
      navLoading = null;
    });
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
  preloadNavSound();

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

export function playNavSound() {
  if (typeof window === "undefined") return;

  const ctx = getAudioContext();
  if (!ctx) return;

  const play = () => {
    if (!navBuffer) {
      playSyntheticClick();
      return;
    }
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = NAV_VOLUME;
    source.buffer = navBuffer;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    unlocked = true;
  };

  if (ctx.state === "suspended") {
    // Первое нажатие на странице: браузер разрешает звук только сейчас
    void ctx.resume().then(play);
  } else {
    play();
  }

  if (!navBuffer) preloadNavSound();
}
