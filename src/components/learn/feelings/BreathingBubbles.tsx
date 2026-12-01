"use client";

import { useState, useEffect, useRef } from "react";
import { say, stopSpeaking } from "@/components/fun/voice";
import { Play, Pause, RotateCcw, Volume2, Sparkles, Heart } from "lucide-react";
import { playSfx } from "@/components/fun/sfx";

type BreathingPattern = "box" | "calm_478" | "star";

interface PatternConfig {
  id: BreathingPattern;
  name: string;
  emoji: string;
  description: string;
  phases: { name: "Breathe In" | "Hold" | "Breathe Out" | "Rest"; seconds: number; cue: string }[];
}

const PATTERNS: PatternConfig[] = [
  {
    id: "box",
    name: "Box Breathing",
    emoji: "📦",
    description: "4-4-4-4 square pacing. Great for calming racing thoughts and resetting focus.",
    phases: [
      { name: "Breathe In", seconds: 4, cue: "Breathe in through your nose..." },
      { name: "Hold", seconds: 4, cue: "Hold your breath gently..." },
      { name: "Breathe Out", seconds: 4, cue: "Slowly breathe out through your mouth..." },
      { name: "Rest", seconds: 4, cue: "Rest and pause..." },
    ],
  },
  {
    id: "calm_478",
    name: "4-7-8 Deep Calm",
    emoji: "🧘",
    description: "Relaxing deep breath pacing to soothe big feelings or prepare for rest.",
    phases: [
      { name: "Breathe In", seconds: 4, cue: "Breathe in deeply..." },
      { name: "Hold", seconds: 7, cue: "Hold your peaceful breath..." },
      { name: "Breathe Out", seconds: 8, cue: "Gently sigh it all out..." },
    ],
  },
  {
    id: "star",
    name: "Rainbow Star Breathing",
    emoji: "⭐",
    description: "Gentle 5-second rhythmic breathing to feel grounded and steady.",
    phases: [
      { name: "Breathe In", seconds: 5, cue: "Breathe in bright energy..." },
      { name: "Breathe Out", seconds: 5, cue: "Breathe out all your worries..." },
    ],
  },
];

