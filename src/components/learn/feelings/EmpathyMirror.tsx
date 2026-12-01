"use client";

import { useState } from "react";
import { say, stopSpeaking } from "@/components/fun/voice";
import { Sparkles, Volume2, Smile, Eye, RefreshCw } from "lucide-react";
import { playSfx } from "@/components/fun/sfx";

interface EmotionFace {
  id: string;
  name: string;
  emoji: string;
  color: string;
  eyebrows: "arched" | "furrowed_down" | "raised_high" | "flat" | "worried_up";
  eyes: "wide" | "squint_happy" | "droopy_tears" | "tense_stare" | "soft_closed";
  mouth: "big_smile" | "gentle_smile" | "frown_down" | "open_O" | "tight_flat" | "wavy_worried";
  cheeks: "rosy" | "flushed_red" | "tear_drop" | "neutral";
  faceClue: string;
  bodyClue: string;
  friendlyTip: string;
}

const EMOTIONS: EmotionFace[] = [
  {
    id: "happy",
    name: "Happy",
    emoji: "😊",
    color: "from-amber-400 to-yellow-500",
    eyebrows: "arched",
    eyes: "squint_happy",
    mouth: "big_smile",
    cheeks: "rosy",
    faceClue: "Mouth curves upward in a wide smile, eyes crinkle with laughter, and cheeks lift high.",
    bodyClue: "Bouncy energy, relaxed shoulders, open hands, and waving.",
    friendlyTip: "Share your happy energy with friends! Give a wave, smile, or invite them to play.",
  },
  {
    id: "sad",
    name: "Sad",
    emoji: "😢",
    color: "from-sky-400 to-blue-500",
    eyebrows: "worried_up",
    eyes: "droopy_tears",
    mouth: "frown_down",
    cheeks: "tear_drop",
    faceClue: "Corners of the mouth turn downward, eyebrows tilt up in the center, and eyes look down or teary.",
    bodyClue: "Slumped shoulders, slow movements, quiet voice, and wanting comfort.",
    friendlyTip: "It's okay to feel sad. You can offer a gentle hug, sit quietly beside them, or ask 'Are you okay?'.",
  },
  {
    id: "angry",
    name: "Angry",
    emoji: "😠",
    color: "from-rose-500 to-red-600",
    eyebrows: "furrowed_down",
    eyes: "tense_stare",
    mouth: "tight_flat",
    cheeks: "flushed_red",
    faceClue: "Eyebrows pull sharply down towards the nose, jaw clenches tight, and eyes stare intently.",
    bodyClue: "Clenched fists, stiff back, heavy steps, and hot breathing.",
    friendlyTip: "Give them gentle space. Suggest taking 3 deep belly breaths together: in for 4, out for 4.",
  },
  {
    id: "surprised",
    name: "Surprised",
    emoji: "😮",
    color: "from-purple-400 to-indigo-500",
    eyebrows: "raised_high",
    eyes: "wide",
    mouth: "open_O",
    cheeks: "neutral",
    faceClue: "Eyebrows lift high up, eyes open very wide, and the mouth drops into an 'O' shape.",
    bodyClue: "Quick gasp, hands flying to the mouth or cheeks, jumping back slightly.",
    friendlyTip: "Give them a moment to take in what happened! Surprises can feel exciting or startling.",
  },
  {
    id: "calm",
    name: "Calm & Peaceful",
    emoji: "😌",
    color: "from-emerald-400 to-teal-500",
    eyebrows: "flat",
    eyes: "soft_closed",
    mouth: "gentle_smile",
    cheeks: "rosy",
    faceClue: "Face muscles are smooth and relaxed, eyes are softly closed or gentle, and a soft smile rests on the lips.",
    bodyClue: "Slow even breathing, loose shoulders, still hands, and calm posture.",
    friendlyTip: "Calm is a wonderful resting place. Enjoy reading a book, listening to gentle sounds, or resting.",
  },
  {
    id: "worried",
    name: "Worried",
    emoji: "😟",
    color: "from-orange-400 to-amber-500",
    eyebrows: "worried_up",
    eyes: "wide",
    mouth: "wavy_worried",
    cheeks: "neutral",
    faceClue: "Eyebrows pinch together and upward, forehead has tiny lines, and the mouth forms a slight wavy line.",
    bodyClue: "Fidgeting hands, biting lip, butterflies in tummy, and looking around for reassurance.",
    friendlyTip: "Hold a grown-up's hand or talk to a friend. Remind them: 'We can figure this out one step at a time.'",
  },
];

