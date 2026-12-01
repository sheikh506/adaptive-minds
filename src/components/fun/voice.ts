"use client";

import {
  DEFAULT_PERSONA_ID,
  VOICE_PERSONAS,
  type VoicePersona,
  bestVoice,
  getVoicePersona,
  prepareSpeech,
  wobble,
} from "@/lib/voice-style";
import { setMusicDucked } from "@/components/fun/audio";
import VOICE_MANIFEST from "@/lib/voice-manifest.json";

const OFF_KEY = "am-voice-off";
const PERSONA_KEY = "am-voice-persona";
export const VOICE_EVENT = "am-voice-change";

const PRELOADED_VOICES = VOICE_MANIFEST as Record<string, string>;
let activeAudio: HTMLAudioElement | null = null;
let currentPlayId = 0;
const audioCache = new Map<string, string>();

export function speechSupported(): boolean {
  return typeof window !== "undefined" && (typeof Audio !== "undefined" || "speechSynthesis" in window);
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

/** Get the currently selected teacher persona */
export function getActivePersona(): VoicePersona {
  if (typeof window === "undefined") return getVoicePersona(DEFAULT_PERSONA_ID);
  try {
    const saved = localStorage.getItem(PERSONA_KEY);
    return getVoicePersona(saved ?? DEFAULT_PERSONA_ID);
  } catch {
    return getVoicePersona(DEFAULT_PERSONA_ID);
  }
}

/** Change active teacher persona and notify all components */
export function setActivePersona(personaId: string) {
  try {
    localStorage.setItem(PERSONA_KEY, personaId);
  } catch {
    /* storage unavailable: ignore */
  }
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
  opts: { rate?: number; pitch?: number; lang?: string; personaId?: string } = {}
): SpeechSynthesisUtterance {
  const prepared = prepareSpeech(text);
  const u = new SpeechSynthesisUtterance(prepared);
  const persona = opts.personaId ? getVoicePersona(opts.personaId) : getActivePersona();
  
  // Natural, gentle teacher cadence: unhurried and warm grounded pitch
  const targetRate = opts.rate ?? persona.speechRate ?? 0.89;
  const targetPitch = opts.pitch ?? persona.speechPitch ?? 0.99;
  u.rate = wobble(targetRate, 0.02);
  u.pitch = wobble(targetPitch, 0.02);
  u.volume = 1;

  const targetLang = opts.lang ?? (persona.accent === "US" ? "en-US" : persona.accent === "AU" ? "en-AU" : "en-GB");
  const availableVoices = window.speechSynthesis.getVoices();
  const v = bestVoice(availableVoices, targetLang);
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

/**
 * Speaks kindly with a warm, natural Western teacher voice.
 * Prioritizes high-definition Neural TTS audio streaming, with automatic fallback to Web Speech.
 */
export function say(
  text: string,
  opts: {
    rate?: number;
    pitch?: number;
    lang?: string;
    voice?: string;
    personaId?: string;
    onEnd?: () => void;
  } = {}
) {
  if (!voiceEnabled()) {
    opts.onEnd?.();
    return;
  }

  stopSpeaking();
  const playId = ++currentPlayId;
  const clean = prepareSpeech(text);
  if (!clean) {
    opts.onEnd?.();
    return;
  }

  // Determine requested teacher persona & voice
  const activePersona = opts.personaId ? getVoicePersona(opts.personaId) : getActivePersona();
  let preferredVoice = opts.voice ?? activePersona.voiceId;
  
  // If specific language was requested (e.g. US / UK accent test in Phonics), align voice accordingly
  if (opts.lang?.startsWith("en-US") && !opts.voice) {
    preferredVoice = activePersona.accent === "US" ? activePersona.voiceId : "en-US-JennyNeural";
  } else if (opts.lang?.startsWith("en-GB") && !opts.voice) {
    preferredVoice = activePersona.accent === "UK" ? activePersona.voiceId : "en-GB-SoniaNeural";
  }

  const edgeRate = activePersona.edgeRate ?? "-2%";
  const edgePitch = activePersona.edgePitch ?? "+0Hz";
  const cacheKey = `${preferredVoice}:${edgeRate}:${edgePitch}:${clean}`;

  // Helper for synth fallback
  const fallbackToSpeechSynthesis = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      opts.onEnd?.();
      return;
    }
    window.speechSynthesis.cancel();
    const u = makeUtterance(clean, { ...opts, personaId: activePersona.id });
    u.onend = () => {
      setMusicDucked(false);
      opts.onEnd?.();
    };
    u.onerror = () => {
      setMusicDucked(false);
      opts.onEnd?.();
    };
    window.speechSynthesis.speak(u);
  };

  // Try pre-rendered studio teacher audio first (if using default Sonia voice), then Neural TTS API, then Web Speech fallback
  try {
    const playAudioUrl = (url: string) => {
      if (playId !== currentPlayId) return;
      const audio = new Audio(url);
      activeAudio = audio;
      setMusicDucked(true);

      audio.onended = () => {
        if (activeAudio === audio) activeAudio = null;
        setMusicDucked(false);
        opts.onEnd?.();
      };

      audio.onerror = () => {
        if (activeAudio === audio) activeAudio = null;
        setMusicDucked(false);
        fallbackToSpeechSynthesis();
      };

      audio.play().catch(() => {
        if (activeAudio === audio) activeAudio = null;
        fallbackToSpeechSynthesis();
      });
    };

    // 1. Direct hit from pre-rendered studio teacher voice library (for Sonia voice clips)
    if (preferredVoice === "en-GB-SoniaNeural" && PRELOADED_VOICES[clean]) {
      playAudioUrl(PRELOADED_VOICES[clean]);
      return;
    }

    // 2. In-memory dynamic cache
    if (audioCache.has(cacheKey)) {
      playAudioUrl(audioCache.get(cacheKey)!);
      return;
    }

    // 3. Dynamic TTS endpoint with neural persona
    const rateParam = edgeRate ? `&rate=${encodeURIComponent(edgeRate)}` : "";
    const pitchParam = edgePitch ? `&pitch=${encodeURIComponent(edgePitch)}` : "";
    const ttsUrl = `/api/tts?text=${encodeURIComponent(clean)}&voice=${encodeURIComponent(preferredVoice)}${rateParam}${pitchParam}`;
    fetch(ttsUrl)
      .then(async (res) => {
        if (!res.ok) throw new Error(`TTS failed with status ${res.status}`);
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        audioCache.set(cacheKey, objectUrl);
        playAudioUrl(objectUrl);
      })
      .catch(() => {
        if (playId === currentPlayId) {
          fallbackToSpeechSynthesis();
        }
      });
  } catch {
    fallbackToSpeechSynthesis();
  }
}

export function stopSpeaking() {
  currentPlayId++;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  setMusicDucked(false);
}
