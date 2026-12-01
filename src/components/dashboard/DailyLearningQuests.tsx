"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, CheckCircle2, Circle, ArrowRight, Trophy, Flame, Star, Compass } from "lucide-react";
import { playSfx } from "@/components/fun/sfx";

interface Props {
  streakDays: number;
  totalXP: number;
}

interface DailyQuest {
  id: string;
  title: string;
  description: string;
  emoji: string;
  href: string;
  rewardXP: number;
  completed: boolean;
}

const STORAGE_KEY = "am-daily-quests-state";

export default function DailyLearningQuests({ streakDays, totalXP }: Props) {
  const [todayKey] = useState(() => new Date().toISOString().slice(0, 10));
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.date === todayKey) {
          setCompletedIds(parsed.completedIds || []);
        }
      }
    } catch {
      /* ignore storage error */
    }
  }, [todayKey]);

  const toggleQuest = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    let updated: string[];
    if (completedIds.includes(id)) {
      updated = completedIds.filter((qId) => qId !== id);
      playSfx("tap");
    } else {
      updated = [...completedIds, id];
      playSfx("win");
    }
    setCompletedIds(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: todayKey, completedIds: updated }));
    } catch {
      /* ignore */
    }
  };

  const quests: DailyQuest[] = [
    {
      id: "math-lab-quest",
      title: "Math Lab Discovery",
      description: "Experiment with Ten-Frames, Clocks, or the Balance Scale",
      emoji: "🧮",
      href: "/dashboard/learn/math-lab",
      rewardXP: 30,
      completed: completedIds.includes("math-lab-quest"),
    },
    {
      id: "phonics-blend-quest",
      title: "Phonics Sound Slider",
      description: "Blend 3 words together in the Phonics Studio",
      emoji: "🔤",
      href: "/dashboard/learn/phonics-studio",
      rewardXP: 30,
      completed: completedIds.includes("phonics-blend-quest"),
    },
    {
      id: "creative-story-quest",
      title: "Story & Nature Explorer",
      description: "Listen to animal sounds in Fun Zone or read a storybook",
      emoji: "🦁",
      href: "/dashboard/fun",
      rewardXP: 25,
      completed: completedIds.includes("creative-story-quest"),
    },
  ];

  const completedCount = quests.filter((q) => q.completed).length;
  const allQuestsDone = completedCount === quests.length;

  return (
    <div className="rounded-3xl border-2 border-brand-200 bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/80 p-6 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3 border-brand-100">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-xs">
            <Compass className="h-5 w-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-base font-black text-gray-900 flex items-center gap-1.5">
              <span>Today&apos;s Learning Quests</span>
              <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-extrabold text-brand-700">
                {completedCount} / {quests.length} Done
              </span>
            </h3>
            <p className="text-xs text-gray-500">Complete daily cross-skill missions to boost your buddy&apos;s growth!</p>
          </div>
        </div>

        {/* Bonus badge */}
        <div className="flex items-center gap-2">
          {allQuestsDone ? (
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1 text-xs font-black text-white shadow-xs animate-bounce">
              <Trophy className="h-3.5 w-3.5" />
              <span>All Quests Complete! +50 XP Bonus</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              <span>Complete all 3 for Gold Star Sticker</span>
            </div>
          )}
        </div>
      </div>

      {/* Quests List */}
      <div className="grid gap-3 sm:grid-cols-3">
        {quests.map((q) => (
          <div
            key={q.id}
            className={`group relative flex flex-col justify-between rounded-2xl border-2 p-4 transition-all ${
              q.completed
                ? "border-emerald-300 bg-emerald-50/60 shadow-xs"
                : "border-gray-200 bg-white hover:border-brand-300 hover:shadow-sm"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl" aria-hidden="true">
                  {q.emoji}
                </span>
                <button
                  type="button"
                  onClick={(e) => toggleQuest(q.id, e)}
                  title={q.completed ? "Mark incomplete" : "Mark as completed"}
                  className="rounded-full p-1 text-gray-400 hover:text-emerald-600 transition-colors"
                >
                  {q.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 fill-emerald-100" />
                  ) : (
                    <Circle className="h-6 w-6 text-gray-300 hover:text-brand-400" />
                  )}
                </button>
              </div>

              <h4 className={`text-sm font-black ${q.completed ? "text-emerald-950 line-through opacity-80" : "text-gray-900"}`}>
                {q.title}
              </h4>
              <p className="text-xs text-gray-500 mt-1 leading-snug">{q.description}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] font-bold text-brand-600 flex items-center gap-1">
                <Star className="h-3 w-3 fill-brand-500 text-brand-500" /> +{q.rewardXP} XP
              </span>

              <Link
                href={q.href}
                className={`text-xs font-black flex items-center gap-1 transition-all ${
                  q.completed
                    ? "text-emerald-700 hover:text-emerald-900"
                    : "text-brand-600 hover:text-brand-800"
                }`}
              >
                <span>{q.completed ? "Revisit" : "Start Quest"}</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
