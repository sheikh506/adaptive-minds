"use client";

import { useState } from "react";
import { Award, Printer, Sparkles, Trophy, Download, Check, RefreshCw } from "lucide-react";
import { playSfx } from "@/components/fun/sfx";

interface Props {
  studentName?: string;
  initialTitle?: string;
  initialAwardType?: string;
}

interface CertificateTemplate {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  defaultReason: string;
  ribbonColor: string; // "amber" | "emerald" | "purple" | "blue"
}

const TEMPLATES: CertificateTemplate[] = [
  {
    id: "math-master",
    title: "Master Math Explorer",
    subtitle: "Outstanding Number Sense & Problem Solving",
    emoji: "🧮",
    defaultReason: "For brilliant dedication in subitizing, ten-frame discovery, balance scale algebra, and enthusiastic mathematical thinking.",
    ribbonColor: "amber",
  },
  {
    id: "phonics-champion",
    title: "Phonics & Reading Champion",
    subtitle: "Excellence in Early Literacy & Story Discovery",
    emoji: "📚",
    defaultReason: "For fantastic listening, phonemic blending, expressive read-alouds, and creating imaginative storybooks.",
    ribbonColor: "purple",
  },
  {
    id: "curious-scientist",
    title: "Curious Junior Scientist",
    subtitle: "Inquiry, Exploration & Discovery Award",
    emoji: "🔬",
    defaultReason: "For asking wonderful questions, exploring nature and animal sounds, and investigating how our world works with great care.",
    ribbonColor: "emerald",
  },
  {
    id: "logic-detective",
    title: "Super Logic Detective",
    subtitle: "Spatial Reasoning & Creative Thinking",
    emoji: "🧠",
    defaultReason: "For outstanding perseverance in solving sliding tile puzzles, pattern detection, and early coding sequences.",
    ribbonColor: "blue",
  },
  {
    id: "mindset-hero",
    title: "Growth Mindset Hero",
    subtitle: "Empathy, Kindness & Resilient Learning",
    emoji: "💛",
    defaultReason: "For showing kindness to friends, practicing calm breathing when things get tough, and understanding that mistakes help our brains grow.",
    ribbonColor: "amber",
  },
];

