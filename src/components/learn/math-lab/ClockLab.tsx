"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Sun, Moon, Volume2, Trophy, RotateCcw, ArrowRight, CheckCircle2, Sparkles, Clock as ClockIcon } from "lucide-react";
import { say, stopSpeaking } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";
import { awardSticker } from "@/lib/stickers";

type ClockMode = "explore" | "set-time" | "read-time";

export default function ClockLab() {
  const [mode, setMode] = useState<ClockMode>("explore");
  const [hours, setHours] = useState(3);
  const [minutes, setMinutes] = useState(0);
  const [isAm, setIsAm] = useState(false); // Default 3:00 PM (afternoon)

  // Challenge mode states
  const [targetHours, setTargetHours] = useState(7);
  const [targetMinutes, setTargetMinutes] = useState(30);
  const [options, setOptions] = useState<{ hours: number; minutes: number; label: string }[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Formatting helpers
  const pad = (n: number) => n.toString().padStart(2, "0");
  const displayHours = hours === 0 ? 12 : hours;
  const timeString = `${displayHours}:${pad(minutes)} ${isAm ? "AM" : "PM"}`;

  // Time in words (e.g. "half past three", "quarter to seven")
  const getTimeWords = (h: number, m: number, am: boolean) => {
    const hrWord = [
      "twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleve"
    ][h % 12];
    const nextHrWord = [
      "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"
    ][h % 12];
    const period = am ? "in the morning" : h < 5 ? "in the afternoon" : "in the evening";

    if (m === 0) return `${hrWord} o'clock ${period}`;
    if (m === 15) return `quarter past ${hrWord} ${period}`;
    if (m === 30) return `half past ${hrWord} ${period}`;
    if (m === 45) return `quarter to ${nextHrWord} ${period}`;
    if (m < 30) return `${m} minutes past ${hrWord} ${period}`;
    return `${60 - m} minutes to ${nextHrWord} ${period}`;
  };

  // Sky environment based on current time
  const getSkyStyle = () => {
    const total24h = (hours % 12) + (isAm ? 0 : 12);
    if (total24h >= 6 && total24h < 9) {
      return {
        bg: "from-amber-200 via-orange-300 to-sky-300",
        badge: "🌅 Sunrise",
        text: "text-amber-950",
      };
    }
    if (total24h >= 9 && total24h < 17) {
      return {
        bg: "from-sky-300 via-sky-200 to-indigo-100",
        badge: "☀️ Daytime",
        text: "text-sky-950",
      };
    }
    if (total24h >= 17 && total24h < 20) {
      return {
        bg: "from-orange-400 via-rose-400 to-purple-600",
        badge: "🌇 Sunset",
        text: "text-rose-950",
      };
    }
    return {
      bg: "from-slate-900 via-indigo-950 to-slate-900",
      badge: "🌙 Nighttime",
      text: "text-indigo-100",
    };
  };

  const sky = getSkyStyle();

  // Hand Angles (degrees)
  // Minute hand: 360 deg in 60 mins -> 6 deg/min
  const minuteAngle = minutes * 6;
  // Hour hand: 360 deg in 12 hrs -> 30 deg/hr + 0.5 deg/min
  const hourAngle = ((hours % 12) + minutes / 60) * 30;

  // Step time adjustment
  const adjustTime = (deltaMins: number) => {
    playSfx("tap");
    setIsSuccess(false);
    setFeedback(null);
    let totalMins = (hours % 12) * 60 + minutes + deltaMins;
    while (totalMins < 0) totalMins += 720;
    totalMins = totalMins % 720;

    const newH = Math.floor(totalMins / 60) === 0 ? 12 : Math.floor(totalMins / 60);
    const newM = totalMins % 60;
    setHours(newH);
    setMinutes(newM);
  };

  // Start new challenge
  const startChallenge = useCallback(
    (newMode: ClockMode) => {
      setMode(newMode);
      setIsSuccess(false);
      setFeedback(null);
      setSelectedOption(null);

      if (newMode === "set-time") {
        const randH = Math.floor(Math.random() * 12) + 1;
        // Common early learning minute increments: 0, 15, 30, 45
        const validMins = [0, 15, 30, 45];
        const randM = validMins[Math.floor(Math.random() * validMins.length)];
        setTargetHours(randH);
        setTargetMinutes(randM);
        setHours(12);
        setMinutes(0);
        say(`Can you set the clock to ${randH}:${pad(randM)}?`);
      } else if (newMode === "read-time") {
        const randH = Math.floor(Math.random() * 12) + 1;
        const validMins = [0, 15, 30, 45];
        const randM = validMins[Math.floor(Math.random() * validMins.length)];
        setHours(randH);
        setMinutes(randM);

        // Generate 3 options
        const correct = { hours: randH, minutes: randM, label: `${randH}:${pad(randM)}` };
        const distractor1 = {
          hours: ((randH + 2) % 12) || 12,
          minutes: randM,
          label: `${((randH + 2) % 12) || 12}:${pad(randM)}`,
        };
        const distractor2 = {
          hours: randH,
          minutes: (randM + 30) % 60,
          label: `${randH}:${pad((randM + 30) % 60)}`,
        };

        const shuffled = [correct, distractor1, distractor2].sort(() => Math.random() - 0.5);
        setOptions(shuffled);
        say("Look at the clock hands. What time does the clock show?");
      } else {
        say("Welcome to the Clock Lab! Move the hands to explore analog and digital time.");
      }
    },
    []
  );

  // Check Set-Time answer
  const checkSetTime = () => {
    if (hours === targetHours && minutes === targetMinutes) {
      playSfx("win");
      setIsSuccess(true);
      setScore((s) => s + 1);
      setFeedback(`Spot on! The clock is set to ${targetHours}:${pad(targetMinutes)}!`);
      say(`Spot on! The clock is set to ${targetHours}:${pad(targetMinutes)}!`);
      if (score + 1 >= 5) awardSticker("math:clock-lab");
    } else {
      playSfx("gentle");
      setFeedback(`Almost! Target is ${targetHours}:${pad(targetMinutes)}. Currently showing ${hours}:${pad(minutes)}.`);
      say(`Almost! Target is ${targetHours}:${pad(targetMinutes)}. Use the step buttons to adjust.`);
    }
  };

  // Check Read-Time option
  const chooseOption = (opt: { hours: number; minutes: number; label: string }) => {
    setSelectedOption(opt.label);
    if (opt.hours === hours && opt.minutes === minutes) {
      playSfx("win");
      setIsSuccess(true);
      setScore((s) => s + 1);
      setFeedback(`Correct! That is ${opt.label} (${getTimeWords(hours, minutes, isAm)})!`);
      say(`Correct! That is ${opt.label}!`);
      if (score + 1 >= 5) awardSticker("math:clock-lab");
    } else {
      playSfx("gentle");
      setFeedback(`Good try! Check the hour hand (red) and minute hand (blue).`);
      say(`Good try! The short red hand shows the hour, and the long blue hand shows the minutes.`);
    }
  };

  const readCurrentTimeAloud = () => {
    say(`It is ${timeString}. That is ${getTimeWords(hours, minutes, isAm)}.`);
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
            🔍 Explore Clock
          </button>
          <button
            type="button"
            onClick={() => startChallenge("set-time")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "set-time" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            ⏰ Set the Clock
          </button>
          <button
            type="button"
            onClick={() => startChallenge("read-time")}
            className={`rounded-2xl px-4 py-2 text-sm font-bold transition-all ${
              mode === "read-time" ? "bg-brand-500 text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            ❓ What Time Is It?
          </button>
        </div>

        {/* Score & AM/PM Toggle */}
        <div className="flex items-center gap-3">
          {mode !== "explore" && (
            <div className="flex items-center gap-1.5 rounded-2xl bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-800 border border-amber-200">
              <Trophy className="h-4 w-4 text-amber-500" />
              <span>Score: {score}</span>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              playSfx("pop");
              setIsAm(!isAm);
            }}
            className="flex items-center gap-1.5 rounded-2xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 shadow-xs hover:bg-gray-50"
          >
            {isAm ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-500" />}
            <span>{isAm ? "AM (Morning)" : "PM (Afternoon/Night)"}</span>
          </button>
        </div>
      </div>

      {/* Challenge Instruction Card */}
      {mode !== "explore" && (
        <div className="rounded-3xl bg-gradient-to-r from-sky-50 to-indigo-50 p-4 sm:p-5 border-2 border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xl" aria-hidden="true">
                {mode === "set-time" ? "🎯" : "❓"}
              </span>
              <h3 className="text-lg font-black text-gray-900">
                {mode === "set-time" && `Set the clock to: ${targetHours}:${pad(targetMinutes)}`}
                {mode === "read-time" && "Look at the clock hands. What time is it?"}
              </h3>
            </div>
            <p className="text-xs font-semibold text-gray-600">
              {mode === "set-time" && `Use the quick time buttons (+1 hr, +15 min, +5 min) to match ${targetHours}:${pad(targetMinutes)}!`}
              {mode === "read-time" && "Choose the matching digital time from the 3 choices below!"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (mode === "set-time") say(`Set the clock to ${targetHours}:${pad(targetMinutes)}.`);
                if (mode === "read-time") say("What time does this clock show?");
              }}
              className="rounded-2xl bg-white p-2 text-sky-700 shadow-xs hover:bg-sky-50 border border-sky-200"
              title="Hear instruction aloud"
            >
              <Volume2 className="h-5 w-5" />
            </button>
            {mode === "set-time" && (
              <button
                type="button"
                onClick={checkSetTime}
                className="btn-chunky bg-brand-500 px-5 py-2.5 text-sm font-black text-white hover:bg-brand-600 shadow-md"
              >
                Check Answer
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Clock Stage with Dynamic Sky Atmosphere */}
      <div
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${sky.bg} p-6 sm:p-10 shadow-lg border-4 border-white transition-all duration-700 flex flex-col items-center justify-center gap-6`}
      >
        {/* Sky Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur-xs px-3 py-1 text-xs font-bold text-gray-800 shadow-xs">
          <span>{sky.badge}</span>
        </div>

        {/* SVG Interactive Analog Clock */}
        <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-white shadow-2xl border-8 border-amber-300 p-2">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            {/* Clock Face Circle */}
            <circle cx="100" cy="100" r="95" fill="#ffffff" />
            <circle cx="100" cy="100" r="92" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />

            {/* 60 Minute Ticks */}
            {Array.from({ length: 60 }).map((_, i) => {
              const isMajor = i % 5 === 0;
              const angle = (i * 6 * Math.PI) / 180;
              const r1 = isMajor ? 82 : 86;
              const r2 = 90;
              const x1 = 100 + r1 * Math.sin(angle);
              const y1 = 100 - r1 * Math.cos(angle);
              const x2 = 100 + r2 * Math.sin(angle);
              const y2 = 100 - r2 * Math.cos(angle);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isMajor ? "#334155" : "#94a3b8"}
                  strokeWidth={isMajor ? 2.5 : 1}
                  strokeLinecap="round"
                />
              );
            })}

            {/* 12 Hour Numbers */}
            {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const r = 70;
              const x = 100 + r * Math.sin(angle);
              const y = 100 - r * Math.cos(angle) + 4.5;
              return (
                <text
                  key={n}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  className="fill-slate-900 text-sm font-black select-none"
                  fontSize="14"
                  fontWeight="900"
                >
                  {n}
                </text>
              );
            })}

            {/* 5-Minute Badge Marks (outside helper) */}
            {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((m, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const r = 54;
              const x = 100 + r * Math.sin(angle);
              const y = 100 - r * Math.cos(angle) + 3;
              return (
                <text
                  key={m}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  className="fill-sky-500 font-extrabold select-none opacity-60"
                  fontSize="8"
                >
                  :{pad(m)}
                </text>
              );
            })}

            {/* Hour Hand (Short, Red/Amber) */}
            <g transform={`rotate(${hourAngle} 100 100)`}>
              <line x1="100" y1="105" x2="100" y2="48" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
              <line x1="100" y1="52" x2="100" y2="48" stroke="#b91c1c" strokeWidth="6" strokeLinecap="round" />
            </g>

            {/* Minute Hand (Long, Blue) */}
            <g transform={`rotate(${minuteAngle} 100 100)`}>
              <line x1="100" y1="110" x2="100" y2="28" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
              <circle cx="100" cy="28" r="3" fill="#0369a1" />
            </g>

            {/* Center Pin Hub */}
            <circle cx="100" cy="100" r="6" fill="#0f172a" />
            <circle cx="100" cy="100" r="2.5" fill="#f8fafc" />
          </svg>
        </div>

        {/* Digital Time & Read Aloud Card */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-xs px-6 py-3 shadow-md border-2 border-white/80">
            <ClockIcon className="h-6 w-6 text-brand-600" />
            <div className="text-center sm:text-left">
              <span className="font-mono text-3xl font-black tracking-wider text-gray-900">{timeString}</span>
            </div>
            <button
              type="button"
              onClick={readCurrentTimeAloud}
              className="rounded-full bg-brand-50 p-2 text-brand-700 hover:bg-brand-100 transition-colors ml-2"
              title="Hear time read aloud"
            >
              <Volume2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Read Time Multiple Choice Options (when in Read Time mode) */}
      {mode === "read-time" && (
        <div className="space-y-3">
          <p className="text-center font-extrabold text-gray-800 text-sm">Choose the correct matching time:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {options.map((opt) => {
              const isChosen = selectedOption === opt.label;
              const isTarget = opt.hours === hours && opt.minutes === minutes;
              let btnStyle = "bg-white border-gray-200 text-gray-800 hover:border-brand-300 hover:shadow-md";

              if (selectedOption) {
                if (isTarget) {
                  btnStyle = "bg-emerald-50 border-emerald-400 ring-4 ring-emerald-300 text-emerald-900";
                } else if (isChosen) {
                  btnStyle = "bg-rose-50 border-rose-300 text-rose-900 opacity-60";
                } else {
                  btnStyle = "bg-white opacity-40";
                }
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={!!selectedOption}
                  onClick={() => chooseOption(opt)}
                  className={`btn-chunky flex flex-col items-center justify-center p-4 border-2 transition-all ${btnStyle}`}
                >
                  <span className="font-mono text-2xl font-black">{opt.label}</span>
                  <span className="text-xs text-gray-500 font-semibold mt-1">
                    {getTimeWords(opt.hours, opt.minutes, isAm)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive Step Buttons for Moving Time */}
      {mode !== "read-time" && (
        <div className="space-y-3 rounded-2xl bg-gray-50/90 p-4 border border-gray-200">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Adjust Clock Hands</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => adjustTime(-60)}
              className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-red-700 shadow-xs hover:bg-red-50 border border-red-200"
            >
              -1 Hour
            </button>
            <button
              type="button"
              onClick={() => adjustTime(-15)}
              className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-sky-700 shadow-xs hover:bg-sky-50 border border-sky-200"
            >
              -15 Min
            </button>
            <button
              type="button"
              onClick={() => adjustTime(-5)}
              className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-sky-700 shadow-xs hover:bg-sky-50 border border-sky-200"
            >
              -5 Min
            </button>
            <button
              type="button"
              onClick={() => adjustTime(5)}
              className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-sky-700 shadow-xs hover:bg-sky-50 border border-sky-200"
            >
              +5 Min
            </button>
            <button
              type="button"
              onClick={() => adjustTime(15)}
              className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-sky-700 shadow-xs hover:bg-sky-50 border border-sky-200"
            >
              +15 Min
            </button>
            <button
              type="button"
              onClick={() => adjustTime(60)}
              className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-red-700 shadow-xs hover:bg-red-50 border border-red-200"
            >
              +1 Hour
            </button>
            <button
              type="button"
              onClick={() => {
                setHours(12);
                setMinutes(0);
                playSfx("pop");
              }}
              className="rounded-xl bg-white p-1.5 text-gray-500 shadow-xs hover:bg-gray-100 border border-gray-200"
              title="Reset to 12:00"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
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
              Next Clock Challenge <ArrowRight className="inline h-3.5 w-3.5 ml-1" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
