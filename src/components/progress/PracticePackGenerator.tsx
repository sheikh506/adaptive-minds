"use client";

import { useState } from "react";
import { Printer, Download, Sparkles, CheckCircle2, RefreshCw, FileText, Settings2 } from "lucide-react";
import type { HolisticGrowthProfile } from "@/lib/radar-insights";

interface Props {
  profile: HolisticGrowthProfile;
}

export default function PracticePackGenerator({ profile }: Props) {
  const [includeTenFrame, setIncludeTenFrame] = useState(true);
  const [includePhonics, setIncludePhonics] = useState(true);
  const [includeClock, setIncludeClock] = useState(true);
  const [includeScience, setIncludeScience] = useState(false);
  const [studentName, setStudentName] = useState(profile.studentName);
  const [dateStr, setDateStr] = useState(new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Controls & Configuration Bar (Hidden in Print) */}
      <div className="print:hidden rounded-3xl bg-gradient-to-r from-purple-50 via-indigo-50 to-brand-50 p-6 border-2 border-purple-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">
              📑
            </span>
            <div>
              <h3 className="text-lg font-black text-gray-900">Personalized Practice Pack Generator</h3>
              <p className="text-xs text-gray-600">
                Create print-ready physical worksheets tailored specifically to {profile.studentName}&apos;s learning priorities.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handlePrint}
            className="btn-chunky bg-purple-600 px-5 py-2.5 text-sm font-black text-white hover:bg-purple-700 shadow-md flex items-center gap-2"
          >
            <Printer className="h-4 w-4" />
            <span>Print Worksheets</span>
          </button>
        </div>

        {/* Customization toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-purple-100">
          <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer bg-white/80 p-2.5 rounded-2xl border border-purple-100">
            <input
              type="checkbox"
              checked={includeTenFrame}
              onChange={(e) => setIncludeTenFrame(e.target.checked)}
              className="rounded text-purple-600 focus:ring-purple-500 h-4 w-4"
            />
            <span>🧮 Ten-Frame Number Bonds</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer bg-white/80 p-2.5 rounded-2xl border border-purple-100">
            <input
              type="checkbox"
              checked={includePhonics}
              onChange={(e) => setIncludePhonics(e.target.checked)}
              className="rounded text-purple-600 focus:ring-purple-500 h-4 w-4"
            />
            <span>🔤 Phoneme Sound Boxes</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer bg-white/80 p-2.5 rounded-2xl border border-purple-100">
            <input
              type="checkbox"
              checked={includeClock}
              onChange={(e) => setIncludeClock(e.target.checked)}
              className="rounded text-purple-600 focus:ring-purple-500 h-4 w-4"
            />
            <span>⏰ Clock Time Drills</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer bg-white/80 p-2.5 rounded-2xl border border-purple-100">
            <input
              type="checkbox"
              checked={includeScience}
              onChange={(e) => setIncludeScience(e.target.checked)}
              className="rounded text-purple-600 focus:ring-purple-500 h-4 w-4"
            />
            <span>🔬 Science Observation Matrix</span>
          </label>
        </div>
      </div>

      {/* Printable Sheet View (High-contrast, crisp print layout) */}
      <div className="space-y-8 bg-white p-6 sm:p-10 rounded-3xl border-2 border-gray-200 shadow-sm print:border-none print:shadow-none print:p-0">
        {/* Printable Header Banner */}
        <div className="flex items-center justify-between border-b-2 border-black pb-4">
          <div>
            <h2 className="text-2xl font-black text-black uppercase tracking-tight">AdaptiveMinds Practice Pack</h2>
            <p className="text-xs text-gray-600 font-semibold">Personalized Developmental Learning Kit</p>
          </div>
          <div className="text-right text-xs font-bold space-y-1">
            <p>
              Name: <span className="border-b border-black inline-block min-w-32 text-center">{studentName}</span>
            </p>
            <p>
              Date: <span className="border-b border-black inline-block min-w-32 text-center">{dateStr}</span>
            </p>
          </div>
        </div>

        {/* Section 1: Ten-Frame Friends of 10 */}
        {includeTenFrame && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-black">Part 1: Ten-Frame Friends of 10</h3>
              <span className="text-xs font-bold text-gray-500">Fill in the missing dots to make 10!</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { given: 7, formula: "7 + ___ = 10" },
                { given: 4, formula: "4 + ___ = 10" },
                { given: 6, formula: "6 + ___ = 10" },
                { given: 8, formula: "8 + ___ = 10" },
              ].map((ex, idx) => (
                <div key={idx} className="rounded-2xl border-2 border-black p-4 space-y-3">
                  <div className="grid grid-rows-2 grid-cols-5 gap-2 border border-black p-2 bg-gray-50/50">
                    {Array.from({ length: 10 }).map((_, slotIdx) => (
                      <div
                        key={slotIdx}
                        className={`h-9 w-full rounded-md border border-black flex items-center justify-center ${
                          slotIdx < ex.given ? "bg-black text-white" : "bg-white"
                        }`}
                      >
                        {slotIdx < ex.given && <span className="text-sm font-black">●</span>}
                      </div>
                    ))}
                  </div>
                  <p className="text-center font-mono font-black text-lg text-black">{ex.formula}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 2: Phonemic CVC Sound Boxes */}
        {includePhonics && (
          <div className="space-y-4 pt-4 border-t-2 border-dashed border-gray-300">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-black">Part 2: Phoneme Sound Boxes & Spelling</h3>
              <span className="text-xs font-bold text-gray-500">Say each sound aloud, write one letter in each box!</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { word: "c a t", hint: "🐱 Cat", clue: "A furry pet that purrs" },
                { word: "s u n", hint: "☀️ Sun", clue: "Shines bright in the sky" },
                { word: "b u s", hint: "🚌 Bus", clue: "Takes children to school" },
                { word: "d o g", hint: "🐶 Dog", clue: "A friendly animal that barks" },
              ].map((item, idx) => (
                <div key={idx} className="rounded-2xl border-2 border-black p-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-3xl" aria-hidden="true">
                      {item.hint.split(" ")[0]}
                    </span>
                    <p className="text-xs font-bold text-gray-600 mt-1">{item.clue}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-12 w-12 border-2 border-black rounded-lg flex items-center justify-center font-bold text-xl" />
                    <div className="h-12 w-12 border-2 border-black rounded-lg flex items-center justify-center font-bold text-xl" />
                    <div className="h-12 w-12 border-2 border-black rounded-lg flex items-center justify-center font-bold text-xl" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 3: Analog Clock Time Telling */}
        {includeClock && (
          <div className="space-y-4 pt-4 border-t-2 border-dashed border-gray-300">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-black">Part 3: Clock Hands & Time Telling</h3>
              <span className="text-xs font-bold text-gray-500">Draw the hour and minute hands!</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { time: "3:00", text: "3 o'clock" },
                { time: "7:30", text: "Half past 7" },
                { time: "9:15", text: "Quarter past 9" },
                { time: "12:45", text: "Quarter to 1" },
              ].map((c, idx) => (
                <div key={idx} className="rounded-2xl border-2 border-black p-3 space-y-2 flex flex-col items-center">
                  <div className="h-24 w-24 rounded-full border-2 border-black relative flex items-center justify-center bg-gray-50/50">
                    <span className="absolute top-1 text-[10px] font-black">12</span>
                    <span className="absolute right-1 text-[10px] font-black">3</span>
                    <span className="absolute bottom-1 text-[10px] font-black">6</span>
                    <span className="absolute left-1 text-[10px] font-black">9</span>
                    <div className="h-2 w-2 bg-black rounded-full" />
                  </div>
                  <p className="font-mono font-black text-base text-black">{c.time}</p>
                  <p className="text-[11px] font-bold text-gray-600">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 4: Science Living vs Non-Living Matrix */}
        {includeScience && (
          <div className="space-y-4 pt-4 border-t-2 border-dashed border-gray-300">
            <h3 className="text-base font-black text-black">Part 4: Science Classification Matrix</h3>
            <table className="w-full border-collapse border-2 border-black text-xs font-bold text-center">
              <thead>
                <tr className="bg-gray-100 border-b-2 border-black">
                  <th className="p-2 text-left">Object</th>
                  <th className="p-2">Needs Water?</th>
                  <th className="p-2">Can Grow?</th>
                  <th className="p-2">Living or Non-Living?</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "🌻 Sunflower" },
                  { name: "🪨 River Rock" },
                  { name: "🐸 Tree Frog" },
                  { name: "🚗 Toy Car" },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-black">
                    <td className="p-2 text-left font-bold">{row.name}</td>
                    <td className="p-2">[ ] Yes / [ ] No</td>
                    <td className="p-2">[ ] Yes / [ ] No</td>
                    <td className="p-2 border-l border-black">_________________</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Print Footer Score Box */}
        <div className="flex items-center justify-between border-t-2 border-black pt-4 text-xs font-bold">
          <span>⭐️ Great Effort! Gold Star Badge: [  ]</span>
          <span>Teacher / Parent Signature: ______________________</span>
        </div>
      </div>
    </div>
  );
}
