"use client";

import { stopSpeaking } from "./voice";
import { setMusicDucked } from "./audio";
import ANIMAL_SOUNDS_MANIFEST from "@/lib/animal-sounds-manifest.json";

const MANIFEST = ANIMAL_SOUNDS_MANIFEST as Record<string, string>;

let activeAnimalAudio: HTMLAudioElement | null = null;

export function stopAnimalSound() {
  if (activeAnimalAudio) {
    try {
      activeAnimalAudio.pause();
      activeAnimalAudio.currentTime = 0;
    } catch {
      /* ignore */
    }
    activeAnimalAudio = null;
    setMusicDucked(false);
  }
  stopSpeaking();
}

/** Plays the authentic real-life sound recording of the animal */
export function playAnimalSound(animalName: string, onEnd?: () => void) {
  stopAnimalSound();
  if (typeof window === "undefined") {
    onEnd?.();
    return;
  }

  const key = animalName.toLowerCase().trim();
  const audioSrc = MANIFEST[key];

  if (!audioSrc) {
    onEnd?.();
    return;
  }

  try {
    const audio = new Audio(audioSrc);
    activeAnimalAudio = audio;
    setMusicDucked(true);

    audio.onended = () => {
      if (activeAnimalAudio === audio) activeAnimalAudio = null;
      setMusicDucked(false);
      onEnd?.();
    };

    audio.onerror = () => {
      if (activeAnimalAudio === audio) activeAnimalAudio = null;
      setMusicDucked(false);
      onEnd?.();
    };

    audio.play().catch(() => {
      if (activeAnimalAudio === audio) activeAnimalAudio = null;
      setMusicDucked(false);
      onEnd?.();
    });
  } catch {
    setMusicDucked(false);
    onEnd?.();
  }
}
