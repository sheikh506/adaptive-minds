"use client";

import { useState } from "react";
import { say, stopSpeaking } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";
import {
  Volume2,
  Play,
  CheckCircle2,
  RotateCcw,
  HelpCircle,
  ArrowRight,
  Mic,
  Sparkles,
  Sliders,
  Layers,
  Award,
} from "lucide-react";

interface Phoneme {
  letter: string;
  sound: string;
  example: string;
  emoji: string;
  usAudio: string;
  ukAudio: string;
}

const PHONEMES: Phoneme[] = [
  { letter: "a", sound: "/æ/", example: "apple", emoji: "🍎", usAudio: "short a sound", ukAudio: "short a sound" },
  { letter: "e", sound: "/e/", example: "egg", emoji: "🥚", usAudio: "short e sound", ukAudio: "short e sound" },
  { letter: "i", sound: "/ɪ/", example: "ink", emoji: "🐙", usAudio: "short i sound", ukAudio: "short i sound" },
  { letter: "o", sound: "/ɒ/", example: "octopus", emoji: "🐙", usAudio: "ah sound", ukAudio: "oh sound" },
  { letter: "u", sound: "/ʌ/", example: "umbrella", emoji: "☔", usAudio: "uh sound", ukAudio: "uh sound" },
  { letter: "b", sound: "/b/", example: "bat", emoji: "🦇", usAudio: "buh sound", ukAudio: "b sound" },
  { letter: "c", sound: "/k/", example: "cat", emoji: "🐱", usAudio: "kuh sound", ukAudio: "k sound" },
  { letter: "d", sound: "/d/", example: "dog", emoji: "🐶", usAudio: "duh sound", ukAudio: "d sound" },
  { letter: "f", sound: "/f/", example: "frog", emoji: "🐸", usAudio: "f sound", ukAudio: "f sound" },
  { letter: "g", sound: "/g/", example: "goat", emoji: "🐐", usAudio: "guh sound", ukAudio: "g sound" },
  { letter: "h", sound: "/h/", example: "hat", emoji: "🎩", usAudio: "h sound", ukAudio: "h sound" },
  { letter: "j", sound: "/dʒ/", example: "jam", emoji: "🍓", usAudio: "juh sound", ukAudio: "j sound" },
  { letter: "m", sound: "/m/", example: "monkey", emoji: "🐵", usAudio: "m sound", ukAudio: "m sound" },
  { letter: "p", sound: "/p/", example: "pig", emoji: "🐷", usAudio: "puh sound", ukAudio: "p sound" },
  { letter: "s", sound: "/s/", example: "sun", emoji: "☀️", usAudio: "s sound", ukAudio: "s sound" },
  { letter: "t", sound: "/t/", example: "tent", emoji: "⛺", usAudio: "tuh sound", ukAudio: "t sound" },
  { letter: "k", sound: "/k/", example: "kite", emoji: "🪁", usAudio: "kuh sound", ukAudio: "k sound" },
  { letter: "l", sound: "/l/", example: "lion", emoji: "🦁", usAudio: "luh sound", ukAudio: "l sound" },
  { letter: "n", sound: "/n/", example: "nest", emoji: "🪺", usAudio: "nuh sound", ukAudio: "n sound" },
  { letter: "r", sound: "/r/", example: "rabbit", emoji: "🐰", usAudio: "ruh sound", ukAudio: "r sound" },
  { letter: "v", sound: "/v/", example: "van", emoji: "🚐", usAudio: "vuh sound", ukAudio: "v sound" },
  { letter: "w", sound: "/w/", example: "worm", emoji: "🪱", usAudio: "wuh sound", ukAudio: "w sound" },
  { letter: "y", sound: "/j/", example: "yo-yo", emoji: "🪀", usAudio: "yuh sound", ukAudio: "y sound" },
  { letter: "z", sound: "/z/", example: "zebra", emoji: "🦓", usAudio: "zzz sound", ukAudio: "z sound" },
  { letter: "sh", sound: "/ʃ/", example: "ship", emoji: "🚢", usAudio: "shh sound", ukAudio: "shh sound" },
  { letter: "ch", sound: "/tʃ/", example: "cheese", emoji: "🧀", usAudio: "ch sound", ukAudio: "ch sound" },
  { letter: "th", sound: "/θ/", example: "thumb", emoji: "👍", usAudio: "th sound", ukAudio: "th sound" },
];

