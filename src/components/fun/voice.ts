"use client";

import { bestVoice, prepareSpeech, wobble } from "@/lib/voice-style";
import { setMusicDucked } from "@/components/fun/audio";

const OFF_KEY = "am-voice-off";
export const VOICE_EVENT = "am-voice-change";

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** The friendly helper voice is on unless the child (or a grown-up) switched it off. */
export function voiceEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(OFF_KEY) !== "1";
  } catch {
    return true;
  }
}

export function setVoiceEnabled(on: boolean) {
  try {
    if (on) localStorage.removeItem(OFF_KEY);
    else localStorage.setItem(OFF_KEY, "1");
  } catch {
    /* storage unavailable: ignore */
  }
  if (!on) stopSpeaking();
  window.dispatchEvent(new Event(VOICE_EVENT));
}

// Browsers load their voice list lazily; asking early (and again on change) means the first sentence
// already gets the natural voice instead of the robotic default.
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener?.("voiceschanged", () => window.speechSynthesis.getVoices());
}

/**
 * A gentle, human-sounding utterance: a natural pace with a little variation in pace and pitch (a flat,
 * fixed rate and pitch is what makes speech sound robotic), using the most natural voice the device has.
 */
export function makeUtterance(
  text: string,
  opts: { rate?: number; pitch?: number; lang?: string } = {}
): SpeechSynthesisUtterance {
  const prepared = prepareSpeech(text);
  const u = new SpeechSynthesisUtterance(prepared);
  // Natural, gentle teacher cadence: unhurried (0.88 - 0.90) and warm grounded pitch (0.98 - 1.0)
  u.rate = wobble(opts.rate ?? 0.89, 0.02);
  u.pitch = wobble(opts.pitch ?? 0.99, 0.02);
  u.volume = 1;
  const availableVoices = window.speechSynthesis.getVoices();
  const v = bestVoice(availableVoices, opts.lang ?? "en-GB");
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  }
  // The soft music dips while the helper talks, then comes back. addEventListener keeps this working
  // even when a caller sets its own onend / onerror.
  u.addEventListener("start", () => setMusicDucked(true));
  u.addEventListener("end", () => setMusicDucked(false));
  u.addEventListener("error", () => setMusicDucked(false));
  return u;
}

/** Says something kindly, if the helper voice is on. Replaces whatever was being said. */
export function say(text: string, opts: { rate?: number; pitch?: number; lang?: string; onEnd?: () => void } = {}) {
  if (!speechSupported() || !voiceEnabled()) {
    opts.onEnd?.();
    return;
  }
  window.speechSynthesis.cancel();
  const u = makeUtterance(text, opts);
  if (opts.onEnd) {
    u.onend = opts.onEnd;
    u.onerror = opts.onEnd;
  }
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel();
  setMusicDucked(false);
}
