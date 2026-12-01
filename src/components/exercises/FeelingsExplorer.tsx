"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { FeelingsCard, SocialScenario } from "@/lib/feelings";
import { say, stopSpeaking } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";
import { Volume2, Sparkles, Heart, CheckCircle2 } from "lucide-react";
import EmpathyMirror from "@/components/learn/feelings/EmpathyMirror";
import BreathingBubbles from "@/components/learn/feelings/BreathingBubbles";

// ─── Feelings card ────────────────────────────────────────────────────────────

function FeelingsTile({
  card,
  onSelect,
  selected,
}: {
  card: FeelingsCard;
  onSelect: (id: string) => void;
  selected: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(card.id)}
      aria-pressed={selected}
      className={cn(
        "flex flex-col items-center rounded-3xl border-2 p-4 text-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400",
        selected
          ? "border-brand-500 bg-brand-50 shadow-md scale-105"
          : "border-gray-200 bg-white hover:border-brand-300 hover:bg-brand-50"
      )}
    >
      <span className="text-5xl" aria-hidden="true">
        {card.emoji}
      </span>
      <span className="mt-2 text-sm font-extrabold text-gray-900">{card.feeling}</span>
    </button>
  );
}

function FeelingsDetail({ card }: { card: FeelingsCard }) {
  const speakDetails = () => {
    stopSpeaking();
    playSfx("tap");
    say(
      `${card.feeling}! ${card.description}. You might feel this when ${card.examples.join(
        ", or "
      )}. Tip: ${card.copingTip}`
    );
  };

  return (
    <div className="rounded-3xl border-2 border-brand-200 bg-brand-50/80 p-6 space-y-4 shadow-sm animate-in fade-in">
      <div className="flex items-center justify-between border-b pb-3 border-brand-100">
        <div className="flex items-center gap-4">
          <span className="text-6xl" aria-hidden="true">
            {card.emoji}
          </span>
          <div>
            <h3 className="text-2xl font-extrabold text-gray-900">{card.feeling}</h3>
            <p className="text-sm text-gray-700">{card.description}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={speakDetails}
          className="flex items-center gap-1.5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold px-3 py-2 text-xs shadow-sm"
        >
          <Volume2 className="h-4 w-4" />
          <span>Listen</span>
        </button>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">
          You might feel {card.feeling.toLowerCase()} when…
        </p>
        <ul className="space-y-1">
          {card.examples.map((ex, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-800">
              <span className="mt-0.5 flex-shrink-0 text-brand-500">•</span> {ex}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-white border border-brand-200 px-4 py-3">
        <p className="text-xs font-bold text-brand-700 mb-1">👀 What to look for on someone&apos;s face</p>
        <p className="text-sm text-gray-800">{card.faceClue}</p>
      </div>

      <div className="rounded-2xl bg-green-50 border border-green-200 px-4 py-3">
        <p className="text-xs font-bold text-green-700 mb-1">💡 What can help</p>
        <p className="text-sm text-gray-800">{card.copingTip}</p>
      </div>
    </div>
  );
}

// ─── Social scenario ──────────────────────────────────────────────────────────

function ScenarioCard({ scenario }: { scenario: SocialScenario }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const choice = chosen !== null ? scenario.choices[chosen] : null;

  const handleSelectChoice = (idx: number) => {
    setChosen(idx);
    const selectedChoice = scenario.choices[idx];
    if (selectedChoice.isKind) {
      playSfx("correct");
    } else {
      playSfx("gentle");
    }
    say(selectedChoice.response);
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm space-y-4">
      <div className="flex items-start justify-between gap-3 border-b pb-3 border-gray-100">
        <div className="flex items-start gap-3">
          <span className="text-4xl flex-shrink-0" aria-hidden="true">
            {scenario.emoji}
          </span>
          <div>
            <h3 className="font-extrabold text-gray-900 text-base">{scenario.title}</h3>
            <p className="text-xs text-gray-700 mt-0.5">{scenario.situation}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => say(`${scenario.situation} ${scenario.question}`)}
          className="flex items-center gap-1 rounded-xl bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-700 hover:bg-gray-200"
          title="Read situation aloud"
        >
          <Volume2 className="h-3.5 w-3.5" />
          <span>Read</span>
        </button>
      </div>

      <p className="font-bold text-gray-900 text-sm">{scenario.question}</p>

      <div className="grid gap-2">
        {scenario.choices.map((c, i) => {
          const isSelected = chosen === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => {
                if (chosen === null) handleSelectChoice(i);
              }}
              disabled={chosen !== null}
              className={cn(
                "w-full rounded-2xl border-2 px-4 py-3 text-left text-xs sm:text-sm font-semibold transition-all",
                chosen === null
                  ? "border-gray-200 bg-gray-50 text-gray-900 hover:border-brand-400 hover:bg-brand-50"
                  : isSelected
                  ? c.isKind
                    ? "border-green-400 bg-green-50 text-green-900 shadow-sm"
                    : "border-amber-400 bg-amber-50 text-amber-900 shadow-sm"
                  : c.isKind
                  ? "border-green-200 bg-green-50/50 text-green-800 opacity-70"
                  : "border-gray-100 bg-gray-50 text-gray-500 opacity-60"
              )}
              aria-pressed={isSelected}
            >
              {c.text}
            </button>
          );
        })}
      </div>

      {choice && (
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold animate-in fade-in flex items-start gap-2",
            choice.isKind
              ? "bg-green-50 text-green-900 border border-green-200"
              : "bg-amber-50 text-amber-900 border border-amber-200"
          )}
        >
          <span className="text-base">{choice.isKind ? "💚" : "💛"}</span>
          <div className="flex-1">
            <span className="font-bold">{choice.isKind ? "Kind Choice: " : "Gentle Reminder: "}</span>
            <span>{choice.response}</span>
          </div>
        </div>
      )}

      {choice && (
        <button
          type="button"
          onClick={() => {
            setChosen(null);
            stopSpeaking();
          }}
          className="text-xs font-bold text-brand-600 hover:underline"
        >
          Try another choice ↺
        </button>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function FeelingsExplorer({
  feelings,
  scenarios,
}: {
  feelings: FeelingsCard[];
  scenarios: SocialScenario[];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<"feelings" | "mirror" | "scenarios" | "breathing">("feelings");
  const selected = feelings.find((f) => f.id === selectedId) ?? null;

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="flex bg-gray-100 rounded-2xl p-1 max-w-2xl flex-wrap">
        {[
          { id: "feelings", label: "💛 Feelings Vocabulary" },
          { id: "mirror", label: "🪞 Empathy Mirror" },
          { id: "scenarios", label: "🤝 Social Scenarios" },
          { id: "breathing", label: "🫧 Mindful Breathing" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setTab(t.id as any);
              setSelectedId(null);
              stopSpeaking();
            }}
            className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl transition-all ${
              tab === t.id ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Feelings */}
      {tab === "feelings" && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {feelings.map((f) => (
              <FeelingsTile
                key={f.id}
                card={f}
                onSelect={(id) => {
                  setSelectedId(id === selectedId ? null : id);
                  playSfx("tap");
                }}
                selected={selectedId === f.id}
              />
            ))}
          </div>

          {selected && <FeelingsDetail card={selected} />}

          {!selected && (
            <p className="text-center text-xs text-gray-500 py-4">
              Tap any feeling icon above to learn what it means and how to cope with big emotions.
            </p>
          )}
        </div>
      )}

      {/* Tab 2: Empathy Mirror */}
      {tab === "mirror" && <EmpathyMirror />}

      {/* Tab 3: Social Scenarios */}
      {tab === "scenarios" && (
        <div className="space-y-5">
          <p className="text-xs text-gray-600 bg-gray-50 rounded-2xl px-4 py-3 border border-gray-200">
            Read each real-world classroom situation and choose the kindest action. There can be more than one caring answer!
          </p>
          {scenarios.map((s) => (
            <ScenarioCard key={s.id} scenario={s} />
          ))}
        </div>
      )}

      {/* Tab 4: Mindful Breathing */}
      {tab === "breathing" && <BreathingBubbles />}
    </div>
  );
}
