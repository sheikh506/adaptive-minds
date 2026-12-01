"use client";

import { useState, useEffect } from "react";
import { say } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";
import { Thermometer, Sparkles, Flame, Snowflake, Wind, CheckCircle2, Volume2, RotateCcw } from "lucide-react";

export default function MatterThermalLab() {
  const [temp, setTemp] = useState<number>(20); // Celsius (-20 to 120)
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; vx: number; vy: number }[]>([]);
  const [challengeDone, setChallengeDone] = useState(false);

  // Determine state of matter
  const isSolid = temp <= 0;
  const isGas = temp >= 100;
  const isLiquid = !isSolid && !isGas;

  const stateName = isSolid ? "Solid (Ice)" : isGas ? "Gas (Steam)" : "Liquid (Water)";
  const stateColor = isSolid ? "text-cyan-700 bg-cyan-100" : isGas ? "text-purple-700 bg-purple-100" : "text-blue-700 bg-blue-100";
  const stateEmoji = isSolid ? "🧊" : isGas ? "💨" : "💧";

  // Initialize molecular particles
  useEffect(() => {
    const pts = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      pts.push({
        id: i,
        x: 40 + (i % 7) * 32 + (Math.random() * 6 - 3),
        y: 60 + Math.floor(i / 7) * 32 + (Math.random() * 6 - 3),
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
      });
    }
    setParticles(pts);
  }, []);

  const handleTempChange = (newTemp: number) => {
    setTemp(newTemp);
    if (newTemp >= 100 && !challengeDone) {
      setChallengeDone(true);
      playSfx("win");
      say("Hooray! At 100 degrees, water boils and evaporates into energized steam!");
    } else if (newTemp <= 0) {
      playSfx("pop");
    }
  };

  const handleReadAloud = () => {
    if (isSolid) {
      say(`At ${temp} degrees Celsius, water is a solid ice block. Its molecules are locked in a strong grid and vibrate gently.`);
    } else if (isLiquid) {
      say(`At ${temp} degrees Celsius, water is a fluid liquid. Its molecules slide and roll past each other freely.`);
    } else {
      say(`At ${temp} degrees Celsius, water is boiling gas or steam. Its energized molecules bounce rapidly and float away into the air!`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-600 p-6 text-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs mb-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" /> States of Matter Simulator
          </div>
          <h2 className="text-2xl font-black">Thermal Molecule Laboratory</h2>
          <p className="text-xs sm:text-sm text-cyan-50 mt-1 max-w-xl">
            Slide the temperature to add heat energy. Watch solid ice melt into liquid water and boil into rising steam!
          </p>
        </div>

        <button
          type="button"
          onClick={handleReadAloud}
          className="btn-chunky bg-white text-blue-800 hover:bg-cyan-50 px-4 py-2 text-xs font-extrabold flex items-center gap-1.5 shadow-md"
        >
          <Volume2 className="h-4 w-4" />
          <span>Explain Current State</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Beaker & Molecule Canvas */}
        <div className="lg:col-span-7 rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-xs flex flex-col items-center space-y-5">
          <div className="flex items-center justify-between w-full border-b pb-3 border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{stateEmoji}</span>
              <div>
                <h3 className="font-black text-gray-900 text-base">{stateName}</h3>
                <p className="text-xs text-gray-500">Thermal Energy Level: {temp > 50 ? "High 🔥" : temp > 0 ? "Medium 💧" : "Low ❄️"}</p>
              </div>
            </div>
            <span className={`rounded-full px-3.5 py-1 text-xs font-black ${stateColor}`}>
              {temp}°C ({Math.round((temp * 9) / 5 + 32)}°F)
            </span>
          </div>

          {/* Molecular Beaker Simulation */}
          <div className="relative w-full max-w-[340px] h-64 rounded-b-3xl border-4 border-t-0 border-blue-300 bg-gradient-to-b from-sky-50/40 via-blue-50/30 to-indigo-50/60 p-4 overflow-hidden shadow-inner flex flex-col justify-end">
            {/* Beaker Measurement Ticks */}
            <div className="absolute top-4 left-3 space-y-4 text-[10px] font-mono font-bold text-blue-400 select-none">
              <div>— 300ml</div>
              <div>— 200ml</div>
              <div>— 100ml</div>
            </div>

            {/* Steam / Gas Particles floating out */}
            {isGas && (
              <div className="absolute inset-x-0 top-2 flex justify-around text-2xl animate-float opacity-75 select-none">
                <span className="animate-pulse">💨</span>
                <span className="animate-pulse delay-100">☁️</span>
                <span className="animate-pulse delay-200">💨</span>
              </div>
            )}

            {/* Ice Crystal Overlay */}
            {isSolid && (
              <div className="absolute inset-0 bg-cyan-200/30 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
                <span className="text-6xl opacity-30 select-none">❄️</span>
              </div>
            )}

            {/* Liquid Fill Level */}
            {isLiquid && (
              <div
                className="absolute inset-x-0 bottom-0 bg-blue-400/25 border-t-2 border-blue-400/50 transition-all duration-500 rounded-b-2xl pointer-events-none"
                style={{ height: `${Math.max(30, 80 - temp * 0.4)}%` }}
              />
            )}

            {/* Molecules (H2O Balls) */}
            <div className="relative h-44 w-full">
              {particles.map((p, idx) => {
                // Movement dynamics based on temperature
                let transform = "translate(0, 0)";
                let animClass = "transition-all duration-300";

                if (isSolid) {
                  // Grid with subtle vibration
                  const jitterX = ((idx % 3) - 1) * 2;
                  const jitterY = (((idx + 1) % 3) - 1) * 2;
                  transform = `translate(${jitterX}px, ${jitterY}px)`;
                } else if (isLiquid) {
                  // Fluid rolling
                  const flowX = Math.sin(idx + temp) * 12;
                  const flowY = Math.cos(idx + temp) * 8;
                  transform = `translate(${flowX}px, ${flowY}px)`;
                } else {
                  // High speed energetic gas bouncing
                  const gasX = Math.sin(idx * 7 + temp) * 45;
                  const gasY = -Math.abs(Math.cos(idx * 5 + temp)) * 60;
                  transform = `translate(${gasX}px, ${gasY}px) scale(0.9)`;
                }

                return (
                  <div
                    key={p.id}
                    className={`absolute flex items-center justify-center rounded-full shadow-xs ${
                      isSolid
                        ? "h-6 w-6 bg-cyan-500 border-2 border-white text-[9px] text-white font-black"
                        : isGas
                        ? "h-5 w-5 bg-purple-500 border-2 border-purple-200 text-[8px] text-white font-bold opacity-80 animate-ping-slow"
                        : "h-6 w-6 bg-blue-500 border-2 border-blue-100 text-[9px] text-white font-black"
                    } ${animClass}`}
                    style={{
                      left: `${(idx % 6) * 16 + 8}%`,
                      top: `${Math.floor(idx / 6) * 18 + (isGas ? 10 : 35)}%`,
                      transform,
                    }}
                  >
                    H₂O
                  </div>
                );
              })}
            </div>
          </div>

          {/* Burner / Cooler Graphic under Beaker */}
          <div className="w-48 h-5 rounded-full bg-gray-200 flex items-center justify-center relative">
            {temp > 50 ? (
              <span className="text-xl animate-bounce">🔥 🔥 🔥</span>
            ) : temp <= 0 ? (
              <span className="text-base text-cyan-700 font-bold">❄️ Frozen Base ❄️</span>
            ) : (
              <span className="text-xs font-bold text-gray-500">Room Base</span>
            )}
          </div>
        </div>

        {/* Controls & Scientific Discoveries */}
        <div className="lg:col-span-5 rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-xs space-y-6">
          {/* Temperature Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                <Thermometer className="h-4 w-4 text-brand-600" /> Adjust Temperature
              </label>
              <span className="font-mono font-black text-sm text-gray-900">{temp}°C</span>
            </div>

            <input
              type="range"
              min={-20}
              max={120}
              step={1}
              value={temp}
              onChange={(e) => handleTempChange(Number(e.target.value))}
              className="w-full h-3 bg-gradient-to-r from-cyan-400 via-blue-400 to-red-500 rounded-lg appearance-none cursor-pointer"
            />

            <div className="flex justify-between text-[10px] font-bold text-gray-400">
              <span>-20°C (Freezing)</span>
              <span>0°C (Melting)</span>
              <span>100°C (Boiling)</span>
              <span>120°C</span>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-gray-500">Quick Temperature Presets:</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleTempChange(-10)}
                className={`p-2.5 rounded-2xl border-2 text-xs font-extrabold flex flex-col items-center gap-1 transition-all ${
                  isSolid ? "bg-cyan-50 border-cyan-500 text-cyan-900 shadow-xs" : "border-gray-200 hover:bg-gray-50 text-gray-700"
                }`}
              >
                <span>🧊 Freezing</span>
                <span className="text-[10px] font-mono text-cyan-600">-10°C</span>
              </button>

              <button
                type="button"
                onClick={() => handleTempChange(25)}
                className={`p-2.5 rounded-2xl border-2 text-xs font-extrabold flex flex-col items-center gap-1 transition-all ${
                  isLiquid ? "bg-blue-50 border-blue-500 text-blue-900 shadow-xs" : "border-gray-200 hover:bg-gray-50 text-gray-700"
                }`}
              >
                <span>💧 Room Temp</span>
                <span className="text-[10px] font-mono text-blue-600">25°C</span>
              </button>

              <button
                type="button"
                onClick={() => handleTempChange(105)}
                className={`p-2.5 rounded-2xl border-2 text-xs font-extrabold flex flex-col items-center gap-1 transition-all ${
                  isGas ? "bg-purple-50 border-purple-500 text-purple-900 shadow-xs" : "border-gray-200 hover:bg-gray-50 text-gray-700"
                }`}
              >
                <span>💨 Boiling</span>
                <span className="text-[10px] font-mono text-purple-600">105°C</span>
              </button>
            </div>
          </div>

          {/* Scientific State Breakdown */}
          <div className="rounded-2xl bg-gray-50 p-4 border border-gray-200 space-y-2 text-xs">
            <h4 className="font-black text-gray-900 flex items-center gap-1.5">
              <span>🔬</span> Molecular Behavior:
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {isSolid && "Molecules are closely packed in rigid rows. They have low thermal energy and keep a fixed geometric shape."}
              {isLiquid && "Molecules have enough heat to break free from the rigid lattice. They slide over one another and take the shape of the beaker."}
              {isGas && "Molecules have huge kinetic energy! They break completely free and fly far apart at high speed as vapor."}
            </p>
          </div>

          {challengeDone && (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-3.5 flex items-center gap-2.5 text-xs text-emerald-900 font-bold">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
              <span>Discovery badge earned: Master of Thermal Transitions!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
