"use client";

import { useState, useRef } from "react";
import { say, stopSpeaking } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";

import { ArrowLeft, Play, Save, CheckCircle2, Sparkles, BookOpen, Volume2, Smile, Mic, Square, UserCheck, RotateCcw } from "lucide-react";

interface Character {
  id: string;
  name: string;
  desc: string;
  emojis: Record<string, string>; // mapping emotion to emoji
}

const CHARACTERS: Character[] = [
  {
    id: "pip",
    name: "Pip the Panda",
    desc: "A soft, cuddly panda who loves green bamboo and asking big questions.",
    emojis: { happy: "🐼", excited: "🐼✨", curious: "🧐", surprised: "😮", sleepy: "😴" },
  },
  {
    id: "luna",
    name: "Luna the Unicorn",
    desc: "A smart unicorn with a sparkling silver horn who loves starry skies.",
    emojis: { happy: "🦄", excited: "🦄✨", curious: "🤔", surprised: "😲", sleepy: "🥱" },
  },
  {
    id: "leo",
    name: "Leo the Lion",
    desc: "A small, brave lion cub who is learning how to roar softly.",
    emojis: { happy: "🦁", excited: "🦁✨", curious: "🕵️‍♂️", surprised: "🙀", sleepy: "💤" },
  },
  {
    id: "felix",
    name: "Felix the Fox",
    desc: "A friendly red fox with a bushy tail who loves puzzle-hunting.",
    emojis: { happy: "🦊", excited: "🦊✨", curious: "🕵️", surprised: "👀", sleepy: "😴" },
  },
  {
    id: "dina",
    name: "Dina the Dragon",
    desc: "A tiny green dragon who breathes sparkles instead of fire and loves making friends.",
    emojis: { happy: "🐲", excited: "🐲✨", curious: "🧐", surprised: "😲", sleepy: "😴" },
  },
  {
    id: "oscar",
    name: "Oscar the Octopus",
    desc: "A clever octopus with eight busy arms who loves building and fixing things.",
    emojis: { happy: "🐙", excited: "🐙✨", curious: "🤔", surprised: "😮", sleepy: "🥱" },
  },
  {
    id: "bea",
    name: "Bea the Bunny",
    desc: "A gentle bunny with long soft ears who loves gardening and sharing carrots.",
    emojis: { happy: "🐰", excited: "🐰✨", curious: "🧐", surprised: "🙀", sleepy: "💤" },
  },
  {
    id: "toby",
    name: "Toby the Turtle",
    desc: "A slow and steady turtle who teaches that taking your time is a superpower.",
    emojis: { happy: "🐢", excited: "🐢✨", curious: "🔍", surprised: "👀", sleepy: "😴" },
  },
];

interface Setting {
  id: string;
  name: string;
  emoji: string;
  color: string; // background Tailwind color
}

const SETTINGS: Setting[] = [
  { id: "forest", name: "Magic Forest", emoji: "🌲", color: "bg-emerald-50 border-emerald-200 text-emerald-950" },
  { id: "space", name: "Space Rocket", emoji: "🚀", color: "bg-indigo-50 border-indigo-200 text-indigo-950" },
  { id: "bedroom", name: "Cozy Bedroom", emoji: "🛏️", color: "bg-amber-50 border-amber-200 text-amber-950" },
  { id: "ocean", name: "Deep Ocean", emoji: "🌊", color: "bg-sky-50 border-sky-200 text-sky-950" },
  { id: "farm", name: "Sunny Farm", emoji: "🚜", color: "bg-amber-50 border-amber-200 text-amber-950" },
  { id: "castle", name: "Storybook Castle", emoji: "🏰", color: "bg-indigo-50 border-indigo-200 text-indigo-950" },
  { id: "garden", name: "Secret Garden", emoji: "🌻", color: "bg-emerald-50 border-emerald-200 text-emerald-950" },
  { id: "island", name: "Treasure Island", emoji: "🏝️", color: "bg-sky-50 border-sky-200 text-sky-950" },
];