const BLENDING_WORDS = [
  { word: "cat", parts: ["c", "a", "t"], sounds: ["/k/", "/æ/", "/t/"], emoji: "🐱", family: "-at" },
  { word: "bat", parts: ["b", "a", "t"], sounds: ["/b/", "/æ/", "/t/"], emoji: "🦇", family: "-at" },
  { word: "hat", parts: ["h", "a", "t"], sounds: ["/h/", "/æ/", "/t/"], emoji: "🎩", family: "-at" },
  { word: "dog", parts: ["d", "o", "g"], sounds: ["/d/", "/ɒ/", "/g/"], emoji: "🐶", family: "-og" },
  { word: "log", parts: ["l", "o", "g"], sounds: ["/l/", "/ɒ/", "/g/"], emoji: "🪵", family: "-og" },
  { word: "bed", parts: ["b", "e", "d"], sounds: ["/b/", "/e/", "/d/"], emoji: "🛏️", family: "-ed" },
  { word: "red", parts: ["r", "e", "d"], sounds: ["/r/", "/e/", "/d/"], emoji: "🎈", family: "-ed" },
  { word: "pig", parts: ["p", "i", "g"], sounds: ["/p/", "/ɪ/", "/g/"], emoji: "🐷", family: "-ig" },
  { word: "fin", parts: ["f", "i", "n"], sounds: ["/f/", "/ɪ/", "/n/"], emoji: "🦈", family: "-in" },
  { word: "sun", parts: ["s", "u", "n"], sounds: ["/s/", "/ʌ/", "/n/"], emoji: "☀️", family: "-un" },
  { word: "bus", parts: ["b", "u", "s"], sounds: ["/b/", "/ʌ/", "/s/"], emoji: "🚌", family: "-us" },
  { word: "cup", parts: ["c", "u", "p"], sounds: ["/k/", "/ʌ/", "/p/"], emoji: "☕", family: "-up" },
  { word: "map", parts: ["m", "a", "p"], sounds: ["/m/", "/æ/", "/p/"], emoji: "🗺️", family: "-ap" },
  { word: "net", parts: ["n", "e", "t"], sounds: ["/n/", "/e/", "/t/"], emoji: "🥅", family: "-et" },
];

const TILE_WORDS = [
  { target: "sun", tiles: ["n", "u", "s", "p", "a"], emoji: "☀️" },
  { target: "cat", tiles: ["c", "p", "a", "t", "r"], emoji: "🐱" },
  { target: "dog", tiles: ["g", "d", "m", "o", "e"], emoji: "🐶" },
  { target: "pig", tiles: ["i", "g", "u", "p", "t"], emoji: "🐷" },
  { target: "hen", tiles: ["n", "a", "h", "e", "s"], emoji: "🐔" },
  { target: "bus", tiles: ["u", "o", "s", "b", "t"], emoji: "🚌" },
  { target: "map", tiles: ["p", "i", "m", "a", "d"], emoji: "🗺️" },
  { target: "log", tiles: ["l", "u", "g", "o", "b"], emoji: "🪵" },
  { target: "cup", tiles: ["u", "c", "e", "p", "n"], emoji: "☕" },
  { target: "bed", tiles: ["d", "e", "b", "a", "t"], emoji: "🛏️" },
];

