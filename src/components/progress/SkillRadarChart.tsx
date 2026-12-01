"use client";

import { useState } from "react";
import type { RadarDimension, HolisticGrowthProfile } from "@/lib/radar-insights";
import { Sparkles, Trophy, HelpCircle, ArrowRight, CheckCircle2, ChevronRight, BarChart2 } from "lucide-react";

interface Props {
  profile: HolisticGrowthProfile;
}

export default function SkillRadarChart({ profile }: Props) {
  const [selectedKey, setSelectedKey] = useState<string>("literacy");
  const dimensions = profile.dimensions;
  const selectedDimension = dimensions.find((d) => d.key === selectedKey) || dimensions[0];

  // Radar Geometry Constants
  const cx = 150;
  const cy = 150;
  const maxR = 110;
  const totalAxes = dimensions.length; // 5

  // Calculate polygon points for a given set of scores (0 - 100)
  const getPolygonPoints = (scores: number[]) => {
    return scores
      .map((score, i) => {
        const angle = (i * (360 / totalAxes) - 90) * (Math.PI / 180);
        const r = (score / 100) * maxR;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  };

  const studentPoints = getPolygonPoints(dimensions.map((d) => d.score));
  const cohortPoints = getPolygonPoints(dimensions.map((d) => d.cohortBaseline));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Interactive SVG Radar Web */}
      <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-indigo-50/60 via-brand-50/30 to-white p-6 border border-brand-100 shadow-xs">
        <div className="flex items-center justify-between w-full mb-2">
          <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-1.5">
            <span className="text-lg">🕸️</span> Developmental Skill Radar
          </h3>
          <div className="flex items-center gap-3 text-[11px] font-bold">
            <span className="flex items-center gap-1 text-brand-700">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-500 inline-block" /> {profile.studentName}
            </span>
            <span className="flex items-center gap-1 text-gray-400">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300 inline-block" /> Cohort Baseline
            </span>
          </div>
        </div>

        <div className="relative w-full max-w-[320px] aspect-square">
          <svg viewBox="0 0 300 300" className="w-full h-full overflow-visible">
            {/* Concentric Web Polygons (20%, 40%, 60%, 80%, 100%) */}
            {[20, 40, 60, 80, 100].map((level) => {
              const pts = getPolygonPoints(Array(totalAxes).fill(level));
              return (
                <polygon
                  key={level}
                  points={pts}
                  fill={level === 100 ? "#f8fafc" : "none"}
                  stroke="#e2e8f0"
                  strokeWidth="1.2"
                  strokeDasharray={level < 100 ? "3 3" : "none"}
                />
              );
            })}

            {/* Axis Lines from Center to Vertices */}
            {dimensions.map((_, i) => {
              const angle = (i * (360 / totalAxes) - 90) * (Math.PI / 180);
              const x2 = cx + maxR * Math.cos(angle);
              const y2 = cy + maxR * Math.sin(angle);
              return <line key={i} x1={cx} y1={cy} x2={x2} y2={y2} stroke="#cbd5e1" strokeWidth="1" />;
            })}

            {/* Cohort Baseline Area */}
            <polygon
              points={cohortPoints}
              fill="rgba(148, 163, 184, 0.15)"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Student Score Polygon with Brand Gradient */}
            <polygon
              points={studentPoints}
              fill="rgba(59, 130, 246, 0.28)"
              stroke="#2563eb"
              strokeWidth="2.5"
              className="drop-shadow-sm transition-all duration-500 ease-out"
            />

            {/* Interactive Vertex Nodes */}
            {dimensions.map((d, i) => {
              const angle = (i * (360 / totalAxes) - 90) * (Math.PI / 180);
              const r = (d.score / 100) * maxR;
              const x = cx + r * Math.cos(angle);
              const y = cy + r * Math.sin(angle);

              // Outer label positioning
              const labelR = maxR + 24;
              const lx = cx + labelR * Math.cos(angle);
              const ly = cy + labelR * Math.sin(angle);
              const isSelected = selectedKey === d.key;

              return (
                <g key={d.key} className="cursor-pointer group" onClick={() => setSelectedKey(d.key)}>
                  {/* Vertex Dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? "6" : "4.5"}
                    fill={isSelected ? "#2563eb" : "#ffffff"}
                    stroke="#2563eb"
                    strokeWidth="2.5"
                    className="transition-transform group-hover:scale-125"
                  />

                  {/* Outer Axis Label */}
                  <text
                    x={lx}
                    y={ly + 4}
                    textAnchor="middle"
                    className={`text-[10px] font-extrabold select-none transition-colors ${
                      isSelected ? "fill-brand-700 font-black text-[11px]" : "fill-gray-600 group-hover:fill-gray-900"
                    }`}
                  >
                    {d.emoji} {d.label.split(" ")[0]} ({d.score}%)
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="text-[11px] text-gray-500 mt-2 text-center">
          Tap any point or dimension on the radar to inspect detailed skill insights.
        </p>
      </div>

      {/* Selected Dimension Deep-Dive Card */}
      <div className="lg:col-span-5 rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b pb-3 border-gray-100">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl" aria-hidden="true">
              {selectedDimension.emoji}
            </span>
            <div>
              <h4 className="font-extrabold text-gray-900 text-base">{selectedDimension.label}</h4>
              <p className="text-xs text-gray-500">{selectedDimension.description}</p>
            </div>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-black text-brand-700 border border-brand-200">
            {selectedDimension.score}%
          </span>
        </div>

        {/* Comparison with Baseline */}
        <div className="rounded-2xl bg-gray-50 p-3 space-y-1.5 text-xs font-semibold">
          <div className="flex items-center justify-between text-gray-600">
            <span>Student Score</span>
            <span className="font-extrabold text-brand-600">{selectedDimension.score}%</span>
          </div>
          <div className="flex items-center justify-between text-gray-500">
            <span>Age-Level Baseline</span>
            <span>{selectedDimension.cohortBaseline}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full bg-brand-500 rounded-full transition-all duration-500"
              style={{ width: `${selectedDimension.score}%` }}
            />
          </div>
        </div>

        {/* Demonstrated Strengths */}
        <div className="space-y-1.5">
          <p className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Key Strengths
          </p>
          <ul className="text-xs text-gray-600 space-y-1 list-disc pl-4">
            {selectedDimension.strengths.map((str, idx) => (
              <li key={idx}>{str}</li>
            ))}
          </ul>
        </div>

        {/* Recommended Home/Classroom Activities */}
        <div className="space-y-1.5 rounded-2xl bg-amber-50/60 p-3 border border-amber-200 text-xs">
          <p className="font-bold text-amber-900 flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" /> Actionable Next Steps
          </p>
          <ul className="text-amber-800 space-y-1 list-disc pl-4 mt-1">
            {selectedDimension.recommendations.map((rec, idx) => (
              <li key={idx}>{rec}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