export default function EmpathyMirror() {
  const [selectedId, setSelectedId] = useState<string>("happy");
  const emotion = EMOTIONS.find((e) => e.id === selectedId)!;

  const speakEmotion = () => {
    stopSpeaking();
    playSfx("tap");
    say(
      `${emotion.name}! When someone feels ${emotion.name.toLowerCase()}, look at their face: ${emotion.faceClue} Tip: ${emotion.friendlyTip}`
    );
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b pb-4 border-gray-100">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <span>Empathy Mirror &amp; Face Explorer 🪞</span>
          </h2>
          <p className="text-xs text-gray-500">
            Explore facial expressions to understand what your friends are feeling and how you can support them.
          </p>
        </div>
        <button
          type="button"
          onClick={speakEmotion}
          className="flex items-center gap-1.5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold px-3.5 py-2 text-xs shadow-sm self-start sm:self-center"
        >
          <Volume2 className="h-4 w-4" />
          <span>Explain Expression</span>
        </button>
      </div>

      {/* Emotion Selector Tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {EMOTIONS.map((e) => {
          const isSelected = e.id === selectedId;
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => {
                setSelectedId(e.id);
                playSfx("tap");
              }}
              className={`flex flex-col items-center justify-center rounded-2xl p-3 border-2 transition-all ${
                isSelected
                  ? "border-brand-500 bg-brand-50 shadow-md scale-105"
                  : "border-gray-200 bg-gray-50/70 hover:border-brand-200 text-gray-700"
              }`}
            >
              <span className="text-3xl mb-1">{e.emoji}</span>
              <span className="text-xs font-extrabold">{e.name}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Facial Clue Stage */}
      <div className="grid gap-6 md:grid-cols-12 items-center">
        {/* Left: Animated Face Stage (5 cols) */}
        <div className="md:col-span-5 flex flex-col items-center justify-center rounded-3xl bg-slate-900 p-6 border-4 border-slate-800 shadow-xl">
          {/* SVG Animated Expressive Face */}
          <div className="relative flex h-52 w-52 items-center justify-center">
            {/* Face Base */}
            <div
              className={`absolute inset-0 rounded-full bg-gradient-to-b ${emotion.color} shadow-2xl border-4 border-white/20 transition-all duration-500`}
            />

            {/* SVG Expression features */}
            <svg viewBox="0 0 200 200" className="relative z-10 h-48 w-48 transition-all duration-300">
              {/* Eyebrows */}
              {emotion.eyebrows === "arched" && (
                <>
                  <path d="M 45 65 Q 65 50 85 65" stroke="#374151" strokeWidth="6" strokeLinecap="round" fill="none" />
                  <path d="M 115 65 Q 135 50 155 65" stroke="#374151" strokeWidth="6" strokeLinecap="round" fill="none" />
                </>
              )}
              {emotion.eyebrows === "worried_up" && (
                <>
                  <path d="M 45 55 Q 65 65 85 60" stroke="#374151" strokeWidth="6" strokeLinecap="round" fill="none" />
                  <path d="M 115 60 Q 135 65 155 55" stroke="#374151" strokeWidth="6" strokeLinecap="round" fill="none" />
                </>
              )}
              {emotion.eyebrows === "furrowed_down" && (
                <>
                  <path d="M 45 55 L 85 75" stroke="#1f2937" strokeWidth="7" strokeLinecap="round" fill="none" />
                  <path d="M 155 55 L 115 75" stroke="#1f2937" strokeWidth="7" strokeLinecap="round" fill="none" />
                </>
              )}
              {emotion.eyebrows === "raised_high" && (
                <>
                  <path d="M 45 50 Q 65 35 85 50" stroke="#374151" strokeWidth="6" strokeLinecap="round" fill="none" />
                  <path d="M 115 50 Q 135 35 155 50" stroke="#374151" strokeWidth="6" strokeLinecap="round" fill="none" />
                </>
              )}
              {emotion.eyebrows === "flat" && (
                <>
                  <path d="M 45 65 L 85 65" stroke="#374151" strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d="M 115 65 L 155 65" stroke="#374151" strokeWidth="5" strokeLinecap="round" fill="none" />
                </>
              )}

              {/* Eyes */}
              {emotion.eyes === "squint_happy" && (
                <>
                  <path d="M 50 90 Q 65 75 80 90" stroke="#1f2937" strokeWidth="6" strokeLinecap="round" fill="none" />
                  <path d="M 120 90 Q 135 75 150 90" stroke="#1f2937" strokeWidth="6" strokeLinecap="round" fill="none" />
                </>
              )}
              {emotion.eyes === "droopy_tears" && (
                <>
                  <ellipse cx="65" cy="90" rx="10" ry="12" fill="#1f2937" />
                  <ellipse cx="135" cy="90" rx="10" ry="12" fill="#1f2937" />
                  {/* Tear drop */}
                  <path d="M 65 105 Q 60 120 65 125 Q 70 120 65 105" fill="#38bdf8" />
                </>
              )}
              {emotion.eyes === "tense_stare" && (
                <>
                  <circle cx="65" cy="90" r="11" fill="#111827" />
                  <circle cx="65" cy="88" r="4" fill="#ffffff" />
                  <circle cx="135" cy="90" r="11" fill="#111827" />
                  <circle cx="135" cy="88" r="4" fill="#ffffff" />
                </>
              )}
              {emotion.eyes === "wide" && (
                <>
                  <ellipse cx="65" cy="85" rx="14" ry="16" fill="#ffffff" />
                  <circle cx="65" cy="85" r="9" fill="#111827" />
                  <circle cx="68" cy="82" r="3" fill="#ffffff" />
                  <ellipse cx="135" cy="85" rx="14" ry="16" fill="#ffffff" />
                  <circle cx="135" cy="85" r="9" fill="#111827" />
                  <circle cx="138" cy="82" r="3" fill="#ffffff" />
                </>
              )}
              {emotion.eyes === "soft_closed" && (
                <>
                  <path d="M 50 88 Q 65 100 80 88" stroke="#374151" strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d="M 120 88 Q 135 100 150 88" stroke="#374151" strokeWidth="5" strokeLinecap="round" fill="none" />
                </>
              )}

              {/* Cheeks */}
              {emotion.cheeks === "rosy" && (
                <>
                  <circle cx="45" cy="115" r="12" fill="#f43f5e" opacity="0.35" />
                  <circle cx="155" cy="115" r="12" fill="#f43f5e" opacity="0.35" />
                </>
              )}
              {emotion.cheeks === "flushed_red" && (
                <>
                  <circle cx="45" cy="115" r="16" fill="#dc2626" opacity="0.45" />
                  <circle cx="155" cy="115" r="16" fill="#dc2626" opacity="0.45" />
                </>
              )}

              {/* Mouth */}
              {emotion.mouth === "big_smile" && (
                <path d="M 55 125 Q 100 170 145 125" stroke="#1f2937" strokeWidth="7" strokeLinecap="round" fill="#ffffff" />
              )}
              {emotion.mouth === "gentle_smile" && (
                <path d="M 65 130 Q 100 155 135 130" stroke="#1f2937" strokeWidth="6" strokeLinecap="round" fill="none" />
              )}
              {emotion.mouth === "frown_down" && (
                <path d="M 65 145 Q 100 120 135 145" stroke="#1f2937" strokeWidth="6" strokeLinecap="round" fill="none" />
              )}
              {emotion.mouth === "open_O" && (
                <ellipse cx="100" cy="135" rx="16" ry="22" stroke="#1f2937" strokeWidth="6" fill="#111827" />
              )}
              {emotion.mouth === "tight_flat" && (
                <path d="M 70 135 L 130 135" stroke="#111827" strokeWidth="7" strokeLinecap="round" fill="none" />
              )}
              {emotion.mouth === "wavy_worried" && (
                <path d="M 65 140 Q 80 130 100 140 Q 120 150 135 140" stroke="#1f2937" strokeWidth="6" strokeLinecap="round" fill="none" />
              )}
            </svg>
          </div>

          <span className="mt-3 text-sm font-extrabold text-white flex items-center gap-1.5">
            <span>{emotion.emoji}</span>
            <span>{emotion.name} Expression</span>
          </span>
        </div>

        {/* Right: Empathy Decoding Guide (7 cols) */}
        <div className="md:col-span-7 space-y-4">
          {/* Facial Clues Card */}
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-800 flex items-center gap-1.5">
              <span>👀 What to Look for on Their Face:</span>
            </h4>
            <p className="mt-1 text-xs text-sky-950 font-medium leading-relaxed">{emotion.faceClue}</p>
          </div>

          {/* Body Language Clues Card */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
              <span>🧍 Body Language &amp; Movements:</span>
            </h4>
            <p className="mt-1 text-xs text-amber-950 font-medium leading-relaxed">{emotion.bodyClue}</p>
          </div>

          {/* Empathy Action Card */}
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <span>💚 How You Can Be a Great Friend:</span>
            </h4>
            <p className="mt-1 text-xs text-emerald-950 font-medium leading-relaxed">{emotion.friendlyTip}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
