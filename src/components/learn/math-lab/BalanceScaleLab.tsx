"use client";

import { useState, useCallback, useMemo } from "react";
import { Sparkles, Trophy, RotateCcw, Volume2, ArrowRight, HelpCircle, Scale, CheckCircle2, Plus } from "lucide-react";
import { say, stopSpeaking } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";
import { awardSticker } from "@/lib/stickers";

export interface WeightItem {
  id: string;
  label: string;
  weight: number;
  emoji: string;
  color: string;
}

const AVAILABLE_WEIGHTS: WeightItem[] = [
  { id: "w1", label: "1 kg", weight: 1, emoji: "🟡", color: "bg-amber-100 text-amber-800 border-amber-300" },
  { id: "w2", label: "2 kg", weight: 2, emoji: "🟠", color: "bg-orange-100 text-orange-800 border-orange-300" },
  { id: "w3", label: "3 kg", weight: 3, emoji: "🟣", color: "bg-purple-100 text-purple-800 border-purple-300" },
  { id: "w5", label: "5 kg", weight: 5, emoji: "🔵", color: "bg-sky-100 text-sky-800 border-sky-300" },
  { id: "w10", label: "10 kg", weight: 10, emoji: "🟢", color: "bg-emerald-100 text-emerald-800 border-emerald-300" },
  { id: "apple", label: "Apple", weight: 2, emoji: "🍎", color: "bg-red-50 text-red-800 border-red-200" },
  { id: "bear", label: "Teddy", weight: 4, emoji: "🧸", color: "bg-amber-50 text-amber-900 border-amber-200" },
  { id: "gift", label: "Gift Box", weight: 6, emoji: "🎁", color: "bg-rose-50 text-rose-800 border-rose-200" },
  { id: "melon", label: "Watermelon", weight: 8, emoji: "🍉", color: "bg-green-50 text-green-800 border-green-200" },
];

type ScaleMode = "explore" | "equalize" | "mystery";

