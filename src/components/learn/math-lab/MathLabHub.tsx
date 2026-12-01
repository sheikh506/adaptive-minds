"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Printer, ArrowLeft, Volume2, HelpCircle } from "lucide-react";
import TenFrameStudio from "./TenFrameStudio";
import ClockLab from "./ClockLab";
import BalanceScaleLab from "./BalanceScaleLab";
import { say } from "@/components/fun/voice";

export type MathToolId = "ten-frames" | "clock-lab" | "balance-scale";

export default function MathLabHub() {
  const [activeTab, setActiveTab] = useState<MathToolId>("ten-frames");

  const tools = [
    {
      id: "ten-frames" as const,
      label: "Ten-Frames Studio",
      emoji: "🧮",
      tagline: "Subitizing, Friends of 10 & 20-Frames",
      color: "from-amber-400 to-orange-500",
    },
    {
      id: "clock-lab" as const,
      label: "Clock & Time Lab",
      emoji: "⏰",
      tagline: "Analog, Digital & Day/Night Skies",
      color: "from-sky-400 to-indigo-500",
    },
    {
      id: "balance-scale" as const,
      label: "Balance Scales",
      emoji: "⚖️",
      tagline: "Weight Physics, Equality & Mystery Values",
      color: "from-emerald-400 to-teal-600",
    },
  ];

  const handleTabChange = (toolId: MathToolId) => {
    setActiveTab(toolId);
    if (toolId === "ten-frames") {
      say("Ten-Frame Studio! Count, arrange, and discover friends of 10.");
    } else if (toolId === "clock-lab") {
      say("Clock Lab! Explore the hour and minute hands and day and night time.");
    } else if (toolId === "balance-scale") {
      say("Balance Scale Station! Compare weights and balance math equations.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Tool Switcher Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {tools.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTabChange(t.id)}
              className={`group relative flex items-center gap-3.5 rounded-3xl p-4 text-left transition-all ${
                isActive
                  ? "bg-white border-3 border-brand-500 shadow-md scale-[1.02]"
                  : "bg-white/80 border-2 border-gray-200 hover:border-brand-200 hover:bg-white"
              }`}
            >
              <div
                className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${t.color} text-2xl text-white shadow-sm`}
              >
                {t.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-base font-extrabold text-gray-900 group-hover:text-brand-600 transition-colors">
                  {t.label}
                </p>
                <p className="text-xs text-gray-500 truncate">{t.tagline}</p>
              </div>
              {isActive && (
                <div className="h-2 w-2 rounded-full bg-brand-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Manipulative Workstation */}
      <div className="rounded-3xl bg-white p-5 sm:p-8 border-2 border-gray-100 shadow-sm">
        {activeTab === "ten-frames" && <TenFrameStudio />}
        {activeTab === "clock-lab" && <ClockLab />}
        {activeTab === "balance-scale" && <BalanceScaleLab />}
      </div>

      {/* Printable Manipulative Resources Footer */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-50 via-indigo-50 to-brand-50 p-6 border-2 border-purple-100 space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">
              🖨️
            </span>
            <div>
              <h4 className="text-base font-extrabold text-gray-900">Hands-On Printable Math Mats</h4>
              <p className="text-xs text-gray-600">Print companion mats to pair physical counters and clocks with digital practice.</p>
            </div>
          </div>
          <Link
            href="/dashboard/learn/printables"
            className="flex items-center gap-1.5 rounded-2xl bg-white px-4 py-2 text-xs font-black text-purple-900 shadow-sm hover:bg-purple-100 transition-colors border border-purple-200"
          >
            <Printer className="h-4 w-4 text-purple-600" />
            <span>View All Printables</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link
            href="/print/ten-frame"
            target="_blank"
            className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-700 shadow-2xs hover:bg-white border border-gray-200"
          >
            📄 Ten-Frame Sheet
          </Link>
          <Link
            href="/print/clock-faces"
            target="_blank"
            className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-700 shadow-2xs hover:bg-white border border-gray-200"
          >
            📄 Clock Faces
          </Link>
          <Link
            href="/print/number-bonds"
            target="_blank"
            className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-700 shadow-2xs hover:bg-white border border-gray-200"
          >
            📄 Number Bonds Mat
          </Link>
          <Link
            href="/print/place-value-mats"
            target="_blank"
            className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-700 shadow-2xs hover:bg-white border border-gray-200"
          >
            📄 Place Value Mat
          </Link>
          <Link
            href="/print/fraction-circles"
            target="_blank"
            className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-700 shadow-2xs hover:bg-white border border-gray-200"
          >
            📄 Fraction Circles
          </Link>
        </div>
      </div>
    </div>
  );
}