export default function PhonicsStudio() {
  const [accent, setAccent] = useState<"US" | "UK">("UK");
  const [activeTab, setActiveTab] = useState<"slider" | "soundboard" | "builder">("slider");
  const [selectedPhoneme, setSelectedPhoneme] = useState<Phoneme | null>(null);

  // Blending Slider states
  const [activeBlend, setActiveBlend] = useState(BLENDING_WORDS[0]);
  const [sliderPos, setSliderPos] = useState<number>(0);
  const [blendProgress, setBlendProgress] = useState<number>(-1);
  const [blendComplete, setBlendComplete] = useState(false);
  const [isBlending, setIsBlending] = useState(false);

  // Tile Builder states
  const [tileIdx, setTileIdx] = useState(0);
  const tileWord = TILE_WORDS[tileIdx];
  const [builtWord, setBuiltWord] = useState<string[]>([]);
  const [tileSuccess, setTileSuccess] = useState(false);

  // Mic simulation states
  const [micActive, setMicActive] = useState(false);
  const [micText, setMicText] = useState("Tap the mic and say the word!");
  const [micSuccess, setMicSuccess] = useState(false);

  const playSound = (text: string, rate: number = 0.82) => {
    say(text, { rate, lang: accent === "US" ? "en-US" : "en-GB" });
  };

  const handlePhonemeClick = (p: Phoneme) => {
    setSelectedPhoneme(p);
    playSfx("tap");
    const cue = accent === "US" ? p.usAudio : p.ukAudio;
    playSound(`The letter ${p.letter} makes the sound ${cue}, as in ${p.example}`);
  };

  const handleSliderStep = (stepIdx: number) => {
    setSliderPos(stepIdx);
    setBlendProgress(stepIdx);
    playSfx("pop");
    if (stepIdx < activeBlend.parts.length) {
      playSound(activeBlend.parts[stepIdx], 0.7);
    } else {
      // Full blend at end of slider
      setBlendComplete(true);
      playSfx("win");
      playSound(activeBlend.word, 0.85);
    }
  };

  const startAnimatedBlend = async () => {
    if (isBlending) return;
    setIsBlending(true);
    setBlendComplete(false);
    playSfx("tap");

    for (let i = 0; i < activeBlend.parts.length; i++) {
      setSliderPos(i);
      setBlendProgress(i);
      playSound(activeBlend.parts[i], 0.65);
      await new Promise((r) => setTimeout(r, 750));
    }

    setSliderPos(activeBlend.parts.length);
    setBlendProgress(activeBlend.parts.length);
    setBlendComplete(true);
    playSfx("win");
    playSound(`${activeBlend.word}! Wonderful!`, 0.85);
    setIsBlending(false);
  };

  const selectTile = (letter: string) => {
    if (builtWord.length < tileWord.target.length) {
      const updated = [...builtWord, letter];
      setBuiltWord(updated);
      playSfx("pop");
      playSound(letter, 0.9);

      if (updated.join("") === tileWord.target) {
        setTileSuccess(true);
        playSfx("win");
        playSound(`Excellent! You spelled ${tileWord.target}!`);
      } else if (updated.length === tileWord.target.length) {
        playSfx("gentle");
        playSound("Let's try again! Press restart.");
      }
    }
  };

  const startMicSimulation = () => {
    setMicActive(true);
    setMicSuccess(false);
    setMicText("Listening... 🗣️");
    playSfx("tap");
    setTimeout(() => {
      setMicText(`Heard: "${tileWord.target}"! Awesome speaking!`);
      setMicSuccess(true);
      setMicActive(false);
      playSfx("win");
      playSound(`Wonderful speaking! Great job!`);
    }, 1800);
  };

  const resetTileBuilder = () => {
    setBuiltWord([]);
    setTileSuccess(false);
    playSfx("tap");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">
      {/* Studio Header */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-600 p-6 text-white shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs mb-2">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Multisensory Early Reading Lab
            </div>
            <h1 className="text-3xl font-black mt-1">Phonics & Blending Studio 🔤</h1>
            <p className="text-xs sm:text-sm text-teal-50 mt-1 max-w-xl">
              Segment phonemes, glide along the animated blending slider, and build CVC words with instant audio feedback!
            </p>
          </div>

          {/* Dialect Switcher */}
          <div className="flex bg-black/20 rounded-2xl p-1 self-start sm:self-center border border-white/20">
            <button
              onClick={() => {
                setAccent("UK");
                playSfx("tap");
                playSound("British English");
              }}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                accent === "UK" ? "bg-white text-teal-800 shadow-sm" : "text-white hover:bg-white/10"
              }`}
            >
              UK Pronunciation 🇬🇧
            </button>
            <button
              onClick={() => {
                setAccent("US");
                playSfx("tap");
                playSound("American English");
              }}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                accent === "US" ? "bg-white text-teal-800 shadow-sm" : "text-white hover:bg-white/10"
              }`}
            >
              US Pronunciation 🇺🇸
            </button>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 mt-6 overflow-x-auto border-t border-white/20 pt-4">
          {[
            { id: "slider", label: "Phonics Blending Slider", icon: Sliders },
            { id: "soundboard", label: "Pure Sounds Soundboard", icon: Layers },
            { id: "builder", label: "Tile Word Builder", icon: Award },
          ].map((tab) => {
            const isCurrent = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as any);
                  playSfx("tap");
                }}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                  isCurrent
                    ? "bg-white text-teal-800 shadow-md font-extrabold"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Animated Phonics Blending Slider */}
      {activeTab === "slider" && (
        <div className="space-y-6">
          {/* Word Family Selector Grid */}
          <div className="rounded-3xl bg-white p-5 border-2 border-brand-100 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                Choose a Decodable Word to Blend:
              </span>
              <span className="text-xs font-bold text-teal-600">Family: {activeBlend.family}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {BLENDING_WORDS.map((w) => (
                <button
                  key={w.word}
                  onClick={() => {
                    setActiveBlend(w);
                    setSliderPos(0);
                    setBlendProgress(-1);
                    setBlendComplete(false);
                    playSfx("tap");
                  }}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold transition-all border-2 flex items-center gap-1.5 ${
                    activeBlend.word === w.word
                      ? "bg-teal-600 text-white border-teal-700 shadow-sm scale-105"
                      : "bg-gray-50 hover:bg-gray-100 text-gray-800 border-gray-200"
                  }`}
                >
                  <span>{w.emoji}</span>
                  <span className="uppercase">{w.word}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Blending Stage */}
          <div className="rounded-3xl bg-gradient-to-b from-white via-teal-50/30 to-emerald-50/40 p-8 border-2 border-teal-200 shadow-md space-y-8 text-center flex flex-col items-center">
            {/* Visual Word Card & Illustration */}
            <div className="space-y-2">
              <div className="relative inline-block">
                <span className="text-7xl block animate-bounce select-none">{activeBlend.emoji}</span>
                {blendComplete && (
                  <span className="absolute -top-2 -right-4 bg-amber-400 text-amber-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-xs animate-pulse">
                    ✨ Blended!
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-black text-gray-900 tracking-wide uppercase">
                {activeBlend.word}
              </h3>
            </div>

            {/* Segmented Sound Tiles with Glowing Focus */}
            <div className="flex justify-center items-center gap-4 sm:gap-6">
              {activeBlend.parts.map((p, i) => {
                const isActive = blendProgress === i || sliderPos === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSliderStep(i)}
                    className={`group relative h-20 w-20 sm:h-24 sm:w-24 rounded-3xl flex flex-col items-center justify-center border-4 transition-all duration-300 shadow-md ${
                      isActive
                        ? "bg-amber-100 border-amber-500 text-amber-950 scale-110 ring-4 ring-amber-300 shadow-lg"
                        : "bg-white border-teal-200 text-gray-800 hover:border-teal-400 hover:scale-105"
                    }`}
                  >
                    <span className="text-3xl sm:text-4xl font-black uppercase">{p}</span>
                    <span className="text-xs font-bold text-gray-400 group-hover:text-teal-600 mt-1">
                      {activeBlend.sounds[i]}
                    </span>
                    {isActive && (
                      <div className="absolute -bottom-2 h-2 w-6 rounded-full bg-amber-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tactile Blending Slider Control */}
            <div className="w-full max-w-lg space-y-3 bg-white p-5 rounded-3xl border-2 border-teal-100 shadow-xs">
              <div className="flex items-center justify-between text-xs font-extrabold text-gray-600">
                <span>Start Sound</span>
                <span className="text-teal-700">Slide finger to blend ➡️</span>
                <span>Full Word</span>
              </div>

              {/* Slider Track */}
              <div className="relative flex items-center justify-between py-2">
                <div className="absolute inset-x-0 h-3 bg-teal-100 rounded-full" />
                <div
                  className="absolute left-0 h-3 bg-teal-500 rounded-full transition-all duration-300"
                  style={{
                    width: `${(sliderPos / activeBlend.parts.length) * 100}%`,
                  }}
                />

                {/* Step Dots */}
                {Array.from({ length: activeBlend.parts.length + 1 }).map((_, stepIdx) => (
                  <button
                    key={stepIdx}
                    type="button"
                    onClick={() => handleSliderStep(stepIdx)}
                    className={`relative z-10 h-7 w-7 rounded-full border-3 flex items-center justify-center font-black text-xs transition-transform ${
                      sliderPos >= stepIdx
                        ? "bg-teal-600 border-white text-white shadow-md scale-110"
                        : "bg-white border-teal-300 text-teal-800"
                    }`}
                  >
                    {stepIdx < activeBlend.parts.length ? activeBlend.parts[stepIdx].toUpperCase() : "✨"}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="w-full max-w-md flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={startAnimatedBlend}
                disabled={isBlending}
                className="btn-chunky flex-1 bg-teal-600 text-white hover:bg-teal-700 py-3 text-sm font-black flex items-center justify-center gap-2 shadow-md"
              >
                <Play className="h-4 w-4 fill-white" />
                <span>Auto-Blend Sounds</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSfx("win");
                  playSound(activeBlend.word, 0.85);
                  setBlendComplete(true);
                }}
                className="btn-chunky bg-amber-400 text-amber-950 hover:bg-amber-500 px-6 py-3 text-sm font-black flex items-center justify-center gap-1.5 shadow-md"
              >
                <Volume2 className="h-4 w-4" />
                <span>Say Word</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Pure Sounds Soundboard */}
      {activeTab === "soundboard" && (
        <div className="space-y-6">
          <section className="rounded-3xl border-2 border-brand-100 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔊</span>
              <div>
                <h2 className="font-extrabold text-gray-900">Alphabet & Phoneme Soundboard</h2>
                <p className="text-xs text-gray-500">Tap any letter or digraph to hear its pure teacher pronunciation.</p>
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-2.5">
              {PHONEMES.map((p) => (
                <button
                  key={p.letter}
                  type="button"
                  onClick={() => handlePhonemeClick(p)}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all hover:scale-105 active:scale-95 ${
                    selectedPhoneme?.letter === p.letter
                      ? "bg-teal-50 border-teal-500 text-teal-800 shadow-sm"
                      : "bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-800"
                  }`}
                >
                  <span className="text-2xl font-black uppercase">{p.letter}</span>
                  <span className="text-[10px] font-bold text-gray-400 mt-0.5">{p.sound}</span>
                </button>
              ))}
            </div>

            {selectedPhoneme && (
              <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-4 flex items-center gap-3">
                <span className="text-4xl">{selectedPhoneme.emoji}</span>
                <div>
                  <p className="text-xs font-bold text-teal-700 uppercase tracking-wider">Letter Sound</p>
                  <h3 className="font-extrabold text-gray-950 text-sm">
                    Letter &quot;{selectedPhoneme.letter.toUpperCase()}&quot; makes the sound{" "}
                    <strong className="text-teal-700">{selectedPhoneme.sound}</strong>
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    As in the word: <span className="font-bold text-gray-900 capitalize">{selectedPhoneme.example}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handlePhonemeClick(selectedPhoneme)}
                  className="ml-auto rounded-2xl bg-teal-600 hover:bg-teal-700 text-white p-3 shadow-sm active:scale-95 transition-all flex items-center gap-1.5 text-xs font-bold"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Hear Again</span>
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Tab 3: Multisensory Tile Word Builder */}
      {activeTab === "builder" && (
        <div className="space-y-6">
          <section className="rounded-3xl border-2 border-brand-100 bg-white p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🧱</span>
                <div>
                  <h2 className="font-extrabold text-gray-900">Multisensory Tile Builder</h2>
                  <p className="text-xs text-gray-500">Tap the letter tiles in the correct order to spell the word.</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetTileBuilder}
                  className="flex items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-bold text-gray-600 hover:bg-gray-50 active:scale-95 transition-all"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Restart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTileIdx((tileIdx + 1) % TILE_WORDS.length);
                    setBuiltWord([]);
                    setTileSuccess(false);
                    playSfx("tap");
                  }}
                  className="rounded-xl bg-teal-50 text-teal-700 px-3.5 py-1.5 text-xs font-bold hover:bg-teal-100 flex items-center gap-1"
                >
                  <span>Next Word</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6 justify-around">
              <div className="text-center md:text-left space-y-1">
                <span className="text-6xl block">{tileWord.emoji}</span>
                <p className="text-xs font-bold text-gray-600">
                  Spell the word: <span className="font-black text-gray-900 uppercase text-lg">{tileWord.target}</span>
                </p>
              </div>

              {/* Built letters slots */}
              <div className="flex gap-3">
                {Array.from({ length: tileWord.target.length }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-16 w-16 rounded-2xl border-4 flex items-center justify-center text-3xl font-black uppercase shadow-inner transition-all ${
                      builtWord[idx]
                        ? "bg-white border-teal-500 text-teal-800 scale-105"
                        : "bg-gray-100 border-dashed border-gray-300 text-transparent"
                    }`}
                  >
                    {builtWord[idx] || ""}
                  </div>
                ))}
              </div>

              {/* Available letter tiles */}
              <div className="flex flex-wrap gap-2.5 max-w-xs justify-center">
                {tileWord.tiles.map((letter, idx) => {
                  const usedCount = builtWord.filter((l) => l === letter).length;
                  const totalInWord = tileWord.tiles.filter((l) => l === letter).length;
                  const isUsed = usedCount >= totalInWord;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isUsed || tileSuccess}
                      onClick={() => selectTile(letter)}
                      className={`h-12 w-12 rounded-xl flex items-center justify-center text-xl font-black uppercase shadow-sm border-2 active:scale-95 transition-all ${
                        isUsed
                          ? "bg-gray-100 border-gray-200 text-gray-300 cursor-not-allowed"
                          : "bg-white border-gray-300 hover:border-teal-400 hover:bg-teal-50 text-gray-800"
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>

            {tileSuccess && (
              <div className="rounded-3xl bg-green-50 border-2 border-green-200 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">🎉</span>
                  <div>
                    <h3 className="font-black text-green-900 text-sm">Spelled Correctly!</h3>
                    <p className="text-xs text-green-700 mt-0.5">Let&apos;s practice pronouncing it out loud!</p>
                  </div>
                </div>

                {/* Simulated Mic Practice */}
                <div className="flex items-center gap-3">
                  <div className="bg-white rounded-2xl border border-gray-200 px-3 py-1.5 text-xs text-gray-700 font-bold max-w-xs">
                    {micText}
                  </div>
                  <button
                    type="button"
                    onClick={startMicSimulation}
                    disabled={micActive}
                    className={`rounded-full p-4 flex items-center justify-center text-white shadow-md transition-all active:scale-95 ${
                      micSuccess
                        ? "bg-green-600"
                        : micActive
                        ? "bg-red-500 animate-pulse"
                        : "bg-teal-500 hover:bg-teal-600"
                    }`}
                  >
                    <Mic className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
