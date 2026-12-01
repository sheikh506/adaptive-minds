"use client";

import { useState } from "react";
import { say } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";
import { Sparkles, Sun, Moon, Globe, Volume2, Clock, CheckCircle2 } from "lucide-react";

export default function SolarOrbitLab() {
  const [timeHour, setTimeHour] = useState<number>(12); // 0 - 24 hours
  const [orbitAngle, setOrbitAngle] = useState<number>(45); // Earth position in year (0 - 360 deg)
  const [moonPhaseIdx, setMoonPhaseIdx] = useState<number>(2); // 0: New, 1: First Q, 2: Full, 3: Third Q

  const isDay = timeHour >= 6 && timeHour <= 18;
  const sunElevation = Math.max(0, Math.sin(((timeHour - 6) / 12) * Math.PI)); // 0 at sunrise/sunset, 1 at noon

  // Shadow length calculation: short at noon, long at dawn/dusk, none at night
  const shadowLength = isDay ? (1 - sunElevation) * 60 + 10 : 0;
  const shadowAngle = isDay ? (timeHour < 12 ? 180 - (12 - timeHour) * 10 : (timeHour - 12) * 10) : 0;

  const timeLabel =
    timeHour === 0 || timeHour === 24
      ? "12:00 AM (Midnight) 🌌"
      : timeHour === 6
      ? "6:00 AM (Sunrise) 🌅"
      : timeHour === 12
      ? "12:00 PM (Noon) ☀️"
      : timeHour === 18
      ? "6:00 PM (Sunset) 🌇"
      : timeHour > 12
      ? `${timeHour - 12}:00 PM ${isDay ? "☀️" : "🌙"}`
      : `${timeHour}:00 AM ${isDay ? "☀️" : "🌙"}`;

  const lunarPhases = [
    { name: "New Moon", emoji: "🌑", desc: "The Moon is between Earth and Sun. The dark side faces us." },
    { name: "First Quarter", emoji: "🌓", desc: "Half of the illuminated moon is visible from Earth." },
    { name: "Full Moon", emoji: "🌕", desc: "Earth is between Sun and Moon. The full sunlit face glows brightly!" },
    { name: "Third Quarter", emoji: "🌗", desc: "Half of the Moon is lit as it orbits back toward the Sun." },
  ];

  const handleExplain = () => {
    if (timeHour === 12) {
      say("At noon, the Sun is highest in the sky directly overhead. Shadows on the ground are at their shortest!");
    } else if (isDay) {
      say(`It is daytime. As Earth spins on its axis, our spot turns toward the Sun. Notice how the shadow angle shifts!`);
    } else {
      say(`It is night time. Our side of Earth has turned away from the Sun into space, allowing us to see stars and the Moon.`);
    }
  };

  const handleSelectPhase = (idx: number) => {
    setMoonPhaseIdx(idx);
    playSfx("tap");
    say(lunarPhases[idx].desc);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-700 via-purple-700 to-slate-900 p-6 text-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs mb-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Astronomy & Planetary Science Lab
          </div>
          <h2 className="text-2xl font-black">Earth Rotation, Shadows & Lunar Orbit</h2>
          <p className="text-xs sm:text-sm text-indigo-100 mt-1 max-w-xl">
            Scrub through time to see how Earth&apos;s daily spin creates day and night, alters shadow lengths, and reveals moon phases.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExplain}
          className="btn-chunky bg-white text-indigo-900 hover:bg-indigo-50 px-4 py-2 text-xs font-extrabold flex items-center gap-1.5 shadow-md"
        >
          <Volume2 className="h-4 w-4" />
          <span>Explain Celestial Mechanics</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Orbit & Shadow Space Visualizer */}
        <div className="lg:col-span-7 rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-xs flex flex-col items-center space-y-5">
          <div className="flex items-center justify-between w-full border-b pb-3 border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{isDay ? "☀️" : "🌌"}</span>
              <div>
                <h3 className="font-black text-gray-900 text-base">{timeLabel}</h3>
                <p className="text-xs text-gray-500">
                  {isDay ? "Facing the Sun (Daytime)" : "Facing Deep Space (Nighttime)"}
                </p>
              </div>
            </div>
            <span
              className={`rounded-full px-3.5 py-1 text-xs font-black ${
                isDay ? "bg-amber-100 text-amber-800" : "bg-indigo-950 text-indigo-200"
              }`}
            >
              {isDay ? "Daylight Mode" : "Night Sky Mode"}
            </span>
          </div>

          {/* Planetary Orbital View */}
          <div
            className={`relative w-full max-w-[360px] h-72 rounded-3xl border-4 transition-colors duration-700 p-4 overflow-hidden flex flex-col justify-between ${
              isDay
                ? "bg-gradient-to-b from-sky-400 via-sky-200 to-amber-100 border-sky-300"
                : "bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 border-indigo-900 text-white"
            }`}
          >
            {/* Stars in Night */}
            {!isDay && (
              <div className="absolute inset-0 select-none text-[10px] text-white/50 space-y-4 p-4 pointer-events-none">
                <div>✨ . . . . . . . 🌟 . . . . ✨</div>
                <div>. . . 🌟 . . . . . . . . ✨ . .</div>
                <div>✨ . . . . 🌟 . . . . . . 🌌</div>
              </div>
            )}

            {/* Sun in Sky */}
            <div
              className="absolute transition-all duration-500"
              style={{
                left: `${((timeHour - 6) / 12) * 80 + 10}%`,
                top: `${isDay ? 75 - sunElevation * 60 : 120}%`,
                opacity: isDay ? 1 : 0,
              }}
            >
              <div className="relative flex items-center justify-center">
                <span className="text-5xl select-none animate-spin-slow">☀️</span>
                <div className="absolute inset-0 bg-yellow-400/40 rounded-full blur-md pointer-events-none" />
              </div>
            </div>

            {/* Moon in Sky */}
            <div
              className="absolute transition-all duration-500"
              style={{
                right: `${((timeHour > 18 ? timeHour - 18 : timeHour + 6) / 12) * 70 + 10}%`,
                top: `${!isDay ? 20 : 120}%`,
                opacity: !isDay ? 1 : 0,
              }}
            >
              <span className="text-4xl select-none">{lunarPhases[moonPhaseIdx].emoji}</span>
            </div>

            {/* Ground & Shadow Experiment Stage */}
            <div className="relative h-full w-full flex flex-col items-center justify-end z-10 pb-2">
              {/* Ground level with Shadow Caster Stick */}
              <div className="relative flex flex-col items-center">
                {/* Stick Post */}
                <div className="w-2.5 h-14 bg-amber-900 rounded-t-sm shadow-md z-10 relative">
                  <div className="absolute -top-2 left-[-3px] w-4 h-4 rounded-full bg-red-500" />
                </div>

                {/* Cast Shadow */}
                {isDay && (
                  <div
                    className="absolute bottom-0 h-2 bg-black/40 rounded-full transition-all duration-300 origin-center"
                    style={{
                      width: `${shadowLength}px`,
                      transform: `translateX(${timeHour < 12 ? shadowLength / 2 : -shadowLength / 2}px)`,
                    }}
                  />
                )}
              </div>

              {/* Surface Grass Ground */}
              <div
                className={`w-full h-8 rounded-2xl border-t-2 mt-1 flex items-center justify-center text-xs font-bold transition-colors ${
                  isDay
                    ? "bg-emerald-500 border-emerald-600 text-emerald-950"
                    : "bg-emerald-950 border-emerald-900 text-emerald-300"
                }`}
              >
                <span>🌍 Earth Surface (Ground)</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-gray-500 text-center">
            Notice how the red post casts a long shadow at 7 AM & 5 PM, but almost no shadow at 12 PM Noon!
          </p>
        </div>

        {/* Controls & Lunar Phases */}
        <div className="lg:col-span-5 rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-xs space-y-5">
          {/* Time Scrubber */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-brand-600" /> Earth Rotation (Time of Day)
              </label>
              <span className="font-mono font-black text-sm text-gray-900">{timeLabel}</span>
            </div>

            <input
              type="range"
              min={0}
              max={24}
              step={1}
              value={timeHour}
              onChange={(e) => {
                setTimeHour(Number(e.target.value));
                playSfx("pop");
              }}
              className="w-full h-2.5 bg-gradient-to-r from-indigo-900 via-sky-300 via-yellow-400 to-indigo-900 rounded-lg appearance-none cursor-pointer"
            />

            <div className="flex justify-between text-[10px] font-bold text-gray-400">
              <span>Midnight</span>
              <span>6 AM (Dawn)</span>
              <span>12 PM (Noon)</span>
              <span>6 PM (Dusk)</span>
              <span>Midnight</span>
            </div>
          </div>

          {/* Moon Phase Selector */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-gray-700">Explore 4 Core Moon Phases:</p>
            <div className="grid grid-cols-2 gap-2">
              {lunarPhases.map((phase, idx) => {
                const isSelected = moonPhaseIdx === idx;
                return (
                  <button
                    key={phase.name}
                    type="button"
                    onClick={() => handleSelectPhase(idx)}
                    className={`p-2.5 rounded-2xl border-2 text-left flex items-center gap-2.5 transition-all ${
                      isSelected
                        ? "bg-indigo-50 border-indigo-600 shadow-xs"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-2xl">{phase.emoji}</span>
                    <div>
                      <p className="text-xs font-black text-gray-900">{phase.name}</p>
                      <p className="text-[10px] text-gray-500">Lunar orbit</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scientific Explanation Card */}
          <div className="rounded-2xl bg-indigo-50/70 p-4 border border-indigo-200 space-y-2 text-xs">
            <h4 className="font-black text-indigo-950 flex items-center gap-1.5">
              <span>🔭</span> Why do Day and Night Happen?
            </h4>
            <p className="text-indigo-900 leading-relaxed text-[11px]">
              Earth spins completely around like a top once every <strong>24 hours</strong>. The half facing the Sun experiences daylight, while the other half rests in nighttime darkness.
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-3.5 flex items-center gap-2.5 text-xs text-amber-900 font-bold">
            <CheckCircle2 className="h-5 w-5 text-amber-600 flex-shrink-0" />
            <span>Badge Earned: Certified Young Astronomer 🚀</span>
          </div>
        </div>
      </div>
    </div>
  );
}
