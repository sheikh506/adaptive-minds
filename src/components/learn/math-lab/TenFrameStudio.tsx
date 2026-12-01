"use client";

import { useState, useCallback, useEffect } from "react";
import { Sparkles, RotateCcw, Volume2, CheckCircle2, Trophy, HelpCircle, Plus, Minus, ArrowRight } from "lucide-react";
import { say, stopSpeaking } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";
import { awardSticker } from "@/lib/stickers";

export type CounterKind = "star" | "bear" | "coin" | "apple" | "blue-gem" | "red-gem";

const COUNTER_ITEMS: { id: CounterKind; label: string; emoji: string; color: string }[] = [
  { id: "star", label: "Stars", emoji: "⭐️", color: "bg-amber-100 border-amber-300 text-amber-500" },
  { id: "bear", label: "Bears", emoji: "🧸", color: "bg-orange-100 border-orange-300 text-orange-500" },
  { id: "coin", label: "Coins", emoji: "🪙", color: "bg-yellow-100 border-yellow-300 text-yellow-600" },
  { id: "apple", label: "Apples", emoji: "🍎", color: "bg-red-100 border-red-300 text-red-500" },
  { id: "blue-gem", label: "Blue Gems", emoji: "💎", color: "bg-sky-100 border-sky-300 text-sky-500" },
  { id: "red-gem", label: "Red Gems", emoji: "🍒", color: "bg-rose-100 border-rose-300 text-rose-500" },
];

type StudioMode = "explore" | "make-number" | "friends-of-10" | "add-sub";