export default function BreathingBubbles() {
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern>("box");
  const [isActive, setIsActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  const pattern = PATTERNS.find((p) => p.id === selectedPattern)!;
  const currentPhase = pattern.phases[phaseIdx];

  // Reset when pattern changes
  useEffect(() => {
    setIsActive(false);
    setPhaseIdx(0);
    setSecondsRemaining(pattern.phases[0].seconds);
    setCyclesCompleted(0);
    stopSpeaking();
  }, [pattern]);

  // Main countdown timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (isActive) {
      timer = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            // Advance phase
            const nextIdx = (phaseIdx + 1) % pattern.phases.length;
            if (nextIdx === 0) {
              setCyclesCompleted((c) => c + 1);
              playSfx("correct");
            } else {
              playSfx("tap");
            }
            setPhaseIdx(nextIdx);
            const nextSeconds = pattern.phases[nextIdx].seconds;
            say(pattern.phases[nextIdx].cue);
            return nextSeconds;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isActive, phaseIdx, pattern]);

  const toggleActive = () => {
    if (!isActive) {
      setIsActive(true);
      say(currentPhase.cue);
    } else {
      setIsActive(false);
      stopSpeaking();
    }
  };

  const resetExercise = () => {
    setIsActive(false);
    stopSpeaking();
    setPhaseIdx(0);
    setSecondsRemaining(pattern.phases[0].seconds);
    setCyclesCompleted(0);
  };

  // Determine scale and glow animation for bubble
  const isExpanding = currentPhase.name === "Breathe In";
  const isHolding = currentPhase.name === "Hold";
  const isShrinking = currentPhase.name === "Breathe Out";

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b pb-4 border-gray-100">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <span>Mindful Breathing Bubbles 🫧</span>
          </h2>
          <p className="text-xs text-gray-500">
            Follow the gentle breathing bubble to soothe your body and calm big feelings.
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-2xl bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800">
          <Heart className="h-4 w-4 text-rose-500 fill-current" />
          <span>{cyclesCompleted} Mindful Breaths Taken</span>
        </div>
      </div>

      {/* Pattern Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {PATTERNS.map((p) => {
          const isSelected = p.id === selectedPattern;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPattern(p.id)}
              className={`flex flex-col items-start rounded-2xl p-3.5 border-2 text-left transition-all ${
                isSelected
                  ? "border-brand-500 bg-brand-50/70 shadow-sm"
                  : "border-gray-200 bg-white hover:border-brand-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">{p.emoji}</span>
                <span className="font-extrabold text-gray-900 text-sm">{p.name}</span>
              </div>
              <p className="text-[11px] text-gray-500 mt-1 leading-snug">{p.description}</p>
            </button>
          );
        })}
      </div>

      {/* Central Visual Bubble Stage */}
      <div className="flex flex-col items-center justify-center rounded-3xl bg-slate-900 p-8 shadow-xl border-4 border-slate-800 text-center min-h-80 relative overflow-hidden">
        {/* Soft Background Pulse Ring */}
        <div
          className={`absolute rounded-full transition-all duration-1000 ${
            isExpanding
              ? "h-96 w-96 bg-sky-500/10 scale-125"
              : isHolding
              ? "h-80 w-80 bg-purple-500/15 scale-110"
              : isShrinking
              ? "h-48 w-48 bg-teal-500/10 scale-75"
              : "h-64 w-64 bg-slate-800"
          }`}
        />

        {/* Dynamic Breathing Bubble Orb */}
        <div
          className={`relative z-10 flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center rounded-full text-white shadow-2xl border-4 transition-all duration-1000 ${
            isExpanding
              ? "bg-gradient-to-tr from-sky-400 via-indigo-500 to-purple-500 border-sky-300 scale-110 shadow-sky-400/40"
              : isHolding
              ? "bg-gradient-to-tr from-purple-500 via-indigo-600 to-teal-500 border-purple-300 scale-105 shadow-purple-400/40"
              : isShrinking
              ? "bg-gradient-to-tr from-teal-500 via-emerald-600 to-sky-600 border-teal-300 scale-90 shadow-teal-400/30"
              : "bg-slate-800 border-slate-700"
          }`}
        >
          <div className="space-y-1">
            <span className="text-3xl block">
              {isExpanding ? "🌬️" : isHolding ? "✨" : isShrinking ? "💨" : "🫧"}
            </span>
            <span className="text-lg sm:text-xl font-extrabold block tracking-wide">
              {isActive ? currentPhase.name : "Tap Start"}
            </span>
            {isActive && (
              <span className="text-3xl font-extrabold font-mono block text-white/90">
                {secondsRemaining}s
              </span>
            )}
          </div>
        </div>

        {/* Phase Guidance subtitle */}
        <p className="relative z-10 mt-6 text-sm font-bold text-sky-200 min-h-6">
          {isActive ? currentPhase.cue : "Take a comfortable seat and follow the rhythm."}
        </p>

        {/* Pacing Progress Dots */}
        <div className="relative z-10 mt-4 flex items-center justify-center gap-2">
          {pattern.phases.map((ph, idx) => (
            <div
              key={idx}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
                phaseIdx === idx && isActive
                  ? "bg-white text-slate-900 shadow-md scale-105"
                  : "bg-slate-800 text-slate-400 border border-slate-700"
              }`}
            >
              {ph.name} ({ph.seconds}s)
            </div>
          ))}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={toggleActive}
          className={`flex items-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-extrabold text-white shadow-lg transition-transform active:scale-95 ${
            isActive ? "bg-amber-500 hover:bg-amber-600" : "bg-brand-500 hover:bg-brand-600"
          }`}
        >
          {isActive ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
          <span>{isActive ? "Pause Breath" : "Start Mindful Breathing"}</span>
        </button>

        <button
          type="button"
          onClick={resetExercise}
          className="flex items-center gap-1.5 rounded-2xl border border-gray-300 bg-white px-5 py-3.5 text-xs font-bold text-gray-700 hover:bg-gray-100"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
