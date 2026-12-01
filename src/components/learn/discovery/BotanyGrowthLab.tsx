"use client";

import { useState } from "react";
import { say } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";
import { Sun, Droplets, Sparkles, Sprout, CheckCircle2, Volume2, RotateCcw } from "lucide-react";

export default function BotanyGrowthLab() {
  const [sunlight, setSunlight] = useState<number>(65); // 0 - 100%
  const [water, setWater] = useState<number>(70); // 0 - 100%
  const [plantType, setPlantType] = useState<"sunflower" | "tomato">("sunflower");

  // Health and photosynthesis rate calculation
  const sunOptimal = sunlight >= 40 && sunlight <= 90;
  const waterOptimal = water >= 40 && water <= 90;
  const growthRate = sunOptimal && waterOptimal ? 100 : sunOptimal || waterOptimal ? 50 : 15;

  // Compute stage based on optimal balance
  const stage = growthRate === 100 ? 4 : growthRate >= 50 ? (sunlight > 50 ? 3 : 2) : 1;

  const handleWaterPulse = () => {
    setWater((prev) => Math.min(100, prev + 20));
    playSfx("pop");
    say("Nice job! The plant drinks the water through its root straws underground.");
  };

  const handleSunPulse = () => {
    setSunlight((prev) => Math.min(100, prev + 20));
    playSfx("pop");
    say("Soaking in sunlight! The green leaves absorb light energy for photosynthesis.");
  };

  const handleExplain = () => {
    if (stage === 4) {
      say(`Fantastic balance! With ${sunlight}% sunlight and ${water}% water, the ${plantType} is in full bloom. Its leaves make sugar from sunlight, water, and air.`);
    } else if (stage >= 2) {
      say(`The sprout is growing strong! Give it steady sunlight and gentle water so it can grow tall leaves.`);
    } else {
      say(`The tiny seed is resting underground. Make sure it gets both water and sunlight so it can sprout!`);
    }
  };

  const handleReset = () => {
    setSunlight(50);
    setWater(50);
    playSfx("tap");
  };

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600 p-6 text-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs mb-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Botany & Plant Biology Simulator
          </div>
          <h2 className="text-2xl font-black">Plant Life Cycle & Photosynthesis Lab</h2>
          <p className="text-xs sm:text-sm text-emerald-50 mt-1 max-w-xl">
            Balance sunlight and water hydration to help your seed develop roots, sprout solar leaves, and blossom into a flower!
          </p>
        </div>

        <button
          type="button"
          onClick={handleExplain}
          className="btn-chunky bg-white text-emerald-800 hover:bg-emerald-50 px-4 py-2 text-xs font-extrabold flex items-center gap-1.5 shadow-md"
        >
          <Volume2 className="h-4 w-4" />
          <span>Explain Plant Stage</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Plant Terrarium Visual Stage */}
        <div className="lg:col-span-7 rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-xs flex flex-col items-center space-y-4">
          <div className="flex items-center justify-between w-full border-b pb-3 border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🌱</span>
              <div>
                <h3 className="font-black text-gray-900 text-base">
                  {stage === 4 ? (plantType === "sunflower" ? "Golden Blossom 🌻" : "Ripe Red Fruit 🍅") : stage === 3 ? "Leafy Stem 🌿" : stage === 2 ? "Early Sprout 🍃" : "Dormant Seed 🌱"}
                </h3>
                <p className="text-xs text-gray-500">Stage {stage} of 4 · Photosynthesis: {growthRate}% Optimal</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setPlantType("sunflower")}
                className={`px-3 py-1 text-xs font-bold rounded-xl border transition-all ${
                  plantType === "sunflower" ? "bg-amber-100 text-amber-900 border-amber-300 font-extrabold" : "bg-gray-50 text-gray-600 border-gray-200"
                }`}
              >
                🌻 Sunflower
              </button>
              <button
                type="button"
                onClick={() => setPlantType("tomato")}
                className={`px-3 py-1 text-xs font-bold rounded-xl border transition-all ${
                  plantType === "tomato" ? "bg-red-100 text-red-900 border-red-300 font-extrabold" : "bg-gray-50 text-gray-600 border-gray-200"
                }`}
              >
                🍅 Tomato
              </button>
            </div>
          </div>

          {/* Terrarium Container */}
          <div
            className="relative w-full max-w-[360px] h-72 rounded-3xl border-4 border-emerald-300 overflow-hidden shadow-inner flex flex-col justify-between transition-colors duration-500"
            style={{
              background: `linear-gradient(to bottom, ${
                sunlight > 70 ? "#fef08a" : sunlight > 30 ? "#bae6fd" : "#334155"
              } 0%, ${sunlight > 70 ? "#fef9c3" : "#e0f2fe"} 60%, #854d0e 60%, #451a03 100%)`,
            }}
          >
            {/* Sun in Sky */}
            <div
              className="absolute top-3 right-4 transition-all duration-500"
              style={{
                opacity: sunlight / 100,
                transform: `scale(${0.8 + sunlight * 0.005})`,
              }}
            >
              <div className="relative flex items-center justify-center">
                <span className="text-5xl select-none animate-spin-slow">☀️</span>
                {sunlight > 60 && (
                  <div className="absolute inset-0 rounded-full bg-yellow-400/30 blur-md pointer-events-none" />
                )}
              </div>
            </div>

            {/* Rain Clouds / Drops if Water is high */}
            {water > 75 && (
              <div className="absolute top-2 left-4 flex gap-2 text-2xl select-none opacity-80 animate-bounce">
                <span>🌧️</span>
                <span>💧</span>
              </div>
            )}

            {/* Plant Anatomy Graphic in Center */}
            <div className="relative h-full w-full flex flex-col items-center justify-end pb-8">
              {/* Flower / Top stage */}
              {stage === 4 && (
                <div className="text-7xl animate-bounce duration-1000 mb-[-10px] z-20 select-none">
                  {plantType === "sunflower" ? "🌻" : "🍅"}
                </div>
              )}

              {/* Leaves & Stem (Stage 3 & 4) */}
              {stage >= 3 && (
                <div className="relative flex flex-col items-center z-10">
                  <div className="flex items-center gap-3 text-4xl select-none">
                    <span className="transform -rotate-12">🍃</span>
                    <div className="w-2.5 h-16 bg-emerald-600 rounded-full" />
                    <span className="transform rotate-12">🍃</span>
                  </div>
                </div>
              )}

              {/* Sprout (Stage 2) */}
              {stage === 2 && (
                <div className="text-5xl animate-pulse z-10 select-none">
                  🌿
                </div>
              )}

              {/* Seed underground (Stage 1) */}
              {stage === 1 && (
                <div className="text-3xl select-none animate-pulse">
                  🌱
                </div>
              )}

              {/* Soil Ground Line */}
              <div className="w-full h-14 bg-gradient-to-b from-amber-950 to-stone-900 border-t-4 border-amber-900 flex flex-col items-center justify-center z-0">
                {/* Underground Roots */}
                <div className="text-xs font-mono font-bold text-amber-200/80 flex items-center gap-2">
                  <span>〰️</span>
                  <span>Root Network (Hydration: {water}%)</span>
                  <span>〰️</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex gap-3 w-full max-w-sm">
            <button
              type="button"
              onClick={handleWaterPulse}
              className="flex-1 btn-chunky bg-blue-500 hover:bg-blue-600 text-white py-2 text-xs font-black flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Droplets className="h-4 w-4" />
              <span>Water Plant +20%</span>
            </button>
            <button
              type="button"
              onClick={handleSunPulse}
              className="flex-1 btn-chunky bg-amber-500 hover:bg-amber-600 text-white py-2 text-xs font-black flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Sun className="h-4 w-4" />
              <span>Sun Beam +20%</span>
            </button>
          </div>
        </div>

        {/* Environmental Controls & Photosynthesis Equation */}
        <div className="lg:col-span-5 rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-xs space-y-5">
          {/* Sunlight Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                <Sun className="h-4 w-4 text-amber-500" /> Sunlight Exposure
              </label>
              <span className="font-mono font-black text-sm text-amber-900">{sunlight}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={sunlight}
              onChange={(e) => setSunlight(Number(e.target.value))}
              className="w-full h-2.5 bg-gradient-to-r from-slate-400 via-amber-300 to-yellow-500 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-[10px] text-gray-500">Optimal: 40% - 90% (Too dark = dormant; too hot = wilt)</p>
          </div>

          {/* Water Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-blue-800 flex items-center gap-1.5">
                <Droplets className="h-4 w-4 text-blue-500" /> Soil Hydration
              </label>
              <span className="font-mono font-black text-sm text-blue-900">{water}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={water}
              onChange={(e) => setWater(Number(e.target.value))}
              className="w-full h-2.5 bg-gradient-to-r from-amber-200 via-sky-300 to-blue-600 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-[10px] text-gray-500">Optimal: 40% - 90% (Too dry = dry roots; too wet = soggy)</p>
          </div>

          {/* Photosynthesis Science Formula Card */}
          <div className="rounded-2xl bg-emerald-50/70 p-4 border border-emerald-200 space-y-2 text-xs">
            <h4 className="font-black text-emerald-950 flex items-center gap-1.5">
              <span>🌿</span> Photosynthesis Factory Formula:
            </h4>
            <div className="bg-white rounded-xl p-3 border border-emerald-200 text-center font-mono font-bold text-emerald-900 space-y-1">
              <div>☀️ Sunlight + 💧 Water + 💨 Air</div>
              <div className="text-emerald-600 font-extrabold text-sm">⬇️</div>
              <div className="text-emerald-700">🍬 Plant Sugar (Energy) + 🫁 Fresh Oxygen</div>
            </div>
            <p className="text-emerald-800 text-[11px] leading-relaxed">
              Chlorophyll inside plant leaves traps photon energy from the sun to cook nutrients that build stems and flowers.
            </p>
          </div>

          {stage === 4 && (
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-3.5 flex items-center gap-2.5 text-xs text-amber-900 font-bold">
              <CheckCircle2 className="h-5 w-5 text-amber-600 flex-shrink-0" />
              <span>Badge Unlocked: Master Botanist & Green Thumb!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