export default function TenFrameStudio() {
  const [mode, setMode] = useState<StudioMode>("explore");
  const [doubleFrame, setDoubleFrame] = useState(false);
  const [counterKind, setCounterKind] = useState<CounterKind>("star");
  const [secondaryKind, setSecondaryKind] = useState<CounterKind>("red-gem");

  // Grid state: Array of slots (10 or 20) with null or CounterKind
  const totalSlots = doubleFrame ? 20 : 10;
  const [slots, setSlots] = useState<(CounterKind | null)[]>(() => Array(10).fill(null));

  // Challenge state
  const [targetNumber, setTargetNumber] = useState(6);
  const [initialCount, setInitialCount] = useState(4);
  const [addTermA, setAddTermA] = useState(4);
  const [addTermB, setAddTermB] = useState(3);
  const [score, setScore] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Resize slots when doubleFrame changes
  useEffect(() => {
    setSlots((prev) => {
      if (doubleFrame && prev.length < 20) {
        return [...prev, ...Array(20 - prev.length).fill(null)];
      }
      if (!doubleFrame && prev.length > 10) {
        return prev.slice(0, 10);
      }
      return prev;
    });
  }, [doubleFrame]);

  // Counts
  const placedCount = slots.filter(Boolean).length;
  const primaryCount = slots.filter((s) => s === counterKind).length;
  const secondaryCount = slots.filter((s) => s === secondaryKind).length;
  const remainingToTen = Math.max(0, 10 - placedCount);

  // Subitizing breakdown for single 10-frame (top row vs bottom row)
  const topRowPlaced = slots.slice(0, 5).filter(Boolean).length;
  const bottomRowPlaced = slots.slice(5, 10).filter(Boolean).length;

  const currentItem = COUNTER_ITEMS.find((c) => c.id === counterKind) ?? COUNTER_ITEMS[0];
  const secondItem = COUNTER_ITEMS.find((c) => c.id === secondaryKind) ?? COUNTER_ITEMS[5];

  // Start a new challenge round
  const startChallenge = useCallback(
    (newMode: StudioMode) => {
      setMode(newMode);
      setIsSuccess(false);
      setFeedback(null);

      if (newMode === "make-number") {
        const max = doubleFrame ? 18 : 10;
        const target = Math.floor(Math.random() * (max - 2)) + 2;
        setTargetNumber(target);
        setSlots(Array(doubleFrame ? 20 : 10).fill(null));
        say(`Can you place ${target} ${currentItem.label.toLowerCase()} on the ten-frame?`);
      } else if (newMode === "friends-of-10") {
        setDoubleFrame(false);
        const given = Math.floor(Math.random() * 8) + 1; // 1 to 8
        setInitialCount(given);
        const newSlots: (CounterKind | null)[] = Array(10).fill(null);
        for (let i = 0; i < given; i++) {
          newSlots[i] = counterKind;
        }
        setSlots(newSlots);
        const needed = 10 - given;
        say(
          `We have ${given} ${currentItem.label.toLowerCase()}. How many more do we need to make 10? Place them with ${secondItem.label.toLowerCase()}!`
        );
      } else if (newMode === "add-sub") {
        setDoubleFrame(false);
        const a = Math.floor(Math.random() * 5) + 1; // 1 to 5
        const b = Math.floor(Math.random() * (10 - a)) + 1; // sum <= 10
        setAddTermA(a);
        setAddTermB(b);
        setSlots(Array(10).fill(null));
        say(`Let's solve ${a} plus ${b}! Place ${a} ${currentItem.label.toLowerCase()} and ${b} ${secondItem.label.toLowerCase()}!`);
      } else {
        say("Welcome to the Ten-Frame Studio! Tap slots to place and count tokens.");
      }
    },
    [currentItem.label, doubleFrame, counterKind, secondItem.label]
  );

  // Toggle slot on click
  const toggleSlot = (index: number) => {
    playSfx("tap");
    setSlots((prev) => {
      const next = [...prev];
      if (next[index]) {
        next[index] = null;
      } else {
        // In Friends of 10 or Add mode, secondary items can be used
        if (mode === "friends-of-10" && index >= initialCount) {
          next[index] = secondaryKind;
        } else if (mode === "add-sub" && primaryCount >= addTermA && secondaryCount < addTermB) {
          next[index] = secondaryKind;
        } else {
          next[index] = counterKind;
        }
      }
      return next;
    });
  };

  // Check answers
  const checkAnswer = () => {
    if (mode === "make-number") {
      if (placedCount === targetNumber) {
        playSfx("win");
        setIsSuccess(true);
        setScore((s) => s + 1);
        setFeedback(`Fantastic! You placed exactly ${targetNumber} ${currentItem.label.toLowerCase()}!`);
        say(`Fantastic! You placed exactly ${targetNumber} ${currentItem.label.toLowerCase()}!`);
        if (score + 1 >= 5) awardSticker("math:ten-frame");
      } else {
        playSfx("gentle");
        const diff = targetNumber - placedCount;
        const msg = diff > 0 ? `You have ${placedCount}. Add ${diff} more!` : `You have ${placedCount}. Remove ${-diff}!`;
        setFeedback(msg);
        say(msg);
      }
    } else if (mode === "friends-of-10") {
      const needed = 10 - initialCount;
      const userAdded = secondaryCount;
      if (placedCount === 10 && userAdded === needed) {
        playSfx("win");
        setIsSuccess(true);
        setScore((s) => s + 1);
        setFeedback(`Brilliant! ${initialCount} + ${needed} = 10! You made 10!`);
        say(`Brilliant! ${initialCount} plus ${needed} equals 10! You made a full ten-frame!`);
        if (score + 1 >= 5) awardSticker("math:ten-frame");
      } else {
        playSfx("gentle");
        setFeedback(`We need a full ten frame! Add ${10 - placedCount} more!`);
        say(`We need a full ten frame! Add ${10 - placedCount} more to make 10.`);
      }
    } else if (mode === "add-sub") {
      const expectedTotal = addTermA + addTermB;
      if (placedCount === expectedTotal && primaryCount === addTermA && secondaryCount === addTermB) {
        playSfx("win");
        setIsSuccess(true);
        setScore((s) => s + 1);
        setFeedback(`Super math work! ${addTermA} + ${addTermB} = ${expectedTotal}!`);
        say(`Super math work! ${addTermA} plus ${addTermB} equals ${expectedTotal}!`);
        if (score + 1 >= 5) awardSticker("math:ten-frame");
      } else {
        playSfx("gentle");
        setFeedback(`Check your counters: place ${addTermA} ${currentItem.label.toLowerCase()} and ${addTermB} ${secondItem.label.toLowerCase()}!`);
        say(`Check your counters: place ${addTermA} and ${addTermB} to make ${expectedTotal}!`);
      }
    }
  };

  // Quick tools
  const fillFive = () => {
    playSfx("pop");
    setSlots((prev) => {
      const next = [...prev];
      for (let i = 0; i < 5; i++) next[i] = counterKind;
      return next;
    });
  };

  const fillTen = () => {
    playSfx("pop");
    setSlots((prev) => {
      const next = [...prev];
      for (let i = 0; i < 10; i++) next[i] = counterKind;
      return next;
    });
  };

  const clearAll = () => {
    playSfx("pop");
    setSlots(Array(doubleFrame ? 20 : 10).fill(null));
    setIsSuccess(false);
    setFeedback(null);
  };

  const readAloudExplanation = () => {
    if (doubleFrame) {
      say(`You have ${placedCount} tokens out of 20 spaces.`);
    } else {
      say(
        `You have ${topRowPlaced} in the top row and ${bottomRowPlaced} in the bottom row. Total is ${placedCount}. You need ${remainingToTen} more to make 10.`
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => startChallenge("explore")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "explore" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            🔍 Free Explore
          </button>
          <button
            type="button"
            onClick={() => startChallenge("make-number")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "make-number" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            🎯 Make the Number
          </button>
          <button
            type="button"
            onClick={() => startChallenge("friends-of-10")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "friends-of-10" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            🤝 Friends of 10
          </button>
          <button
            type="button"
            onClick={() => startChallenge("add-sub")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "add-sub" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            ➕ Add & Compare
          </button>
        </div>

        {/* Score & Double frame toggle */}
        <div className="flex items-center gap-3">
          {mode !== "explore" && (
            <div className="flex items-center gap-1.5 rounded-2xl bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-800 border border-amber-200">
              <Trophy className="h-4 w-4 text-amber-500" />
              <span>Score: {score}</span>
            </div>
          )}
          {mode === "explore" && (
            <button
              type="button"
              onClick={() => setDoubleFrame(!doubleFrame)}
              className="rounded-2xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 shadow-xs hover:bg-gray-50"
            >
              {doubleFrame ? "10-Frame Mode" : "Double 20-Frame"}
            </button>
          )}
        </div>
      </div>

      {/* Challenge Instruction Card */}
      {mode !== "explore" && (
        <div className="rounded-3xl bg-gradient-to-r from-indigo-50 to-brand-50/60 p-4 sm:p-5 border-2 border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xl" aria-hidden="true">
                {mode === "make-number" ? "🎯" : mode === "friends-of-10" ? "🤝" : "➕"}
              </span>
              <h3 className="text-lg font-black text-gray-900">
                {mode === "make-number" && `Make the number: ${targetNumber}`}
                {mode === "friends-of-10" && `Make 10: We have ${initialCount}. How many more?`}
                {mode === "add-sub" && `Solve: ${addTermA} + ${addTermB} = ?`}
              </h3>
            </div>
            <p className="text-xs font-semibold text-gray-600">
              {mode === "make-number" && `Tap ${targetNumber} squares to fill the ten-frame!`}
              {mode === "friends-of-10" && `Fill the empty spaces with ${secondItem.emoji} to complete the ten-frame!`}
              {mode === "add-sub" && `Place ${addTermA} ${currentItem.emoji} and ${addTermB} ${secondItem.emoji} on the frame!`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (mode === "make-number") say(`Place ${targetNumber} ${currentItem.label.toLowerCase()} on the ten-frame.`);
                if (mode === "friends-of-10") say(`We have ${initialCount}. How many more to make 10?`);
                if (mode === "add-sub") say(`Solve ${addTermA} plus ${addTermB}.`);
              }}
              className="rounded-2xl bg-white p-2 text-indigo-700 shadow-xs hover:bg-indigo-50 border border-indigo-200"
              title="Hear instruction aloud"
            >
              <Volume2 className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={checkAnswer}
              className="btn-chunky bg-brand-500 px-5 py-2.5 text-sm font-black text-white hover:bg-brand-600 shadow-md"
            >
              Check Answer
            </button>
          </div>
        </div>
      )}

      {/* Token Picker & Quick Fill Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-50/80 p-3 rounded-2xl border border-gray-100">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-500">Token:</span>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {COUNTER_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCounterKind(item.id)}
                className={`flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold transition-all ${
                  counterKind === item.id
                    ? "bg-white shadow-xs border-2 border-brand-500 scale-105"
                    : "bg-transparent text-gray-600 hover:bg-white/80"
                }`}
              >
                <span className="text-base">{item.emoji}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={fillFive}
            className="rounded-xl bg-white px-2.5 py-1 text-xs font-bold text-gray-700 shadow-xs hover:bg-gray-100 border border-gray-200"
          >
            +5 (Row)
          </button>
          <button
            type="button"
            onClick={fillTen}
            className="rounded-xl bg-white px-2.5 py-1 text-xs font-bold text-gray-700 shadow-xs hover:bg-gray-100 border border-gray-200"
          >
            Fill 10
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="rounded-xl bg-white p-1 text-gray-500 shadow-xs hover:bg-rose-50 hover:text-rose-600 border border-gray-200"
            title="Clear all tokens"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Interactive Ten-Frame Container */}
      <div className="flex flex-col items-center justify-center gap-6 py-2">
        {/* Frame 1 (1–10) */}
        <div className="w-full max-w-xl rounded-3xl bg-amber-50/50 p-4 sm:p-6 border-4 border-amber-300 shadow-md space-y-3">
          <div className="flex items-center justify-between text-xs font-black text-amber-900/70">
            <span>Ten-Frame 1 (5 + 5)</span>
            <span>Count: {slots.slice(0, 10).filter(Boolean).length} / 10</span>
          </div>

          <div className="grid grid-rows-2 grid-cols-5 gap-2.5 sm:gap-3">
            {slots.slice(0, 10).map((token, idx) => {
              const item = token ? COUNTER_ITEMS.find((c) => c.id === token) : null;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleSlot(idx)}
                  className={`relative flex h-16 sm:h-20 items-center justify-center rounded-2xl border-2 transition-all hover:scale-105 active:scale-95 ${
                    token
                      ? "border-amber-400 bg-white shadow-sm"
                      : "border-dashed border-amber-300/80 bg-white/60 hover:bg-amber-100/50"
                  }`}
                  aria-label={`Slot ${idx + 1}: ${token ? item?.label : "empty"}`}
                >
                  <span className="absolute top-1 left-1.5 text-[10px] font-bold text-amber-400/80">
                    {idx + 1}
                  </span>
                  {item && <span className="text-3xl sm:text-4xl animate-in zoom-in">{item.emoji}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Frame 2 (11–20) when in Double Frame mode */}
        {doubleFrame && (
          <div className="w-full max-w-xl rounded-3xl bg-indigo-50/50 p-4 sm:p-6 border-4 border-indigo-300 shadow-md space-y-3 animate-in fade-in">
            <div className="flex items-center justify-between text-xs font-black text-indigo-900/70">
              <span>Ten-Frame 2 (11–20)</span>
              <span>Count: {slots.slice(10, 20).filter(Boolean).length} / 10</span>
            </div>

            <div className="grid grid-rows-2 grid-cols-5 gap-2.5 sm:gap-3">
              {slots.slice(10, 20).map((token, idx) => {
                const actualIdx = idx + 10;
                const item = token ? COUNTER_ITEMS.find((c) => c.id === token) : null;
                return (
                  <button
                    key={actualIdx}
                    type="button"
                    onClick={() => toggleSlot(actualIdx)}
                    className={`relative flex h-16 sm:h-20 items-center justify-center rounded-2xl border-2 transition-all hover:scale-105 active:scale-95 ${
                      token
                        ? "border-indigo-400 bg-white shadow-sm"
                        : "border-dashed border-indigo-300/80 bg-white/60 hover:bg-indigo-100/50"
                    }`}
                    aria-label={`Slot ${actualIdx + 1}: ${token ? item?.label : "empty"}`}
                  >
                    <span className="absolute top-1 left-1.5 text-[10px] font-bold text-indigo-400/80">
                      {actualIdx + 1}
                    </span>
                    {item && <span className="text-3xl sm:text-4xl animate-in zoom-in">{item.emoji}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Subitizing & Equation Live Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Total Count */}
        <div className="rounded-2xl bg-white p-4 border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Tokens</p>
            <p className="text-3xl font-black text-gray-900">{placedCount}</p>
          </div>
          <button
            type="button"
            onClick={readAloudExplanation}
            className="rounded-full bg-brand-50 p-2 text-brand-600 hover:bg-brand-100"
            title="Read count details aloud"
          >
            <Volume2 className="h-5 w-5" />
          </button>
        </div>

        {/* Structure Breakdown */}
        <div className="rounded-2xl bg-white p-4 border border-gray-200 shadow-xs">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Row Split</p>
          <div className="flex items-center gap-2 mt-1 font-extrabold text-gray-800 text-lg">
            <span>{topRowPlaced} (Top)</span>
            <span className="text-gray-300">+</span>
            <span>{bottomRowPlaced} (Bottom)</span>
            <span className="text-gray-300">=</span>
            <span className="text-brand-600">{placedCount}</span>
          </div>
        </div>

        {/* Friends of 10 Math Sentence */}
        <div className="rounded-2xl bg-white p-4 border border-gray-200 shadow-xs">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ten-Bond Formula</p>
          <div className="flex items-center gap-1.5 mt-1 font-extrabold text-gray-800 text-lg">
            <span className="text-emerald-600">{Math.min(10, placedCount)}</span>
            <span className="text-gray-300">+</span>
            <span className="text-amber-600">{remainingToTen}</span>
            <span className="text-gray-300">=</span>
            <span className="text-brand-600 font-black">10</span>
          </div>
        </div>
      </div>

      {/* Feedback banner */}
      {feedback && (
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl p-4 border-2 transition-all ${
            isSuccess ? "bg-emerald-50 border-emerald-300 text-emerald-900" : "bg-amber-50 border-amber-300 text-amber-900"
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">
              {isSuccess ? "🎉" : "💡"}
            </span>
            <p className="text-sm font-extrabold">{feedback}</p>
          </div>
          {isSuccess && (
            <button
              type="button"
              onClick={() => startChallenge(mode)}
              className="btn-chunky bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 shadow-sm"
            >
              Next Challenge <ArrowRight className="inline h-3.5 w-3.5 ml-1" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