const SENTENCE_STARTERS = {
  beginning: [
    "Once upon a time, in the most beautiful place...",
    "Deep inside the magic kingdom, a small explorer...",
    "One bright, sunny morning, someone woke up feeling...",
    "High above the clouds, a friendly adventure...",
    "In a cosy little house at the edge of town, someone found a mysterious map...",
    "On the very first day of spring, a tiny seed began to wiggle...",
  ],
  middle: [
    "Suddenly, they saw a mysterious, sparkling treasure...",
    "While walking along the secret path, they found...",
    "They decided to work together with friends and solve...",
    "With a giant leap of courage, they decided to...",
    "Just then, a new friend appeared and said, 'Can I help?' Together they...",
    "But there was a problem! The path was blocked, so they thought of a clever way to...",
  ],
  ending: [
    "And from that day on, they learned that being kind...",
    "At last, they snuggled up cozy and warm, thinking about...",
    "With a happy laugh, they knew that anything is possible...",
    "They went to sleep feeling proud of their amazing adventure...",
    "Everyone cheered, and the best part was that they had made a brand-new friend...",
    "When the stars came out, they smiled and whispered, 'Tomorrow, we will try again...'",
  ]
};

export default function StoryCreator() {
  const [step, setStep] = useState<"char" | "setting" | "compose" | "finished">("char");
  const [character, setCharacter] = useState<Character>(CHARACTERS[0]);
  const [setting, setSetting] = useState<Setting>(SETTINGS[0]);

  // Composition pages
  const [begText, setBegText] = useState("");
  const [begEmotion, setBegEmotion] = useState("happy");
  const [midText, setMidText] = useState("");
  const [midEmotion, setMidEmotion] = useState("curious");
  const [endText, setEndText] = useState("");
  const [endEmotion, setEndEmotion] = useState("sleepy");

  const [savedBooks, setSavedBooks] = useState<any[]>([]);
  const [isNarrationPlaying, setIsNarrationPlaying] = useState(false);

  // Student Voice Recording States
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTarget, setRecordingTarget] = useState<"beg" | "mid" | "end" | null>(null);
  const [recordedAudios, setRecordedAudios] = useState<{ beg?: string; mid?: string; end?: string }>({});
  const [playingCustomAudio, setPlayingCustomAudio] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const customAudioRef = useRef<HTMLAudioElement | null>(null);

  const startRecording = async (target: "beg" | "mid" | "end") => {
    stopSpeaking();
    if (customAudioRef.current) {
      customAudioRef.current.pause();
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudios((prev) => ({ ...prev, [target]: audioUrl }));
        setIsRecording(false);
        setRecordingTarget(null);
        playSfx("win");
        say("Great recording! You can listen back to your voice anytime.");
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTarget(target);
      playSfx("tap");
    } catch {
      alert("Microphone permission is required to record your voice.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
    }
  };

  const playRecordedAudio = (target: "beg" | "mid" | "end") => {
    const url = recordedAudios[target];
    if (!url) return;
    stopSpeaking();
    if (customAudioRef.current) customAudioRef.current.pause();

    const audio = new Audio(url);
    customAudioRef.current = audio;
    setPlayingCustomAudio(target);
    playSfx("pop");

    audio.onended = () => setPlayingCustomAudio(null);
    audio.onerror = () => setPlayingCustomAudio(null);
    audio.play().catch(() => setPlayingCustomAudio(null));
  };

  const speakText = (text: string) => {
    setIsNarrationPlaying(true);
    say(text, {
      onEnd: () => setIsNarrationPlaying(false),
    });
  };

  const handleSaveBook = () => {
    const newBook = {
      id: Date.now().toString(),
      character: character.name,
      setting: setting.name,
      pages: {
        beginning: { text: begText, emotion: begEmotion, emoji: character.emojis[begEmotion] },
        middle: { text: midText, emotion: midEmotion, emoji: character.emojis[midEmotion] },
        ending: { text: endText, emotion: endEmotion, emoji: character.emojis[endEmotion] },
      },
    };
    setSavedBooks([...savedBooks, newBook]);
    setStep("finished");
    speakText(`Congratulations! You wrote your own storybook called Pip and Luna's Great Adventure!`);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-12">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 p-6 text-white shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-purple-100">Sequencing & Literacy Workshop</p>
            <h1 className="text-3xl font-extrabold mt-1">Story Book Creator 📚</h1>
            <p className="text-sm text-purple-50 mt-1">
              Select characters, pick safe settings, sequence your story, and read it aloud!
            </p>
          </div>
          <span className="text-5xl animate-float block self-start sm:self-center">📝</span>
        </div>
      </div>

      {/* Main interface */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b pb-4 text-xs font-bold text-gray-400">
          <span>CREATIVE STORYBOOK STUDIO</span>
          <div className="flex gap-2">
            <span className={step === "char" ? "text-purple-600 font-extrabold" : ""}>1. Character</span>
            <span>→</span>
            <span className={step === "setting" ? "text-purple-600 font-extrabold" : ""}>2. Setting</span>
            <span>→</span>
            <span className={step === "compose" ? "text-purple-600 font-extrabold" : ""}>3. Write Book</span>
          </div>
        </div>

        {/* Step 1: Character selection */}
        {step === "char" && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900">Step 1: Choose Your Story Buddy</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {CHARACTERS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCharacter(c)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all hover:scale-102 flex gap-4 items-start ${
                    character.id === c.id
                      ? "bg-purple-50/50 border-purple-500 shadow-sm"
                      : "bg-gray-50 border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <span className="text-5xl block">{c.emojis.happy}</span>
                  <div>
                    <h4 className="font-bold text-gray-950 text-sm">{c.name}</h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{c.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep("setting")}
              className="w-full rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-3 shadow-sm text-sm"
            >
              Pick a Safe Setting! →
            </button>
          </div>
        )}

        {/* Step 2: Setting selection */}
        {step === "setting" && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
              <button onClick={() => setStep("char")} className="text-xs text-purple-600 hover:underline">
                Back
              </button>
              <span>· Step 2: Choose Story Setting</span>
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {SETTINGS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSetting(s)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all hover:scale-102 flex gap-4 items-start ${
                    setting.id === s.id
                      ? "bg-purple-50/50 border-purple-500 shadow-sm"
                      : "bg-gray-50 border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <span className="text-5xl block">{s.emoji}</span>
                  <div>
                    <h4 className="font-bold text-gray-950 text-sm">{s.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">Set the theme and background for your pages.</p>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep("compose")}
              className="w-full rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-3 shadow-sm text-sm"
            >
              Compose Your Storybook! →
            </button>
          </div>
        )}

        {/* Step 3: Storybook Composition */}
        {step === "compose" && (
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 border-b pb-2">
              <button onClick={() => setStep("setting")} className="text-xs text-purple-600 hover:underline">
                Back
              </button>
              <span>· Step 3: Sequence and Write Your Story</span>
            </h3>

            {/* Page 1: Beginning */}
            <div className={`rounded-3xl border-2 p-5 ${setting.color} space-y-4`}>
              <div className="flex justify-between items-center">
                <span className="text-xs font-extrabold bg-white/60 px-2.5 py-1 rounded-md text-gray-900 uppercase">Page 1: The Beginning 🌅</span>
                {/* Character visual */}
                <span className="text-4xl animate-float">{character.emojis[begEmotion]}</span>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Pick a starter or write custom sentence</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {SENTENCE_STARTERS.beginning.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => setBegText(starter)}
                      className="text-[10px] bg-white border border-gray-200 rounded-lg px-2 py-1 text-gray-700 hover:bg-gray-50"
                    >
                      + use starter
                    </button>
                  ))}
                </div>
                <textarea
                  value={begText}
                  onChange={(e) => setBegText(e.target.value)}
                  placeholder="Once upon a time, my buddy..."
                  className="w-full text-xs p-3 rounded-2xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={2}
                />
              </div>

              {/* Emotion Selector & Voice Recording */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">{character.name}&apos;s Emotion</label>
                  <div className="flex gap-2">
                    {["happy", "excited", "curious", "surprised", "sleepy"].map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setBegEmotion(em)}
                        className={`text-xs px-2.5 py-1 rounded-xl border capitalize ${
                          begEmotion === em ? "bg-purple-600 text-white border-transparent font-bold" : "bg-white border-gray-200 text-gray-700"
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Voice recorder for page 1 */}
                <div className="flex items-center gap-2">
                  {isRecording && recordingTarget === "beg" ? (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="btn-chunky bg-red-600 text-white text-xs px-3 py-1.5 flex items-center gap-1 animate-pulse"
                    >
                      <Square className="h-3.5 w-3.5 fill-white" /> Stop
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startRecording("beg")}
                      className="btn-chunky bg-purple-100 hover:bg-purple-200 text-purple-900 text-xs px-3 py-1.5 flex items-center gap-1 font-bold"
                    >
                      <Mic className="h-3.5 w-3.5" />
                      <span>{recordedAudios.beg ? "Re-record" : "Record Page"}</span>
                    </button>
                  )}
                  {recordedAudios.beg && !isRecording && (
                    <button
                      type="button"
                      onClick={() => playRecordedAudio("beg")}
                      className={`btn-chunky text-xs px-3 py-1.5 flex items-center gap-1 font-bold ${
                        playingCustomAudio === "beg" ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-900"
                      }`}
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>{playingCustomAudio === "beg" ? "Playing..." : "My Voice"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Page 2: Middle */}
            <div className={`rounded-3xl border-2 p-5 ${setting.color} space-y-4`}>
              <div className="flex justify-between items-center">
                <span className="text-xs font-extrabold bg-white/60 px-2.5 py-1 rounded-md text-gray-900 uppercase">Page 2: The Action 🗺️</span>
                <span className="text-4xl animate-float">{character.emojis[midEmotion]}</span>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Pick a starter or write custom sentence</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {SENTENCE_STARTERS.middle.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => setMidText(starter)}
                      className="text-[10px] bg-white border border-gray-200 rounded-lg px-2 py-1 text-gray-700 hover:bg-gray-50"
                    >
                      + use starter
                    </button>
                  ))}
                </div>
                <textarea
                  value={midText}
                  onChange={(e) => setMidText(e.target.value)}
                  placeholder="Then, suddenly..."
                  className="w-full text-xs p-3 rounded-2xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={2}
                />
              </div>

              {/* Emotion Selector & Voice Recording */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">{character.name}&apos;s Emotion</label>
                  <div className="flex gap-2">
                    {["happy", "excited", "curious", "surprised", "sleepy"].map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setMidEmotion(em)}
                        className={`text-xs px-2.5 py-1 rounded-xl border capitalize ${
                          midEmotion === em ? "bg-purple-600 text-white border-transparent font-bold" : "bg-white border-gray-200 text-gray-700"
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Voice recorder for page 2 */}
                <div className="flex items-center gap-2">
                  {isRecording && recordingTarget === "mid" ? (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="btn-chunky bg-red-600 text-white text-xs px-3 py-1.5 flex items-center gap-1 animate-pulse"
                    >
                      <Square className="h-3.5 w-3.5 fill-white" /> Stop
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startRecording("mid")}
                      className="btn-chunky bg-purple-100 hover:bg-purple-200 text-purple-900 text-xs px-3 py-1.5 flex items-center gap-1 font-bold"
                    >
                      <Mic className="h-3.5 w-3.5" />
                      <span>{recordedAudios.mid ? "Re-record" : "Record Page"}</span>
                    </button>
                  )}
                  {recordedAudios.mid && !isRecording && (
                    <button
                      type="button"
                      onClick={() => playRecordedAudio("mid")}
                      className={`btn-chunky text-xs px-3 py-1.5 flex items-center gap-1 font-bold ${
                        playingCustomAudio === "mid" ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-900"
                      }`}
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>{playingCustomAudio === "mid" ? "Playing..." : "My Voice"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Page 3: Ending */}
            <div className={`rounded-3xl border-2 p-5 ${setting.color} space-y-4`}>
              <div className="flex justify-between items-center">
                <span className="text-xs font-extrabold bg-white/60 px-2.5 py-1 rounded-md text-gray-900 uppercase">Page 3: The Ending 🌙</span>
                <span className="text-4xl animate-float">{character.emojis[endEmotion]}</span>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Pick a starter or write custom sentence</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {SENTENCE_STARTERS.ending.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => setEndText(starter)}
                      className="text-[10px] bg-white border border-gray-200 rounded-lg px-2 py-1 text-gray-700 hover:bg-gray-50"
                    >
                      + use starter
                    </button>
                  ))}
                </div>
                <textarea
                  value={endText}
                  onChange={(e) => setEndText(e.target.value)}
                  placeholder="Finally, they..."
                  className="w-full text-xs p-3 rounded-2xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={2}
                />
              </div>

              {/* Emotion Selector & Voice Recording */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">{character.name}&apos;s Emotion</label>
                  <div className="flex gap-2">
                    {["happy", "excited", "curious", "surprised", "sleepy"].map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setEndEmotion(em)}
                        className={`text-xs px-2.5 py-1 rounded-xl border capitalize ${
                          endEmotion === em ? "bg-purple-600 text-white border-transparent font-bold" : "bg-white border-gray-200 text-gray-700"
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Voice recorder for page 3 */}
                <div className="flex items-center gap-2">
                  {isRecording && recordingTarget === "end" ? (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="btn-chunky bg-red-600 text-white text-xs px-3 py-1.5 flex items-center gap-1 animate-pulse"
                    >
                      <Square className="h-3.5 w-3.5 fill-white" /> Stop
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startRecording("end")}
                      className="btn-chunky bg-purple-100 hover:bg-purple-200 text-purple-900 text-xs px-3 py-1.5 flex items-center gap-1 font-bold"
                    >
                      <Mic className="h-3.5 w-3.5" />
                      <span>{recordedAudios.end ? "Re-record" : "Record Page"}</span>
                    </button>
                  )}
                  {recordedAudios.end && !isRecording && (
                    <button
                      type="button"
                      onClick={() => playRecordedAudio("end")}
                      className={`btn-chunky text-xs px-3 py-1.5 flex items-center gap-1 font-bold ${
                        playingCustomAudio === "end" ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-900"
                      }`}
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>{playingCustomAudio === "end" ? "Playing..." : "My Voice"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => speakText(`${begText}. ${midText}. ${endText}`)}
                disabled={isNarrationPlaying}
                className="btn-chunky rounded-2xl border-2 border-purple-200 bg-white font-extrabold px-5 py-3 text-sm hover:bg-purple-50 text-purple-900 flex items-center justify-center gap-2 shadow-xs"
              >
                <Volume2 className="h-4 w-4 text-purple-600" />
                <span>{isNarrationPlaying ? "Reading Story..." : "Teacher Narration"}</span>
              </button>
              <button
                type="button"
                onClick={handleSaveBook}
                className="flex-1 btn-chunky rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-3 shadow-md text-sm transition-all"
              >
                Publish & Save Storybook! 📔
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Finished view */}
        {step === "finished" && (
          <div className="text-center py-8 space-y-6 max-w-md mx-auto">
            <span className="text-7xl block animate-bounce">📔</span>
            <div>
              <h3 className="text-2xl font-extrabold text-gray-900">Your Story is Saved!</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Beautiful sequencing! You wrote, illustrated, and narrated a brand-new adventure in the <strong>{setting.name}</strong> with <strong>{character.name}</strong>!
              </p>
            </div>

            {/* Read back cards */}
            <div className="border border-purple-100 rounded-3xl p-5 bg-purple-50/20 text-left space-y-3">
              <p className="text-xs text-gray-800 italic leading-relaxed font-semibold">&ldquo;{begText}&rdquo;</p>
              <p className="text-xs text-gray-800 italic leading-relaxed font-semibold">&ldquo;{midText}&rdquo;</p>
              <p className="text-xs text-gray-800 italic leading-relaxed font-semibold">&ldquo;{endText}&rdquo;</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep("compose")}
                className="flex-1 rounded-2xl border border-gray-200 font-bold py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Edit Story
              </button>
              <button
                onClick={() => {
                  setStep("char");
                  setBegText("");
                  setMidText("");
                  setEndText("");
                }}
                className="flex-1 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-3 shadow-md text-sm transition-all"
              >
                Write New Story
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
