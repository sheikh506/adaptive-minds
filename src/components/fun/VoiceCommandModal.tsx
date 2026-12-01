"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Mic, MicOff, Sparkles, X, Volume2, ArrowRight } from "lucide-react";
import { parseVoiceCommand, FUN_LEARNING_FACTS, VOICE_COMMAND_EVENT, type VoiceCommand } from "@/lib/voice-commands";
import { say, stopSpeaking, getActivePersona } from "./voice";
import { type VoicePersona } from "@/lib/voice-style";

interface VoiceCommandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPersonaSelector?: () => void;
}

export default function VoiceCommandModal({
  isOpen,
  onClose,
  onOpenPersonaSelector,
}: VoiceCommandModalProps) {
  const router = useRouter();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [lastCommand, setLastCommand] = useState<VoiceCommand | null>(null);
  const [persona, setPersona] = useState<VoicePersona>(getActivePersona());
  const [hasMicSupport, setHasMicSupport] = useState(true);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setPersona(getActivePersona());
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        setHasMicSupport(false);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          /* ignore */
        }
      }
    };
  }, []);

  const handleExecuteCommand = (cmdText: string) => {
    const cmd = parseVoiceCommand(cmdText);
    setLastCommand(cmd);
    setTranscript(cmdText);

    // Speak response using active teacher persona
    say(cmd.spokenReply, {
      personaId: persona.id,
    });

    // Dispatch global command event for active interactive components
    window.dispatchEvent(
      new CustomEvent(VOICE_COMMAND_EVENT, {
        detail: cmd,
      })
    );

    // Handle specific commands
    if (cmd.type === "NAVIGATE" && cmd.route) {
      setTimeout(() => {
        router.push(cmd.route!);
        onClose();
      }, 900);
    } else if (cmd.type === "SWITCH_PERSONA") {
      setTimeout(() => {
        onClose();
        onOpenPersonaSelector?.();
      }, 700);
    }
  };

  const startListening = () => {
    stopSpeaking();
    setTranscript("");
    setLastCommand(null);

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setHasMicSupport(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = persona.accent === "US" ? "en-US" : persona.accent === "UK" ? "en-GB" : "en-AU";

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const spoken = event.results[0][0].transcript;
        setIsListening(false);
        handleExecuteCommand(spoken);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        /* ignore */
      }
    }
    setIsListening(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border-4 border-brand-100 space-y-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="voice-assistant-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3 border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">
              {persona.avatar}
            </span>
            <div>
              <h3 id="voice-assistant-title" className="text-lg font-extrabold text-gray-900">
                Voice Assistant with {persona.name}
              </h3>
              <p className="text-xs text-gray-500">Speak hands-free or tap a quick learning command!</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Central Microphone / Listening Orb */}
        <div className="flex flex-col items-center justify-center py-4 text-center">
          <div className="relative">
            {isListening && (
              <span className="absolute -inset-3 rounded-full bg-rose-400/30 animate-ping" />
            )}
            <button
              type="button"
              onClick={isListening ? stopListening : startListening}
              className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full text-white shadow-lg transition-transform active:scale-95 ${
                isListening
                  ? "bg-rose-500 hover:bg-rose-600 scale-105"
                  : "bg-brand-500 hover:bg-brand-600 hover:scale-105"
              }`}
              title={isListening ? "Stop listening" : "Tap to speak a command"}
            >
              {isListening ? (
                <Mic className="h-9 w-9 animate-pulse" />
              ) : (
                <Mic className="h-9 w-9" />
              )}
            </button>
          </div>

          <p className="mt-3 text-sm font-bold text-gray-700">
            {isListening
              ? "Listening... Speak your command now!"
              : 'Tap the microphone to speak, or tap any command below.'}
          </p>

          {!hasMicSupport && (
            <p className="mt-1 text-xs text-amber-600">
              Microphone voice recognition is not supported in this browser. You can still tap any command chip below!
            </p>
          )}

          {/* Transcript / Spoken Result Box */}
          {(transcript || lastCommand) && (
            <div className="mt-3 w-full rounded-2xl bg-brand-50/70 p-3 border border-brand-200 text-left animate-in fade-in">
              <div className="flex items-center gap-1.5 text-xs font-bold text-brand-700 mb-1">
                <Volume2 className="h-4 w-4" />
                <span>{persona.name} heard:</span>
              </div>
              <p className="text-sm font-semibold text-gray-900 italic">
                &ldquo;{transcript}&rdquo;
              </p>
              {lastCommand && (
                <div className="mt-2 text-xs font-medium text-gray-700 bg-white/90 p-2 rounded-xl border border-brand-100 flex items-start gap-1.5">
                  <span className="text-base">{persona.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-brand-800">{persona.name}: </span>
                    <span>{lastCommand.spokenReply}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Command Chips */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
            Try saying (or tap to test):
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {[
              { label: "📖 Read Story", phrase: "read story" },
              { label: "🧮 Math Lab", phrase: "go to math" },
              { label: "🔤 Phonics Studio", phrase: "go to phonics" },
              { label: "🔬 Discovery Lab", phrase: "go to science" },
              { label: "🎨 Drawing Studio", phrase: "go to draw" },
              { label: "🎵 Music Maker", phrase: "go to music" },
              { label: "💡 Give Me a Hint", phrase: "give me a hint" },
              { label: "🎉 Cheer Me Up", phrase: "cheer me up" },
              { label: "🌟 Fun Fact", phrase: "tell me a fact" },
              { label: "🔄 Next Question", phrase: "next question" },
              { label: "👩‍🏫 Switch Teacher", phrase: "switch teacher" },
              { label: "🏠 Dashboard", phrase: "go home" },
            ].map((chip) => (
              <button
                key={chip.phrase}
                type="button"
                onClick={() => handleExecuteCommand(chip.phrase)}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50/70 px-3 py-2 text-xs font-bold text-gray-700 hover:bg-brand-50 hover:border-brand-300 hover:text-brand-900 transition-colors text-left"
              >
                <span>{chip.label}</span>
                <ArrowRight className="h-3 w-3 text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t pt-3 border-gray-100">
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-brand-500" /> Powered by {persona.name}&apos;s natural voice
          </span>
          <button
            type="button"
            onClick={onClose}
            className="btn-chunky bg-brand-500 px-4 py-1.5 text-xs text-white hover:bg-brand-600"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