export default function BalanceScaleLab() {
  const [mode, setMode] = useState<ScaleMode>("explore");
  const [leftItems, setLeftItems] = useState<WeightItem[]>([]);
  const [rightItems, setRightItems] = useState<WeightItem[]>([]);

  // Challenge states
  const [targetWeight, setTargetWeight] = useState(7);
  const [mysteryWeight, setMysteryWeight] = useState(5);
  const [knownLeftAddon, setKnownLeftAddon] = useState(3);
  const [score, setScore] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Compute Total Weights
  const leftTotal = useMemo(() => {
    let sum = leftItems.reduce((acc, it) => acc + it.weight, 0);
    if (mode === "mystery") sum += mysteryWeight;
    return sum;
  }, [leftItems, mode, mysteryWeight]);

  const rightTotal = useMemo(() => {
    return rightItems.reduce((acc, it) => acc + it.weight, 0);
  }, [rightItems]);

  // Physical Angle of Tilt (-15 to +15 deg)
  const diff = rightTotal - leftTotal;
  const tiltAngle = Math.max(-14, Math.min(14, diff * 2.5));

  // Height offsets for left and right hanging pans based on tilt
  // left rises when diff > 0, dips when diff < 0
  const leftPanY = 80 - tiltAngle * 2.2;
  const rightPanY = 80 + tiltAngle * 2.2;

  // Add Item to Left or Right Pan
  const addItem = (item: WeightItem, side: "left" | "right") => {
    playSfx("tap");
    setIsSuccess(false);
    setFeedback(null);
    if (side === "left") {
      setLeftItems((prev) => [...prev, item]);
    } else {
      setRightItems((prev) => [...prev, item]);
    }
  };

  // Remove Item
  const removeItem = (index: number, side: "left" | "right") => {
    playSfx("pop");
    setIsSuccess(false);
    setFeedback(null);
    if (side === "left") {
      setLeftItems((prev) => prev.filter((_, i) => i !== index));
    } else {
      setRightItems((prev) => prev.filter((_, i) => i !== index));
    }
  };

  // Clear Pans
  const clearPans = () => {
    playSfx("pop");
    setLeftItems([]);
    setRightItems([]);
    setIsSuccess(false);
    setFeedback(null);
  };

  // Start a new Challenge
  const startChallenge = useCallback((newMode: ScaleMode) => {
    setMode(newMode);
    setIsSuccess(false);
    setFeedback(null);
    setRightItems([]);

    if (newMode === "equalize") {
      const targets = [5, 6, 7, 8, 9, 10, 12];
      const target = targets[Math.floor(Math.random() * targets.length)];
      setTargetWeight(target);

      // Prepopulate left pan with a concrete set of items equaling target
      if (target === 6) {
        setLeftItems([{ id: "gift", label: "Gift Box", weight: 6, emoji: "🎁", color: "bg-rose-50 text-rose-800 border-rose-200" }]);
      } else if (target === 8) {
        setLeftItems([{ id: "melon", label: "Watermelon", weight: 8, emoji: "🍉", color: "bg-green-50 text-green-800 border-green-200" }]);
      } else {
        const item1 = AVAILABLE_WEIGHTS.find((w) => w.weight === Math.floor(target / 2)) || AVAILABLE_WEIGHTS[0];
        const item2 = AVAILABLE_WEIGHTS.find((w) => w.weight === target - item1.weight) || AVAILABLE_WEIGHTS[1];
        setLeftItems([item1, item2]);
      }
      say(`The left pan weighs ${target} kg. Add weights to the right pan until the scales are balanced!`);
    } else if (newMode === "mystery") {
      const hiddenVal = Math.floor(Math.random() * 6) + 2; // 2 to 7 kg
      const addon = Math.floor(Math.random() * 4) + 1; // 1 to 4 kg
      setMysteryWeight(hiddenVal);
      setKnownLeftAddon(addon);

      // Left pan has the addon item
      const addonItem = AVAILABLE_WEIGHTS.find((w) => w.weight === addon) || AVAILABLE_WEIGHTS[0];
      setLeftItems([addonItem]);

      // Right pan starts with the full sum
      const total = hiddenVal + addon;
      const wA = AVAILABLE_WEIGHTS.find((w) => w.weight === Math.floor(total / 2)) || AVAILABLE_WEIGHTS[0];
      const wB = AVAILABLE_WEIGHTS.find((w) => w.weight === total - wA.weight) || AVAILABLE_WEIGHTS[1];
      setRightItems([wA, wB]);

      say(`Mystery Box Detective! The scale is balanced at ${total} kg. The left pan has the mystery box plus ${addon} kg. What is inside the mystery box?`);
    } else {
      setLeftItems([]);
      say("Welcome to the Balance Scale Lab! Put items on the left and right pans to see which is heavier!");
    }
  }, []);

  // Check Equalize answer
  const checkBalance = () => {
    if (leftTotal === rightTotal && leftTotal > 0) {
      playSfx("win");
      setIsSuccess(true);
      setScore((s) => s + 1);
      setFeedback(`Perfect Balance! Both sides equal ${leftTotal} kg!`);
      say(`Perfect Balance! Both sides equal ${leftTotal} kilograms! Great mathematics!`);
      if (score + 1 >= 5) awardSticker("math:balance-scale");
    } else if (leftTotal > rightTotal) {
      playSfx("gentle");
      const diff = leftTotal - rightTotal;
      setFeedback(`Left side is heavier by ${diff} kg! Add more weights to the right!`);
      say(`The left side is heavier. Add ${diff} more kilograms to the right side.`);
    } else {
      playSfx("gentle");
      const diff = rightTotal - leftTotal;
      setFeedback(`Right side is heavier by ${diff} kg! Remove or adjust weights!`);
      say(`The right side is heavier. Remove ${diff} kilograms from the right.`);
    }
  };

  // Mystery Box guess answer
  const guessMystery = (val: number) => {
    if (val === mysteryWeight) {
      playSfx("win");
      setIsSuccess(true);
      setScore((s) => s + 1);
      setFeedback(`Awesome Detective! The Mystery Box weighs exactly ${mysteryWeight} kg! (${rightTotal} - ${knownLeftAddon} = ${mysteryWeight})`);
      say(`Awesome Detective! The Mystery Box weighs exactly ${mysteryWeight} kilograms!`);
      if (score + 1 >= 5) awardSticker("math:balance-scale");
    } else {
      playSfx("gentle");
      setFeedback(`Good try! If total is ${rightTotal} kg and we subtract ${knownLeftAddon} kg, what is left?`);
      say(`Good try! Think about subtraction: ${rightTotal} minus ${knownLeftAddon}.`);
    }
  };

  const readScaleStatus = () => {
    if (leftTotal === rightTotal) {
      say(`The scale is perfectly balanced! Both sides weigh ${leftTotal} kilograms.`);
    } else if (leftTotal > rightTotal) {
      say(`The left side is heavier! Left weighs ${leftTotal} kg, while right weighs ${rightTotal} kg.`);
    } else {
      say(`The right side is heavier! Right weighs ${rightTotal} kg, while left weighs ${leftTotal} kg.`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => startChallenge("explore")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "explore" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            🔍 Free Balance
          </button>
          <button
            type="button"
            onClick={() => startChallenge("equalize")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "equalize" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            ⚖️ Equalize the Scales
          </button>
          <button
            type="button"
            onClick={() => startChallenge("mystery")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "mystery" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            ❓ Mystery Box Detective
          </button>
        </div>

        {/* Score & Clear */}
        <div className="flex items-center gap-3">
          {mode !== "explore" && (
            <div className="flex items-center gap-1.5 rounded-2xl bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-800 border border-amber-200">
              <Trophy className="h-4 w-4 text-amber-500" />
              <span>Score: {score}</span>
            </div>
          )}
          <button
            type="button"
            onClick={clearPans}
            className="flex items-center gap-1 rounded-2xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 shadow-xs hover:bg-rose-50 hover:text-rose-600"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Pans</span>
          </button>
        </div>
      </div>

      {/* Challenge Instruction Card */}
      {mode !== "explore" && (
        <div className="rounded-3xl bg-gradient-to-r from-emerald-50 to-teal-50 p-4 sm:p-5 border-2 border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xl" aria-hidden="true">
                {mode === "equalize" ? "⚖️" : "❓"}
              </span>
              <h3 className="text-lg font-black text-gray-900">
                {mode === "equalize" && `Balance the Scale: Make the right side equal ${leftTotal} kg!`}
                {mode === "mystery" && `Find the Mystery Box weight: ? + ${knownLeftAddon} kg = ${rightTotal} kg`}
              </h3>
            </div>
            <p className="text-xs font-semibold text-gray-600">
              {mode === "equalize" && "Click items from the weight tray to place them onto the right pan!"}
              {mode === "mystery" && "Choose the value of the mystery box from the options below!"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (mode === "equalize") say(`The left pan weighs ${leftTotal} kg. Add weights to the right pan to balance.`);
                if (mode === "mystery") say(`Mystery box plus ${knownLeftAddon} equals ${rightTotal}. What is the mystery box?`);
              }}
              className="rounded-2xl bg-white p-2 text-emerald-700 shadow-xs hover:bg-emerald-50 border border-emerald-200"
              title="Hear instruction aloud"
            >
              <Volume2 className="h-5 w-5" />
            </button>
            {mode === "equalize" && (
              <button
                type="button"
                onClick={checkBalance}
                className="btn-chunky bg-brand-500 px-5 py-2.5 text-sm font-black text-white hover:bg-brand-600 shadow-md"
              >
                Check Balance
              </button>
            )}
          </div>
        </div>
      )}

      {/* Interactive SVG Balance Scale Simulation */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-sky-50 via-indigo-50/40 to-slate-100 p-6 sm:p-8 shadow-md border-2 border-sky-100 flex flex-col items-center justify-center">
        {/* Status indicator bubble */}
        <div className="absolute top-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 shadow-sm border border-gray-200">
          <span className="text-xs font-bold text-gray-500">Scale Status:</span>
          <span
            className={`text-xs font-black ${
              leftTotal === rightTotal ? "text-emerald-600" : leftTotal > rightTotal ? "text-amber-600" : "text-sky-600"
            }`}
          >
            {leftTotal === rightTotal ? "⚖️ Perfectly Balanced (=)" : leftTotal > rightTotal ? "⬅️ Left Is Heavier (>)" : "➡️ Right Is Heavier (<)"}
          </span>
          <button
            type="button"
            onClick={readScaleStatus}
            className="text-gray-400 hover:text-brand-600 ml-1"
            title="Read scale status"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>

        {/* SVG Balance Scale Model */}
        <div className="w-full max-w-lg h-64 sm:h-72 mt-6">
          <svg viewBox="0 0 400 240" className="h-full w-full">
            {/* Base Stand & Fulcrum */}
            <polygon points="200,80 180,210 220,210" fill="#475569" stroke="#334155" strokeWidth="2" />
            <rect x="150" y="210" width="100" height="15" rx="4" fill="#334155" />
            <circle cx="200" cy="80" r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />

            {/* Rotating Beam Assembly */}
            <g transform={`rotate(${tiltAngle} 200 80)`} className="transition-transform duration-500 ease-out">
              {/* Main Balance Beam */}
              <line x1="50" y1="80" x2="350" y2="80" stroke="#0ea5e9" strokeWidth="8" strokeLinecap="round" />
              <line x1="50" y1="80" x2="350" y2="80" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />

              {/* Center Fulcrum Pin */}
              <circle cx="200" cy="80" r="6" fill="#f8fafc" stroke="#0284c7" strokeWidth="2" />

              {/* Left & Right Hanging Pivot Rings */}
              <circle cx="65" cy="80" r="5" fill="#f8fafc" stroke="#0ea5e9" strokeWidth="2" />
              <circle cx="335" cy="80" r="5" fill="#f8fafc" stroke="#0ea5e9" strokeWidth="2" />
            </g>

            {/* Left Pan Chains & Pan (Calculated Y position) */}
            <g className="transition-all duration-500 ease-out">
              {/* Strings */}
              <line x1="65" y1={leftPanY} x2="30" y2={leftPanY + 50} stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="65" y1={leftPanY} x2="100" y2={leftPanY + 50} stroke="#94a3b8" strokeWidth="1.5" />
              {/* Pan Basin */}
              <path
                d={`M 25 ${leftPanY + 50} Q 65 ${leftPanY + 70} 105 ${leftPanY + 50} Z`}
                fill="#e2e8f0"
                stroke="#cbd5e1"
                strokeWidth="2"
              />
            </g>

            {/* Right Pan Chains & Pan (Calculated Y position) */}
            <g className="transition-all duration-500 ease-out">
              {/* Strings */}
              <line x1="335" y1={rightPanY} x2="300" y2={rightPanY + 50} stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="335" y1={rightPanY} x2="370" y2={rightPanY + 50} stroke="#94a3b8" strokeWidth="1.5" />
              {/* Pan Basin */}
              <path
                d={`M 295 ${rightPanY + 50} Q 335 ${rightPanY + 70} 375 ${rightPanY + 50} Z`}
                fill="#e2e8f0"
                stroke="#cbd5e1"
                strokeWidth="2"
              />
            </g>
          </svg>
        </div>

        {/* Live Pan Trays (Interactive items container) */}
        <div className="grid grid-cols-2 gap-4 sm:gap-12 w-full max-w-xl -mt-4">
          {/* Left Pan Item Box */}
          <div className="rounded-2xl bg-white p-3 shadow-sm border-2 border-amber-200 text-center space-y-2">
            <div className="flex items-center justify-between text-xs font-black text-amber-900 border-b pb-1">
              <span>Left Pan</span>
              <span className="text-amber-700 font-extrabold">{leftTotal} kg</span>
            </div>
            <div className="min-h-16 flex flex-wrap items-center justify-center gap-1.5 p-1 bg-amber-50/50 rounded-xl">
              {mode === "mystery" && (
                <div className="flex items-center gap-1 rounded-xl bg-purple-600 text-white px-2.5 py-1 text-xs font-black shadow-xs animate-bounce">
                  <span>📦</span>
                  <span>Mystery (?)</span>
                </div>
              )}
              {leftItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={mode === "equalize"}
                  onClick={() => removeItem(idx, "left")}
                  className={`flex items-center gap-1 rounded-xl px-2 py-0.5 text-xs font-bold border shadow-xs transition-transform hover:scale-105 active:scale-95 ${item.color}`}
                  title="Click to remove from pan"
                >
                  <span>{item.emoji}</span>
                  <span>{item.weight}kg</span>
                </button>
              ))}
              {leftItems.length === 0 && mode !== "mystery" && (
                <span className="text-xs text-gray-400 font-medium">Pan is empty</span>
              )}
            </div>
          </div>

          {/* Right Pan Item Box */}
          <div className="rounded-2xl bg-white p-3 shadow-sm border-2 border-sky-200 text-center space-y-2">
            <div className="flex items-center justify-between text-xs font-black text-sky-900 border-b pb-1">
              <span>Right Pan</span>
              <span className="text-sky-700 font-extrabold">{rightTotal} kg</span>
            </div>
            <div className="min-h-16 flex flex-wrap items-center justify-center gap-1.5 p-1 bg-sky-50/50 rounded-xl">
              {rightItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={mode === "mystery"}
                  onClick={() => removeItem(idx, "right")}
                  className={`flex items-center gap-1 rounded-xl px-2 py-0.5 text-xs font-bold border shadow-xs transition-transform hover:scale-105 active:scale-95 ${item.color}`}
                  title="Click to remove from pan"
                >
                  <span>{item.emoji}</span>
                  <span>{item.weight}kg</span>
                </button>
              ))}
              {rightItems.length === 0 && (
                <span className="text-xs text-gray-400 font-medium">Pan is empty</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mystery Box Detective Guessing Grid */}
      {mode === "mystery" && (
        <div className="space-y-3 rounded-2xl bg-purple-50/80 p-5 border-2 border-purple-200 text-center">
          <p className="font-extrabold text-purple-950 text-sm">
            What is the weight of the Mystery Box? (? + {knownLeftAddon}kg = {rightTotal}kg)
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[2, 3, 4, 5, 6, 7, 8].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => guessMystery(val)}
                className="btn-chunky bg-white px-5 py-3 text-lg font-black text-purple-900 hover:bg-purple-600 hover:text-white border-2 border-purple-200 shadow-sm"
              >
                {val} kg
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Weight & Item Tray Palette (when not in Mystery mode) */}
      {mode !== "mystery" && (
        <div className="space-y-3 rounded-2xl bg-gray-50/90 p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Weight & Item Tray</p>
            <span className="text-xs text-gray-400">Tap an item to add to the pan</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
            {AVAILABLE_WEIGHTS.map((item) => (
              <div key={item.id} className="flex items-center gap-1">
                {mode === "explore" && (
                  <button
                    type="button"
                    onClick={() => addItem(item, "left")}
                    className="flex-1 rounded-xl bg-amber-100 hover:bg-amber-200 px-2 py-2 text-xs font-extrabold text-amber-900 shadow-xs transition-transform active:scale-95 text-left"
                    title={`Add ${item.label} to Left Pan`}
                  >
                    <span>{item.emoji}</span> <span className="text-[10px] uppercase">L:</span> {item.label}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => addItem(item, "right")}
                  className="flex-1 rounded-xl bg-sky-100 hover:bg-sky-200 px-2 py-2 text-xs font-extrabold text-sky-900 shadow-xs transition-transform active:scale-95 text-left"
                  title={`Add ${item.label} to Right Pan`}
                >
                  <span>{item.emoji}</span> <span className="text-[10px] uppercase">R:</span> {item.label}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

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
              Next Balance Challenge <ArrowRight className="inline h-3.5 w-3.5 ml-1" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
