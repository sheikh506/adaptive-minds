"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX, Sparkles, Check, ChevronDown, X, Play, Mic } from "lucide-react";
import {
  VOICE_EVENT,
  getActivePersona,
  setActivePersona,
  setVoiceEnabled,
  speechSupported,
  voiceEnabled,
  say,
  stopSpeaking,
} from "./voice";
import { VOICE_PERSONAS, type VoicePersona } from "@/lib/voice-style";
import VoiceCommandModal from "./VoiceCommandModal";

interface VoiceToggleProps {
  showPersonaSelector?: boolean;
  showVoiceCommands?: boolean;
  compact?: boolean;
  className?: string;
}

/** Lets a child (or grown-up) switch the friendly helper voice and choose teacher personas. */
export default function VoiceToggle({
  showPersonaSelector = true,
  showVoiceCommands = true,
  compact = false,
  className = "",
}: VoiceToggleProps) {
  const [on, setOn] = useState(true);
  const [supported, setSupported] = useState(false);
  const [persona, setPersona] = useState<VoicePersona>(VOICE_PERSONAS[0]);
  const [modalOpen, setModalOpen] = useState(false);
  const [commandModalOpen, setCommandModalOpen] = useState(false);
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [accentFilter, setAccentFilter] = useState<string>("ALL");

  useEffect(() => {
    setSupported(speechSupported());
    setOn(voiceEnabled());
    setPersona(getActivePersona());

    const update = () => {
      setOn(voiceEnabled());
      setPersona(getActivePersona());
    };

    window.addEventListener(VOICE_EVENT, update);
    return () => window.removeEventListener(VOICE_EVENT, update);
  }, []);

  if (!supported) return null;

  const handlePreview = (p: VoicePersona, e: React.MouseEvent) => {
    e.stopPropagation();
    stopSpeaking();
    setPreviewingId(p.id);
    say(p.previewText, {
      personaId: p.id,
      onEnd: () => setPreviewingId(null),
    });
  };

  const handleSelectPersona = (p: VoicePersona) => {
    setActivePersona(p.id);
    setPersona(p);
    // Play quick greeting confirmation
    say(`Hi there! I'm ${p.name}. I'm excited to learn with you!`, {
      personaId: p.id,
    });
  };

  const flagForAccent = (accent: string) => {
    switch (accent) {
      case "UK":
        return "🇬🇧";
      case "US":
        return "🇺🇸";
      case "AU":
        return "🇦🇺";
      default:
        return "🌍";
    }
  };

  return (
    <>
      <div className={`inline-flex items-center gap-1 rounded-2xl bg-white/90 p-1 shadow-sm border border-brand-100 ${className}`}>
        {/* On/Off button */}
        <button
          type="button"
          aria-pressed={on}
          onClick={() => setVoiceEnabled(!on)}
          title={on ? "Mute teacher voice" : "Turn teacher voice on"}
          className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold transition-all ${
            on
              ? "bg-brand-500 text-white shadow-sm hover:bg-brand-600"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          {on ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          <span>{on ? "Voice On" : "Voice Off"}</span>
        </button>

        {/* Voice Commands Assistant Trigger */}
        {showVoiceCommands && on && (
          <button
            type="button"
            onClick={() => setCommandModalOpen(true)}
            className="flex items-center gap-1 rounded-xl px-2 py-1.5 text-xs font-bold text-brand-700 hover:bg-brand-50 transition-colors"
            title="Hands-free Voice Commands"
          >
            <Mic className="h-3.5 w-3.5 text-brand-600" />
            {!compact && <span>Commands</span>}
          </button>
        )}

        {/* Persona Selector Trigger */}
        {showPersonaSelector && on && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-1.5 rounded-xl px-2 py-1 text-xs font-bold text-gray-700 hover:bg-brand-50 transition-colors"
            title="Change teacher voice persona"
          >
            <span className="text-sm" aria-hidden="true">
              {persona.avatar}
            </span>
            {!compact && <span className="font-semibold text-gray-800">{persona.name}</span>}
            <ChevronDown className="h-3 w-3 text-gray-400" />
          </button>
        )}
      </div>

      {/* Voice Commands Assistant Modal */}
      {commandModalOpen && (
        <VoiceCommandModal
          isOpen={commandModalOpen}
          onClose={() => setCommandModalOpen(false)}
          onOpenPersonaSelector={() => setModalOpen(true)}
        />
      )}

      {/* Teacher Persona Selector Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-in fade-in"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border-4 border-brand-100 space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="persona-dialog-title"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-3 border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-2xl" aria-hidden="true">
                  👩‍🏫
                </span>
                <div>
                  <h3 id="persona-dialog-title" className="text-lg font-extrabold text-gray-900">
                    Choose Your Teacher Voice
                  </h3>
                  <p className="text-xs text-gray-500">Pick a friendly helper to read questions, stories, and cheer you on!</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Accent / dialect filter tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {[
                { id: "ALL", label: "All Voices 🌍" },
                { id: "UK", label: "British 🇬🇧" },
                { id: "US", label: "American 🇺🇸" },
                { id: "AU", label: "Australian 🇦🇺" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAccentFilter(tab.id)}
                  className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                    accentFilter === tab.id
                      ? "bg-brand-500 text-white shadow-xs"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* List of personas */}
            <div className="grid gap-2.5 sm:grid-cols-1">
              {VOICE_PERSONAS.filter((p) => accentFilter === "ALL" || p.accent === accentFilter).map((p) => {
                const isSelected = persona.id === p.id;
                const isPreviewing = previewingId === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => handleSelectPersona(p)}
                    className={`group relative flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 transition-all ${
                      isSelected
                        ? "border-brand-500 bg-brand-50/60 shadow-sm"
                        : "border-gray-200 bg-white hover:border-brand-200 hover:bg-gray-50/80"
                    }`}
                  >
                    {/* Avatar */}
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm border border-gray-100 text-2xl">
                      {p.avatar}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-gray-900 text-base">{p.name}</span>
                        <span className="text-xs" title={`${p.accent} English`}>
                          {flagForAccent(p.accent)} {p.accent}
                        </span>
                        <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                          {p.tag}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5 leading-snug">{p.description}</p>
                    </div>

                    {/* Actions: Preview & Selected indicator */}
                    <div className="flex flex-col items-end gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => handlePreview(p, e)}
                        title={`Listen to sample of ${p.name}`}
                        className={`flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold transition-colors ${
                          isPreviewing
                            ? "bg-amber-400 text-amber-950 animate-pulse"
                            : "bg-gray-100 text-gray-700 hover:bg-brand-200 hover:text-brand-900"
                        }`}
                      >
                        <Play className={`h-3 w-3 ${isPreviewing ? "fill-amber-950" : "fill-current"}`} />
                        <span>{isPreviewing ? "Playing" : "Hear"}</span>
                      </button>

                      {isSelected && (
                        <div className="flex items-center gap-1 text-xs font-bold text-brand-600">
                          <Check className="h-4 w-4" />
                          <span>Active</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t pt-3 border-gray-100">
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-brand-500" /> Studio-quality natural educator voice
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="btn-chunky bg-brand-500 px-4 py-1.5 text-xs text-white hover:bg-brand-600"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
