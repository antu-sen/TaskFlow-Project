import { loadSoundEnabled } from "./soundStorage";

// Pre-load the audio file so it is ready to play instantly when a reminder fires.
// The browser may block playback until the user has interacted with the page.
const notifAudio = new Audio("/sounds/notification.mp3");
notifAudio.volume = 0.4;
notifAudio.preload = "auto";

// Fallback: generate a two-tone chime via Web Audio API.
// Used when the audio file fails to load or autoplay is blocked.
const playFallbackBeep = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    const play = () => {
      [
        { freq: 880, start: 0 },     // A5 — first note
        { freq: 1100, start: 0.17 }, // C#6 — second note
      ].forEach(({ freq, start }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + start);

        gain.gain.setValueAtTime(0, ctx.currentTime + start);
        gain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + 0.18);

        osc.start(ctx.currentTime + start);
        osc.stop(ctx.currentTime + start + 0.19);
      });
    };

    if (ctx.state === "suspended") {
      ctx.resume().then(play).catch(() => {});
    } else {
      play();
    }
  } catch {
    // Web Audio API not supported in this environment — do nothing
  }
};

// Shared play logic (no preference check — used for test button too)
const playRawSound = async () => {
  try {
    notifAudio.currentTime = 0;
    await notifAudio.play();
  } catch {
    // audio.play() rejected (autoplay policy or unsupported file) — use fallback
    playFallbackBeep();
  }
};

// Called automatically when a reminder fires.
// Respects the user's sound-enabled preference.
export const playNotificationSound = () => {
  if (!loadSoundEnabled()) return;
  playRawSound();
};

// Called by the "Test Sound" button in Settings.
// Always plays regardless of the enabled preference.
export const testSound = () => playRawSound();
