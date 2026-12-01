"use client";

import { useState } from "react";
import type { HolisticGrowthProfile } from "@/lib/radar-insights";
import SkillRadarChart from "./SkillRadarChart";
import PracticePackGenerator from "./PracticePackGenerator";
import AchievementCertificate from "./AchievementCertificate";
import {
  Sparkles,
  Award,
  FileText,
  Brain,
  Layers,
  HeartHandshake,
  CheckCircle2,
  Clock,
  Printer,
  ChevronRight,
  ShieldCheck,
  Compass,
} from "lucide-react";
import { playSfx } from "@/components/fun/sfx";

interface Props {
  profile: HolisticGrowthProfile;
}

export default function GrowthPortfolio({ profile }: Props) {
  const [activeTab, setActiveTab] = useState<"radar" | "iep" | "practice" | "certificate">("radar");

  const handleTabChange = (tab: "radar" | "iep" | "practice" | "certificate") => {
    setActiveTab(tab);
    playSfx("tap");
  };

  return (
    <div className="space-y-6">
      {/* Portfolio Header Bar (Hidden on print) */}
      <div className="print:hidden rounded-3xl bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 p-6 text-white shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs mb-2">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Holistic Growth & Insights Portfolio
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">{profile.studentName}&apos;s Learning Portfolio</h2>
            <p className="text-xs sm:text-sm text-brand-100 mt-1 max-w-xl">
              5-pillar developmental skill tracking, adaptive IEP insights, customized practice packs, and milestone diplomas.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto bg-white/10 p-3 rounded-2xl border border-white/20">
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-wider text-brand-200 font-bold">Overall Mastery</p>
              <p className="text-2xl font-black">{profile.overallMasteryRate}%</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
              ⭐️
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1 border-t border-white/20 pt-4">
          {[
            { id: "radar", label: "Skill Radar & Analytics", icon: Brain },
            { id: "iep", label: "IEP & Adaptive Accommodations", icon: HeartHandshake },
            { id: "practice", label: "Printable Practice Pack", icon: FileText },
            { id: "certificate", label: "Certificate Studio", icon: Award },
          ].map((tab) => {
            const isCurrent = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id as any)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap ${
                  isCurrent
                    ? "bg-white text-brand-700 shadow-md font-extrabold"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Skill Radar & Analytics */}
      {activeTab === "radar" && (
        <div className="space-y-6">
          {/* Executive Summary Card */}
          <div className="rounded-3xl bg-amber-50/70 p-5 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="text-3xl" aria-hidden="true">
                💡
              </span>
              <div>
                <h4 className="text-sm font-extrabold text-amber-950">Developmental Narrative Summary</h4>
                <p className="text-xs text-amber-900 mt-0.5 leading-relaxed">{profile.narrativeSummary}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="rounded-xl bg-emerald-100 text-emerald-800 text-[11px] font-black px-3 py-1.5 border border-emerald-300">
                Top: {profile.dominantStrength.label} ({profile.dominantStrength.score}%)
              </span>
            </div>
          </div>

          <SkillRadarChart profile={profile} />
        </div>
      )}

      {/* Tab 2: IEP & Early Intervention Accommodations */}
      {activeTab === "iep" && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-sm space-y-6">
            <div className="border-b pb-4 border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-brand-600" /> Individualized Education & Accommodation Profile
                </h3>
                <p className="text-xs text-gray-500">
                  Targeted multi-sensory accommodations and cognitive load pacing settings for {profile.studentName}.
                </p>
              </div>
            </div>

            {/* Pillar Accommodations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 space-y-2">
                <div className="flex items-center gap-2 text-blue-900 font-extrabold text-sm">
                  <span>🧮</span> Concrete Math Manipulatives
                </div>
                <p className="text-xs text-blue-800 leading-relaxed">
                  Provide interactive ten-frames, physical counters, and balance scales before transitioning to symbolic notation.
                </p>
                <div className="text-[11px] font-bold text-blue-700 bg-blue-100/70 p-2 rounded-xl">
                  Status: Integrated in Math Manipulatives Lab (`/dashboard/learn/math-lab`)
                </div>
              </div>

              <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4 space-y-2">
                <div className="flex items-center gap-2 text-purple-900 font-extrabold text-sm">
                  <span>🔤</span> Multi-Sensory Phonics & Audio Read-Aloud
                </div>
                <p className="text-xs text-purple-800 leading-relaxed">
                  Pair phoneme slider tiles with high-definition neural educator speech read-alouds and decodable syllable tapping.
                </p>
                <div className="text-[11px] font-bold text-purple-700 bg-purple-100/70 p-2 rounded-xl">
                  Status: Natural Teacher Voice Enabled (`Miss Sonia` & `Miss Jenny`)
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
                  <span>⏱️</span> Unhurried Pacing & Stretch Reminders
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Zero countdown timers on questions. Automatic gentle stretch reminder triggered every 15 minutes of continuous study.
                </p>
                <div className="text-[11px] font-bold text-emerald-700 bg-emerald-100/70 p-2 rounded-xl">
                  Status: Active across all exercises and placement tests
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
                <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
                  <span>💛</span> Emotional Regulation & Mindful Pauses
                </div>
                <p className="text-xs text-amber-800 leading-relaxed">
                  Growth-mindset retry encouragement after consecutive errors with Calm Cloud breathing guide.
                </p>
                <div className="text-[11px] font-bold text-amber-700 bg-amber-100/70 p-2 rounded-xl">
                  Status: Gentle retries and SEL exercises active
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Printable Practice Pack Generator */}
      {activeTab === "practice" && (
        <div>
          <PracticePackGenerator profile={profile} />
        </div>
      )}

      {/* Tab 4: Certificate Studio */}
      {activeTab === "certificate" && (
        <div>
          <AchievementCertificate studentName={profile.studentName} />
        </div>
      )}
    </div>
  );
}
