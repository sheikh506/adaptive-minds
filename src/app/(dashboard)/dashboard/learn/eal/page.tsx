"use client";

import { useState } from "react";
import { say, stopSpeaking } from "@/components/fun/voice";
import {
  Volume2,
  Play,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  BookOpen,
  Star,
  Globe,
  ArrowRight,
  Repeat,
  VolumeX,
} from "lucide-react";
import {
  MULTILINGUAL_VOCAB,
  SURVIVAL_PHRASES,
  LANGUAGE_OPTIONS,
  type SupportedLanguage,
  type MultilingualVocabItem,
} from "@/lib/multilingual-vocab";
import { playSfx } from "@/components/fun/sfx";

type HomeLang = "es" | "fr" | "zh" | "ar";

export default function EALPathway() {
  const [activeTab, setActiveTab] = useState<"flashcards" | "survival" | "game" | "sentence">("flashcards");
  const [homeLang, setHomeLang] = useState<HomeLang>("es");
  const [accent, setAccent] = useState<"UK" | "US">("US");

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Game states
  const [gameIdx, setGameIdx] = useState(0);
  const [gameSelected, setGameSelected] = useState<string | null>(null);
  const [gameFeedback, setGameFeedback] = useState("");
  const [gameSuccess, setGameSuccess] = useState(false);

  // Sentence Builder states
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [sentenceBuilt, setSentenceBuilt] = useState<string[]>([]);
  const [sentenceSuccess, setSentenceSuccess] = useState(false);

  const currentItem = MULTILINGUAL_VOCAB[cardIdx];
  const selectedLangInfo = LANGUAGE_OPTIONS.find((l) => l.id === homeLang)!;

  const speakEnglish = (text: string, slow = false) => {
    say(text, { rate: slow ? 0.72 : 0.88, lang: accent === "US" ? "en-US" : "en-GB" });
  };

  const speakPhonemes = (phonemes: string[], wholeWord: string) => {
    stopSpeaking();
    playSfx("tap");
    // Speak slow phoneme sequence
    say(`${phonemes.join(". ")}. ${wholeWord}!`, { rate: 0.75 });
  };

  const speakHomeLanguage = (item: MultilingualVocabItem) => {
    stopSpeaking();
    const trans = item.translations[homeLang];
    // Use speech with translation
    say(trans.word, {
      lang: homeLang === "es" ? "es-ES" : homeLang === "fr" ? "fr-FR" : homeLang === "zh" ? "zh-CN" : "ar-SA",
      rate: 0.85,
    });
  };

  const gameTarget = MULTILINGUAL_VOCAB[gameIdx];
  const gameOptions = (() => {
    const others = [1, 3, 5].map((step) => MULTILINGUAL_VOCAB[(gameIdx + step) % MULTILINGUAL_VOCAB.length]);
    const list = [...others];
    list.splice(gameIdx % 4, 0, gameTarget);
    return list;
  })();

  const checkGameAnswer = (item: MultilingualVocabItem) => {
    setGameSelected(item.id);
    if (item.id === gameTarget.id) {
      setGameSuccess(true);
      playSfx("correct");
      setGameFeedback(`¡Excelente! Correct! That is ${gameTarget.english}. 🎉`);
      speakEnglish(`Yes! That is ${gameTarget.english}`);
    } else {
      setGameSuccess(false);
      playSfx("gentle");
      setGameFeedback("Let's try again! ⭐️");
      speakEnglish(`Good try! Tap the play button to hear again.`);
    }
  };

  // Sentence Builder logic
  const sentenceTarget = currentItem.sampleSentence.en.split(" ");
  const sentenceBlocks = [...sentenceTarget].sort(() => 0.5 - Math.random());

  const selectWordBlock = (word: string) => {
    if (sentenceBuilt.includes(word)) {
      setSentenceBuilt(sentenceBuilt.filter((w) => w !== word));
    } else {
      const updated = [...sentenceBuilt, word];
      setSentenceBuilt(updated);
      speakEnglish(word);

      if (updated.join(" ") === sentenceTarget.join(" ")) {
        setSentenceSuccess(true);
        playSfx("correct");
        speakEnglish(`${sentenceTarget.join(" ")}! Fantastic! You built the whole sentence!`);
      }
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 p-6 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-sky-100">
                English as an Additional Language (EAL/ESL)
              </span>
            </div>
            <h1 className="text-3xl font-extrabold mt-1.5 flex items-center gap-2">
              Bilingual Immersion Studio 🌍
            </h1>
            <p className="text-sm text-sky-100 mt-1">
              Visual flashcards, slow-phoneme decoding, and classroom survival phrases across 5 global languages.
            </p>
          </div>

          {/* Language Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-200">Select Home Language:</span>
            <div className="flex flex-wrap gap-1.5 bg-black/20 p-1.5 rounded-2xl border border-white/10">
              {LANGUAGE_OPTIONS.map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setHomeLang(lang.id as HomeLang)}
                  className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-all ${
                    homeLang === lang.id ? "bg-white text-indigo-950 shadow-md" : "text-white/80 hover:bg-white/10"
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.nativeName}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-2xl p-1 max-w-xl">
        {[
          { id: "flashcards", label: "🗂️ Flashcards & Sounds" },
          { id: "survival", label: "🏫 Survival Phrases" },
          { id: "game", label: "🎮 Listen & Match" },
          { id: "sentence", label: "🧱 Sentence Builder" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === tab.id ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Interactive Flashcards & Slow-Phoneme Audio */}
      {activeTab === "flashcards" && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b pb-4 border-gray-100">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                  <span>Visual Dual-Language Flashcard</span>
                  <span className="rounded-full bg-brand-100 text-brand-800 text-[10px] font-bold px-2 py-0.5">
                    {currentItem.category}
                  </span>
                </h2>
                <p className="text-xs text-gray-500">
                  Card {cardIdx + 1} of {MULTILINGUAL_VOCAB.length} • Tap the card to flip between English and {selectedLangInfo.label}!
                </p>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIdx((prev) => (prev === 0 ? MULTILINGUAL_VOCAB.length - 1 : prev - 1));
                  }}
                  className="rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-bold hover:bg-gray-50"
                >
                  ◀ Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIdx((prev) => (prev + 1) % MULTILINGUAL_VOCAB.length);
                  }}
                  className="rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-bold hover:bg-gray-50"
                >
                  Next ▶
                </button>
              </div>
            </div>

            {/* Main Interactive Flip Card */}
            <div className="py-6 flex flex-col items-center justify-center">
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer relative w-full max-w-md min-h-64 rounded-3xl bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/80 border-4 border-brand-200 p-6 shadow-lg flex flex-col items-center justify-center text-center transition-transform hover:scale-102"
              >
                <span className="text-7xl block mb-2">{currentItem.emoji}</span>

                {!isFlipped ? (
                  /* Front: English side */
                  <div className="space-y-2">
                    <span className="text-3xl font-extrabold text-gray-950 capitalize">{currentItem.english}</span>
                    <p className="text-xs text-gray-500">English (Tap card to see {selectedLangInfo.label} 🔄)</p>

                    {/* Phoneme Blending Pills */}
                    <div className="mt-3 flex items-center justify-center gap-1.5 flex-wrap">
                      {currentItem.phonemes.map((ph, idx) => (
                        <span
                          key={idx}
                          className="rounded-xl bg-indigo-100 px-2.5 py-1 text-xs font-bold font-mono text-indigo-900 border border-indigo-200"
                        >
                          /{ph}/
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Back: Translated side */
                  <div className="space-y-2 animate-in fade-in">
                    <span className="text-3xl font-extrabold text-indigo-900 capitalize">
                      {currentItem.translations[homeLang].word}
                    </span>
                    <p className="text-xs text-indigo-600 font-bold">
                      {selectedLangInfo.flag} {selectedLangInfo.label} Translation
                    </p>
                    {currentItem.translations[homeLang].phonetics && (
                      <p className="text-xs text-gray-600 italic">
                        Pronunciation: &ldquo;{currentItem.translations[homeLang].phonetics}&rdquo;
                      </p>
                    )}
                    {currentItem.translations[homeLang].pinyin && (
                      <p className="text-xs text-gray-600 italic">
                        Pinyin: &ldquo;{currentItem.translations[homeLang].pinyin}&rdquo;
                      </p>
                    )}
                    {currentItem.translations[homeLang].transliteration && (
                      <p className="text-xs text-gray-600 italic">
                        Transliteration: &ldquo;{currentItem.translations[homeLang].transliteration}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Spoken Audio Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => speakEnglish(currentItem.english)}
                  className="flex items-center gap-1.5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold px-4 py-2.5 text-xs shadow-sm transition-transform active:scale-95"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>English Native Voice</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakPhonemes(currentItem.phonemes, currentItem.english)}
                  className="flex items-center gap-1.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold px-4 py-2.5 text-xs shadow-sm transition-transform active:scale-95"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Slow Sound Blending</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakHomeLanguage(currentItem)}
                  className="flex items-center gap-1.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold px-4 py-2.5 text-xs shadow-sm transition-transform active:scale-95"
                >
                  <span>{selectedLangInfo.flag}</span>
                  <span>Hear in {selectedLangInfo.nativeName}</span>
                </button>
              </div>

              {/* Sample sentence */}
              <div className="mt-6 w-full max-w-md rounded-2xl bg-gray-50 border border-gray-200 p-4 text-left space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Example in a Sentence:</p>
                <p className="text-xs font-bold text-gray-900">🇬🇧 &ldquo;{currentItem.sampleSentence.en}&rdquo;</p>
                <p className="text-xs font-semibold text-indigo-700">
                  {selectedLangInfo.flag} &ldquo;{currentItem.sampleSentence[homeLang]}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Survival Phrases */}
      {activeTab === "survival" && (
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
          <div className="border-b pb-3 border-gray-100">
            <h2 className="text-lg font-extrabold text-gray-900">Classroom Survival Phrasebook 🏫</h2>
            <p className="text-xs text-gray-500">
              Essential polite phrases to help young learners express needs, ask for help, and make friends.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-1">
            {SURVIVAL_PHRASES.map((phrase) => (
              <div
                key={phrase.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 hover:border-brand-300 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl flex-shrink-0">{phrase.emoji}</span>
                  <div>
                    <h4 className="font-extrabold text-gray-900 text-sm">🇬🇧 {phrase.en}</h4>
                    <p className="font-bold text-indigo-700 text-xs mt-0.5">
                      {selectedLangInfo.flag} {phrase[homeLang]}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-1 italic">{phrase.context}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => speakEnglish(phrase.en)}
                  className="flex items-center gap-1 rounded-xl bg-brand-100 px-3 py-1.5 text-xs font-bold text-brand-800 hover:bg-brand-200 transition-colors flex-shrink-0"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Listen</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Listen & Match Quiz Game */}
      {activeTab === "game" && (
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h2 className="font-extrabold text-gray-900 text-lg">Listen & Match Challenge 🎮</h2>
              <p className="text-xs text-gray-500">Listen to the spoken audio and choose the matching picture or word.</p>
            </div>
            <button
              onClick={() => {
                setGameIdx((prev) => (prev + 1) % MULTILINGUAL_VOCAB.length);
                setGameSelected(null);
                setGameFeedback("");
                setGameSuccess(false);
              }}
              className="rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-bold hover:bg-gray-50"
            >
              Next Word ➔
            </button>
          </div>

          <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200 text-center flex flex-col items-center justify-center space-y-4 max-w-md mx-auto">
            <span className="text-7xl block animate-bounce">{gameTarget.emoji}</span>

            <button
              onClick={() => speakEnglish(gameTarget.english)}
              className="rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-6 py-3 text-xs shadow flex items-center gap-2"
            >
              <Volume2 className="h-4 w-4" /> Listen to Spoken Word
            </button>

            <div className="grid grid-cols-2 gap-3.5 w-full pt-4 border-t border-gray-200">
              {gameOptions.map((item) => (
                <button
                  key={item.id}
                  onClick={() => checkGameAnswer(item)}
                  className={`p-3.5 rounded-2xl border-2 text-xs font-bold capitalize transition-all ${
                    gameSelected === item.id
                      ? gameSuccess && item.id === gameTarget.id
                        ? "bg-green-500 border-transparent text-white shadow"
                        : "bg-red-500 border-transparent text-white shadow"
                      : "bg-white border-gray-100 hover:border-indigo-400 text-gray-700"
                  }`}
                >
                  <span className="block text-sm">{item.english}</span>
                  <span className="block text-[10px] text-gray-400 font-normal">
                    {item.translations[homeLang].word}
                  </span>
                </button>
              ))}
            </div>

            {gameFeedback && (
              <p className={`text-xs font-bold mt-2 ${gameSuccess ? "text-green-700 animate-pulse" : "text-red-700"}`}>
                {gameFeedback}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Sentence Builder */}
      {activeTab === "sentence" && (
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h2 className="font-extrabold text-gray-900 text-lg">Bilingual Sentence Builder 🧱</h2>
              <p className="text-xs text-gray-500">Put the words in correct order to match the picture and translation.</p>
            </div>
            <button
              onClick={() => {
                setCardIdx((prev) => (prev + 1) % MULTILINGUAL_VOCAB.length);
                setSentenceBuilt([]);
                setSentenceSuccess(false);
              }}
              className="rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-bold hover:bg-gray-50"
            >
              Next Sentence ➔
            </button>
          </div>

          <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200 space-y-6 flex flex-col items-center justify-center">
            <span className="text-6xl block">{currentItem.emoji}</span>
            <p className="text-xs font-bold text-indigo-700">
              {selectedLangInfo.flag} Translation: &ldquo;{currentItem.sampleSentence[homeLang]}&rdquo;
            </p>

            {/* Built Slots */}
            <div className="flex gap-2 min-h-12 flex-wrap justify-center border-b pb-4 w-full">
              {sentenceTarget.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-11 px-4 rounded-xl border flex items-center justify-center text-xs font-bold shadow-sm ${
                    sentenceBuilt[idx]
                      ? "bg-white border-sky-400 text-indigo-950 scale-105"
                      : "bg-gray-100 border-dashed border-gray-300 text-transparent w-20"
                  }`}
                >
                  {sentenceBuilt[idx] || ""}
                </div>
              ))}
            </div>

            {/* Word Blocks */}
            <div className="flex flex-wrap gap-2 justify-center">
              {sentenceBlocks.map((word, wIdx) => {
                const isUsed = sentenceBuilt.includes(word);
                return (
                  <button
                    key={`${word}-${wIdx}`}
                    disabled={isUsed || sentenceSuccess}
                    onClick={() => selectWordBlock(word)}
                    className={`h-11 px-4 rounded-xl flex items-center justify-center text-xs font-bold shadow-sm border ${
                      isUsed
                        ? "bg-gray-100 border-gray-200 text-gray-300 cursor-not-allowed"
                        : "bg-white border-gray-300 hover:border-sky-500 hover:bg-sky-50/10 text-gray-800"
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {sentenceSuccess && (
              <div className="rounded-2xl bg-green-50 border border-green-200 p-4 text-center text-xs text-green-950 font-bold max-w-sm flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span>Superb! You completed: &ldquo;{currentItem.sampleSentence.en}&rdquo;</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