export default function AchievementCertificate({
  studentName = "Super Learner",
  initialTitle,
  initialAwardType = "math-master",
}: Props) {
  const [selectedTemplate, setSelectedTemplate] = useState<CertificateTemplate>(
    TEMPLATES.find((t) => t.id === initialAwardType) || TEMPLATES[0]
  );
  const [name, setName] = useState(studentName);
  const [customReason, setCustomReason] = useState(selectedTemplate.defaultReason);
  const [teacherName, setTeacherName] = useState("AdaptiveMinds Educator");
  const [dateStr, setDateStr] = useState(
    new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
  );
  const [theme, setTheme] = useState<"gold" | "royal" | "emerald" | "sapphire">("gold");

  const handleSelectTemplate = (tpl: CertificateTemplate) => {
    setSelectedTemplate(tpl);
    setCustomReason(tpl.defaultReason);
    playSfx("tap");
  };

  const handlePrint = () => {
    playSfx("win");
    window.print();
  };

  const themeStyles = {
    gold: {
      border: "border-amber-400",
      innerBorder: "border-amber-300",
      accent: "text-amber-800",
      bgGradient: "from-amber-50/70 via-yellow-50/30 to-amber-50/50",
      badgeBg: "bg-amber-500",
      badgeText: "text-amber-950",
      ribbonIcon: "🏆",
    },
    royal: {
      border: "border-purple-400",
      innerBorder: "border-purple-300",
      accent: "text-purple-800",
      bgGradient: "from-purple-50/70 via-fuchsia-50/30 to-purple-50/50",
      badgeBg: "bg-purple-600",
      badgeText: "text-purple-950",
      ribbonIcon: "👑",
    },
    emerald: {
      border: "border-emerald-400",
      innerBorder: "border-emerald-300",
      accent: "text-emerald-800",
      bgGradient: "from-emerald-50/70 via-teal-50/30 to-emerald-50/50",
      badgeBg: "bg-emerald-600",
      badgeText: "text-emerald-950",
      ribbonIcon: "🌿",
    },
    sapphire: {
      border: "border-blue-400",
      innerBorder: "border-blue-300",
      accent: "text-blue-800",
      bgGradient: "from-blue-50/70 via-indigo-50/30 to-blue-50/50",
      badgeBg: "bg-blue-600",
      badgeText: "text-blue-950",
      ribbonIcon: "💎",
    },
  }[theme];

  return (
    <div className="space-y-6">
      {/* Interactive Customization Studio (Hidden during physical print) */}
      <div className="print:hidden rounded-3xl bg-white p-6 border-2 border-brand-100 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 border-gray-100">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-gray-900">Achievement Diploma & Certificate Studio</h3>
              <p className="text-xs text-gray-500">
                Generate high-resolution printable award diplomas to celebrate milestone milestones.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handlePrint}
            className="btn-chunky bg-brand-500 px-5 py-2.5 text-sm font-black text-white hover:bg-brand-600 shadow-md flex items-center gap-2 self-start sm:self-auto"
          >
            <Printer className="h-4 w-4" />
            <span>Print Diploma</span>
          </button>
        </div>

        {/* Milestone Template Picker */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-600">Select Award Category</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {TEMPLATES.map((tpl) => {
              const isSelected = selectedTemplate.id === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl)}
                  className={`flex flex-col items-center text-center p-3 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? "border-brand-500 bg-brand-50 shadow-xs"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-2xl mb-1">{tpl.emoji}</span>
                  <span className="text-xs font-extrabold text-gray-900 leading-tight">{tpl.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Customization Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Student Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-brand-500 focus:outline-hidden"
              placeholder="Student Name"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Teacher / Mentor Name</label>
            <input
              type="text"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-brand-500 focus:outline-hidden"
              placeholder="Educator Name"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Theme Palette</label>
            <div className="flex items-center gap-2 pt-1">
              {[
                { id: "gold", label: "Gold", bg: "bg-amber-400" },
                { id: "royal", label: "Royal", bg: "bg-purple-500" },
                { id: "emerald", label: "Emerald", bg: "bg-emerald-500" },
                { id: "sapphire", label: "Sapphire", bg: "bg-blue-500" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id as any)}
                  className={`h-7 w-7 rounded-full ${t.bg} border-2 flex items-center justify-center transition-transform ${
                    theme === t.id ? "scale-110 border-black ring-2 ring-brand-300" : "border-white"
                  }`}
                  title={t.label}
                >
                  {theme === t.id && <Check className="h-3.5 w-3.5 text-white" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-700 block mb-1">Dedication & Accomplishment Citation</label>
          <textarea
            rows={2}
            value={customReason}
            onChange={(e) => setCustomReason(e.target.value)}
            className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 focus:border-brand-500 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Diploma Frame & Canvas (Print Optimized) */}
      <div className="relative mx-auto max-w-4xl bg-white p-8 sm:p-12 rounded-3xl border-8 border-double shadow-lg print:border-4 print:shadow-none print:p-8 print:m-0 print:w-full print:max-w-none">
        <div
          className={`relative rounded-2xl border-4 ${themeStyles.border} bg-gradient-to-b ${themeStyles.bgGradient} p-8 sm:p-12 text-center space-y-6 overflow-hidden`}
        >
          {/* Decorative Corner Filigrees */}
          <div className="absolute top-3 left-3 text-2xl select-none opacity-60">✨</div>
          <div className="absolute top-3 right-3 text-2xl select-none opacity-60">✨</div>
          <div className="absolute bottom-3 left-3 text-2xl select-none opacity-60">🌟</div>
          <div className="absolute bottom-3 right-3 text-2xl select-none opacity-60">🌟</div>

          {/* Header */}
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-gray-700 shadow-xs border border-gray-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" /> AdaptiveMinds Official Diploma
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-gray-900 mt-2 uppercase">
              Certificate of Achievement
            </h1>
            <p className="text-xs sm:text-sm font-serif italic text-gray-600">
              This prestigious milestone honors outstanding growth and curious discovery
            </p>
          </div>

          {/* Student Recipient Presentation */}
          <div className="space-y-1 py-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Proudly Awarded To</p>
            <div className="border-b-2 border-black/80 max-w-md mx-auto pb-1">
              <span className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-900 tracking-wide text-brand-700">
                {name || "Super Learner"}
              </span>
            </div>
          </div>

          {/* Award Title & Reason */}
          <div className="max-w-2xl mx-auto space-y-2">
            <div className="flex items-center justify-center gap-2">
              <span className="text-3xl" aria-hidden="true">
                {selectedTemplate.emoji}
              </span>
              <h2 className={`text-xl sm:text-2xl font-black ${themeStyles.accent}`}>
                {selectedTemplate.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700 leading-relaxed italic px-4">
              &ldquo;{customReason}&rdquo;
            </p>
          </div>

          {/* Official Seal & Signatures */}
          <div className="grid grid-cols-3 items-end pt-6 border-t border-gray-300 max-w-2xl mx-auto gap-4">
            {/* Educator Signature */}
            <div className="text-center space-y-1">
              <div className="border-b border-black font-serif italic text-sm text-gray-800 pb-1">
                {teacherName || "Educator"}
              </div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Educator / Mentor</p>
            </div>

            {/* Emblem Medal */}
            <div className="flex flex-col items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-yellow-500 shadow-md border-2 border-amber-200 text-3xl">
                {themeStyles.ribbonIcon}
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-900 mt-1">Official Seal</span>
            </div>

            {/* Date */}
            <div className="text-center space-y-1">
              <div className="border-b border-black text-xs font-bold text-gray-800 pb-1">
                {dateStr}
              </div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Date Awarded</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
