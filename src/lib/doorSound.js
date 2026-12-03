import doorCloseUrl from "../assets/sounds/door-close.mp3";
import doorOpenUrl from "../assets/sounds/door-open.mp3";

let openAudio = null;
let closeAudio = null;
let unlocked = false;

function ensureAudio() {
  if (typeof window === "undefined") return;
  if (!openAudio) {
    openAudio = new Audio(doorOpenUrl);
    openAudio.preload = "auto";
    openAudio.volume = 0.75;
  }
  if (!closeAudio) {
    closeAudio = new Audio(doorCloseUrl);
    closeAudio.preload = "auto";
    closeAudio.volume = 0.75;
  }
}

export function unlockDoorAudio() {
  ensureAudio();
  if (unlocked || !openAudio || !closeAudio) return true;

  // Prime both HTMLAudio elements silently on the first user gesture
  // so subsequent scroll-triggered playback is allowed by browser autoplay policies.
  const prime = (audio) => {
    const prevMuted = audio.muted;
    audio.muted = true;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        audio.pause();
        audio.currentTime = 0;
        audio.muted = prevMuted;
        unlocked = true;
      }).catch(() => {
        audio.muted = prevMuted;
      });
    } else {
      audio.muted = prevMuted;
    }
  };

  prime(openAudio);
  prime(closeAudio);
  return unlocked;
}

function playClip(audio, other) {
  ensureAudio();
  if (!audio) return;
  if (other && !other.paused) {
    other.pause();
    other.currentTime = 0;
  }
  audio.muted = false;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

export function playDoorOpen() {
  ensureAudio();
  playClip(openAudio, closeAudio);
}

export function playDoorClose() {
  ensureAudio();
  playClip(closeAudio, openAudio);
}
