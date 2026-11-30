"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { awardSticker } from "@/lib/stickers";
import { playNote } from "./audio";
import { say } from "./voice";
import { playAnimalSound } from "./animal-audio";

type GameId = "memory" | "animals" | "bubbles" | "breathe" | "simon" | "catcher" | "colortap" | "riddles";

const GAMES: { id: GameId; emoji: string; title: string; blurb: string }[] = [
  { id: "memory", emoji: "🧩", title: "Memory Match", blurb: "Flip cards and find all the matching pairs." },
  { id: "animals", emoji: "🐾", title: "Animal Sounds", blurb: "Listen closely — who makes this animal sound?" },
  { id: "simon", emoji: "🎵", title: "Pattern Echo", blurb: "Watch and listen to the musical tune, then play it back!" },
  { id: "catcher", emoji: "🍎", title: "Fruit Catcher", blurb: "Catch healthy falling fruits in your basket." },
  { id: "colortap", emoji: "🎨", title: "Rainbow Tap", blurb: "Quickly tap the matching shapes and colors!" },
  { id: "riddles", emoji: "❓", title: "Riddle Quest", blurb: "Solve fun rhyming riddles with your thinking cap on." },
  { id: "bubbles", emoji: "🫧", title: "Bubble Pop", blurb: "Pop soothing floating bubbles. Relaxing and fun!" },
  { id: "breathe", emoji: "🧘", title: "Calm Cloud", blurb: "Breathe slowly with the gentle expanding cloud." },
];

function shuffled<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FunGames({ initial = "memory" }: { initial?: GameId }) {
  const [game, setGame] = useState<GameId>(initial);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Pick a game">
        {GAMES.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGame(g.id)}
            aria-pressed={game === g.id}
            className={`btn-chunky px-4 py-2 text-sm font-bold transition-all ${
              game === g.id ? "bg-brand-500 text-white scale-105" : "bg-white text-gray-800 hover:bg-gray-50"
            }`}
          >
            {g.emoji} {g.title}
          </button>
        ))}
      </div>

      <p className="text-sm font-semibold text-gray-700 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200 inline-block">
        {GAMES.find((g) => g.id === game)?.blurb}
      </p>

      {game === "memory" && <Memory />}
      {game === "animals" && <Animals />}
      {game === "simon" && <SoundSimon />}
      {game === "catcher" && <FruitCatcher />}
      {game === "colortap" && <ColorTap />}
      {game === "riddles" && <RiddleQuest />}
      {game === "bubbles" && <Bubbles />}
      {game === "breathe" && <Breathe />}
    </div>
  );
}

// ─── 1. Memory Match ────────────────────────────────────────────────────────
const FACE_POOL = [
  "🐶", "🐱", "🐸", "🦁", "🐼", "🐙", "🐰", "🐢", "🦋", "🐝",
  "🦊", "🐧", "🐬", "🦄", "🐘", "🦒", "🦓", "🦉", "🐨", "🦀",
  "🍓", "🍎", "🍉", "🍌", "🚀", "⭐", "🌈", "🍦", "🎨", "🎈",
];

function Memory() {
  const [pairsCount, setPairsCount] = useState<4 | 6 | 8>(6);
  const [deck, setDeck] = useState<string[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [tries, setTries] = useState(0);

  const reset = useCallback(() => {
    const faces = shuffled(FACE_POOL).slice(0, pairsCount);
    setDeck(shuffled([...faces, ...faces]));
    setOpen([]);
    setMatched([]);
    setTries(0);
  }, [pairsCount]);

  useEffect(() => reset(), [reset]);

  const won = deck.length > 0 && matched.length === deck.length;
  useEffect(() => {
    if (won) awardSticker("game:memory");
  }, [won]);

  function flip(i: number) {
    if (open.length >= 2 || open.includes(i) || matched.includes(i)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length === 2) {
      setTries((t) => t + 1);
      const [a, b] = next;
      if (deck[a] === deck[b]) {
        playNote(76, { dur: 0.4, gain: 0.8 });
        setMatched((m) => [...m, a, b]);
        setOpen([]);
      } else {
        setTimeout(() => setOpen([]), 900);
      }
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-xs font-bold text-gray-600">Difficulty:</span>
        {([4, 6, 8] as const).map((cnt) => (
          <button
            key={cnt}
            type="button"
            onClick={() => setPairsCount(cnt)}
            className={`btn-chunky px-3 py-1 text-xs font-bold ${
              pairsCount === cnt ? "bg-brand-500 text-white" : "bg-white text-gray-700"
            }`}
          >
            {cnt === 4 ? "Easy (4 pairs)" : cnt === 6 ? "Classic (6 pairs)" : "Pro (8 pairs)"}
          </button>
        ))}
      </div>

      <div className={`grid max-w-lg gap-3 ${pairsCount === 8 ? "grid-cols-4" : "grid-cols-4"}`}>
        {deck.map((face, i) => {
          const shown = open.includes(i) || matched.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => flip(i)}
              aria-label={shown ? face : "Hidden card"}
              className={`btn-chunky aspect-square text-4xl shadow-sm transition-transform active:scale-95 ${
                shown ? "bg-white border-2 border-brand-300" : "bg-gradient-to-br from-fuchsia-500 to-indigo-500 text-white"
              }`}
            >
              {shown ? face : "❓"}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <span className="font-semibold text-gray-700">Tries: {tries}</span>
        <button type="button" onClick={reset} className="btn-chunky bg-white px-4 py-2 text-gray-800">New game</button>
        {won && (
          <span role="status" className="font-bold text-green-700">
            You found all {pairsCount} pairs in {tries} {tries === 1 ? "try" : "tries"}! 🎉
          </span>
        )}
      </div>
    </div>
  );
}

// ─── 2. Animal Sounds ───────────────────────────────────────────────────────
const ANIMALS = [
  { emoji: "🐄", name: "Cow", sound: "Moo" },
  { emoji: "🐑", name: "Sheep", sound: "Baa" },
  { emoji: "🐶", name: "Dog", sound: "Woof" },
  { emoji: "🐱", name: "Cat", sound: "Meow" },
  { emoji: "🦆", name: "Duck", sound: "Quack" },
  { emoji: "🐸", name: "Frog", sound: "Ribbit" },
  { emoji: "🐴", name: "Horse", sound: "Neigh" },
  { emoji: "🐷", name: "Pig", sound: "Oink" },
  { emoji: "🐓", name: "Rooster", sound: "Cock-a-doodle-doo" },
  { emoji: "🦁", name: "Lion", sound: "Roar" },
  { emoji: "🐝", name: "Bee", sound: "Buzz" },
  { emoji: "🐍", name: "Snake", sound: "Hiss" },
  { emoji: "🦉", name: "Owl", sound: "Hoot" },
  { emoji: "🐭", name: "Mouse", sound: "Squeak" },
  { emoji: "🐺", name: "Wolf", sound: "Howl" },
  { emoji: "🐘", name: "Elephant", sound: "Pawoo" },
  { emoji: "🦃", name: "Turkey", sound: "Gobble" },
  { emoji: "🐦", name: "Bird", sound: "Chirp" },
  { emoji: "🐵", name: "Monkey", sound: "Ooh ooh aah aah" },
  { emoji: "🐬", name: "Dolphin", sound: "Click click" },
  { emoji: "🐧", name: "Penguin", sound: "Honk" },
  { emoji: "🐻", name: "Bear", sound: "Growl" },
  { emoji: "🦗", name: "Cricket", sound: "Chirp chirp" },
  { emoji: "🦅", name: "Eagle", sound: "Screech" },
];
const ROUNDS = 6;

function Animals() {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [order, setOrder] = useState<typeof ANIMALS>([]);
  const [options, setOptions] = useState<typeof ANIMALS>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const target = order[round];

  const playCurrentSound = useCallback((animalName: string) => {
    setIsPlaying(true);
    playAnimalSound(animalName);
    setTimeout(() => setIsPlaying(false), 1400);
  }, []);

  const setup = useCallback((r: number, ord: typeof ANIMALS) => {
    const t = ord[r];
    if (!t) return;
    setOptions(shuffled([t, ...shuffled(ANIMALS.filter((a) => a.name !== t.name)).slice(0, 2)]));
    setPicked(null);
    // Play acoustic animal sound when round starts
    setTimeout(() => {
      playCurrentSound(t.name);
    }, 300);
  }, [playCurrentSound]);

  const restart = useCallback(() => {
    const ord = shuffled(ANIMALS).slice(0, ROUNDS);
    setOrder(ord);
    setRound(0);
    setScore(0);
    setup(0, ord);
  }, [setup]);

  useEffect(() => restart(), [restart]);

  const finished = order.length > 0 && round >= ROUNDS;
  useEffect(() => {
    if (finished) awardSticker("game:animal-sounds");
  }, [finished]);

  function choose(name: string) {
    if (picked || !target) return;
    setPicked(name);
    if (name === target.name) {
      setScore((s) => s + 1);
      playAnimalSound(target.name);
      setTimeout(() => {
        say(`That's right! That is a ${target.name}!`);
      }, 700);
    } else {
      playAnimalSound(target.name);
      setTimeout(() => {
        say(`Good try! That sound was a ${target.name}.`);
      }, 700);
    }
    setTimeout(() => {
      setRound((r) => r + 1);
      setup(round + 1, order);
    }, 2400);
  }

  if (finished) {
    return (
      <div className="stat-card max-w-md text-center py-6">
        <p className="text-5xl" aria-hidden="true">🎉</p>
        <p className="mt-2 text-xl font-bold">You got {score} out of {ROUNDS} correct!</p>
        <button type="button" onClick={restart} className="btn-chunky mt-4 bg-brand-500 px-5 py-3 text-white">
          Play again
        </button>
      </div>
    );
  }

  if (!target) return null;

  return (
    <div className="stat-card max-w-md space-y-4 text-center">
      <div className="flex items-center justify-between text-xs font-bold text-gray-500 border-b pb-2">
        <span>Round {round + 1} of {ROUNDS}</span>
        <span className="text-brand-600 font-extrabold">Score: {score}</span>
      </div>

      {/* Prominent Acoustic Sound Player without spoiler text */}
      <div className="rounded-3xl bg-gradient-to-b from-sky-50 to-indigo-50/60 p-5 border-2 border-sky-100 space-y-3">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => playCurrentSound(target.name)}
            title="Listen to the animal sound"
            className={`group relative flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 px-6 py-4 text-white shadow-md transition-all hover:scale-105 active:scale-95 ${
              isPlaying ? "ring-4 ring-sky-300 scale-105 animate-pulse" : ""
            }`}
          >
            <span className="text-3xl" aria-hidden="true">
              {isPlaying ? "🔊" : "👂"}
            </span>
            <span className="text-lg font-black tracking-wide">
              {isPlaying ? "Playing Animal Sound..." : "Play Animal Sound"}
            </span>
          </button>
        </div>
        <p className="text-xs font-bold text-gray-600">
          🎧 Listen closely to the sound! Who makes it?
        </p>
      </div>

      <p className="font-extrabold text-gray-900 text-base">Which animal did you hear?</p>

      {/* 3 Animal Choice Cards with Emoji & Name */}
      <div className="grid grid-cols-3 gap-3">
        {options.map((o) => {
          const isTarget = o.name === target.name;
          const isChosen = o.name === picked;
          let state = "bg-white hover:border-brand-300 hover:shadow-md";
          if (picked) {
            if (isTarget) {
              state = "bg-emerald-50 border-emerald-400 ring-4 ring-emerald-300 scale-105 shadow-md";
            } else if (isChosen) {
              state = "bg-rose-50 border-rose-300 opacity-60";
            } else {
              state = "bg-white opacity-40";
            }
          }

          return (
            <button
              key={o.name}
              type="button"
              disabled={!!picked}
              onClick={() => choose(o.name)}
              className={`btn-chunky flex flex-col items-center justify-center py-4 border-2 transition-all ${state}`}
            >
              <span className="block text-5xl transition-transform group-hover:scale-110" aria-hidden="true">
                {o.emoji}
              </span>
              <span className="mt-2 block text-sm font-black text-gray-800">{o.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── 3. Pattern Echo (Sound Simon) ──────────────────────────────────────────
const SIMON_PADS = [
  { id: 0, color: "bg-red-500 hover:bg-red-400 border-red-600", active: "bg-red-300 ring-4 ring-white", note: 60, name: "Red", emoji: "🔴" },
  { id: 1, color: "bg-amber-400 hover:bg-amber-300 border-amber-500", active: "bg-amber-200 ring-4 ring-white", note: 64, name: "Yellow", emoji: "🟡" },
  { id: 2, color: "bg-emerald-500 hover:bg-emerald-400 border-emerald-600", active: "bg-emerald-200 ring-4 ring-white", note: 67, name: "Green", emoji: "🟢" },
  { id: 3, color: "bg-sky-500 hover:bg-sky-400 border-sky-600", active: "bg-sky-200 ring-4 ring-white", note: 72, name: "Blue", emoji: "🔵" },
];

function SoundSimon() {
  const [seq, setSeq] = useState<number[]>([]);
  const [playerIdx, setPlayerIdx] = useState(0);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(0);

  function flash(padId: number, dur = 350) {
    const pad = SIMON_PADS[padId];
    playNote(pad.note, { dur: 0.4, gain: 0.9 });
    setActivePad(padId);
    setTimeout(() => setActivePad(null), dur);
  }

  const playSequence = useCallback(async (currentSeq: number[]) => {
    setIsPlayingSeq(true);
    setPlayerIdx(0);
    await new Promise((r) => setTimeout(r, 600));

    for (let i = 0; i < currentSeq.length; i++) {
      const padId = currentSeq[i];
      flash(padId, 400);
      await new Promise((r) => setTimeout(r, 650));
    }
    setIsPlayingSeq(false);
  }, []);

  function start() {
    setGameOver(false);
    const firstPad = Math.floor(Math.random() * 4);
    const initialSeq = [firstPad];
    setSeq(initialSeq);
    playSequence(initialSeq);
  }

  function handlePadClick(padId: number) {
    if (isPlayingSeq || gameOver || seq.length === 0) return;

    flash(padId, 250);

    if (padId === seq[playerIdx]) {
      const nextIdx = playerIdx + 1;
      if (nextIdx === seq.length) {
        // Round complete!
        const currentScore = seq.length;
        if (currentScore > highScore) setHighScore(currentScore);
        if (currentScore >= 5) awardSticker("game:simon");

        const nextSeq = [...seq, Math.floor(Math.random() * 4)];
        setSeq(nextSeq);
        setTimeout(() => playSequence(nextSeq), 800);
      } else {
        setPlayerIdx(nextIdx);
      }
    } else {
      // Wrong pad
      playNote(48, { dur: 0.6, gain: 0.8, wave: "sawtooth" });
      setGameOver(true);
    }
  }

  return (
    <div className="stat-card max-w-md space-y-4 text-center">
      <div className="flex items-center justify-between text-xs font-bold text-gray-600">
        <span>Level: {seq.length}</span>
        <span>Best Tune: {highScore} notes</span>
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-[280px] mx-auto py-2">
        {SIMON_PADS.map((pad) => (
          <button
            key={pad.id}
            type="button"
            disabled={isPlayingSeq || gameOver}
            onClick={() => handlePadClick(pad.id)}
            aria-label={`${pad.name} sound button`}
            className={`h-28 rounded-2xl border-4 text-3xl flex items-center justify-center transition-all active:scale-95 shadow-md ${
              activePad === pad.id ? pad.active : pad.color
            } ${isPlayingSeq ? "cursor-wait" : ""}`}
          >
            {pad.emoji}
          </button>
        ))}
      </div>

      <p className="text-sm font-semibold text-gray-700">
        {seq.length === 0
          ? "Tap Start Game to begin the music pattern!"
          : isPlayingSeq
          ? "🎶 Listen and watch the tune..."
          : gameOver
          ? "Good try! Tap start to try again."
          : `Your turn! Tap note ${playerIdx + 1} of ${seq.length}`}
      </p>

      {(seq.length === 0 || gameOver) && (
        <button type="button" onClick={start} className="btn-chunky bg-brand-500 px-6 py-2.5 text-white font-bold">
          {gameOver ? "↺ Try Again" : "▶ Start Pattern Echo"}
        </button>
      )}
    </div>
  );
}

// ─── 4. Fruit Catcher ───────────────────────────────────────────────────────
const CATCH_ITEMS = ["🍎", "🍓", "🍊", "🍌", "🍇", "⭐", "🍉", "🍒", "🥝"];

function FruitCatcher() {
  const [basketX, setBasketX] = useState(50);
  const [items, setItems] = useState<{ id: number; x: number; y: number; emoji: string }[]>([]);
  const [score, setScore] = useState(0);
  const [active, setActive] = useState(false);
  const nextId = useRef(0);
  const loopRef = useRef<number>();

  const startGame = () => {
    setScore(0);
    setItems([]);
    setActive(true);
  };

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setItems((prev) => [
        ...prev,
        {
          id: nextId.current++,
          x: 10 + Math.random() * 80,
          y: 0,
          emoji: CATCH_ITEMS[Math.floor(Math.random() * CATCH_ITEMS.length)],
        },
      ]);
    }, 1100);
    return () => clearInterval(interval);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const tick = () => {
      setItems((prev) => {
        const nextList: typeof prev = [];
        for (const item of prev) {
          const nextY = item.y + 1.2;
          if (nextY >= 82 && nextY <= 94 && Math.abs(item.x - basketX) < 14) {
            // Caught!
            playNote(item.emoji === "⭐" ? 79 : 72, { dur: 0.2, gain: 0.7 });
            setScore((s) => {
              const ns = s + (item.emoji === "⭐" ? 3 : 1);
              if (ns >= 15) awardSticker("game:catcher");
              return ns;
            });
          } else if (nextY < 100) {
            nextList.push({ ...item, y: nextY });
          }
        }
        return nextList;
      });
      loopRef.current = requestAnimationFrame(tick);
    };
    loopRef.current = requestAnimationFrame(tick);
    return () => {
      if (loopRef.current) cancelAnimationFrame(loopRef.current);
    };
  }, [active, basketX]);

  return (
    <div className="space-y-3 max-w-lg">
      <div className="flex items-center justify-between">
        <span className="font-bold text-gray-800">Score: {score} 🍎</span>
        {!active ? (
          <button type="button" onClick={startGame} className="btn-chunky bg-emerald-500 text-white px-4 py-1.5 text-xs font-bold">
            ▶ Play Catcher
          </button>
        ) : (
          <button type="button" onClick={() => setActive(false)} className="btn-chunky bg-red-500 text-white px-4 py-1.5 text-xs font-bold">
            ⏹ Stop
          </button>
        )}
      </div>

      <div
        className="relative h-[320px] rounded-3xl bg-gradient-to-b from-sky-100 to-amber-50 border-2 border-amber-200 overflow-hidden shadow-inner select-none cursor-pointer"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const pct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
          setBasketX(pct);
        }}
      >
        {items.map((item) => (
          <span
            key={item.id}
            className="absolute text-3xl pointer-events-none transition-transform"
            style={{ left: `${item.x}%`, top: `${item.y}%`, transform: "translate(-50%, -50%)" }}
          >
            {item.emoji}
          </span>
        ))}

        {/* Basket */}
        <div
          className="absolute bottom-2 text-4xl pointer-events-none transition-all duration-75"
          style={{ left: `${basketX}%`, transform: "translateX(-50%)" }}
        >
          🧺
        </div>
      </div>
      <p className="text-xs text-center text-gray-500">Move your finger or mouse across the box to move the basket!</p>
    </div>
  );
}

// ─── 5. Rainbow Tap (Color Speed) ──────────────────────────────────────────
const TAP_SHAPES = [
  { id: "red-circle", label: "Red Circle", emoji: "🔴", color: "Red" },
  { id: "blue-circle", label: "Blue Circle", emoji: "🔵", color: "Blue" },
  { id: "yellow-star", label: "Yellow Star", emoji: "⭐", color: "Yellow" },
  { id: "green-square", label: "Green Square", emoji: "🟩", color: "Green" },
  { id: "purple-heart", label: "Purple Heart", emoji: "💜", color: "Purple" },
  { id: "orange-diamond", label: "Orange Diamond", emoji: "🔶", color: "Orange" },
];

function ColorTap() {
  const [target, setTarget] = useState(TAP_SHAPES[0]);
  const [grid, setGrid] = useState<typeof TAP_SHAPES>([]);
  const [score, setScore] = useState(0);

  const refresh = useCallback(() => {
    const t = TAP_SHAPES[Math.floor(Math.random() * TAP_SHAPES.length)];
    setTarget(t);
    // Grid of 9 items with at least 2 targets
    const list = Array.from({ length: 9 }, () =>
      Math.random() < 0.4 ? t : TAP_SHAPES[Math.floor(Math.random() * TAP_SHAPES.length)]
    );
    setGrid(list);
  }, []);

  useEffect(() => refresh(), [refresh]);

  function handleTap(idx: number) {
    if (grid[idx].id === target.id) {
      playNote(74, { dur: 0.2, gain: 0.8 });
      setScore((s) => {
        const ns = s + 1;
        if (ns >= 12) awardSticker("game:colortap");
        return ns;
      });
      // Replace tapped item
      setGrid((prev) => {
        const next = [...prev];
        next[idx] = TAP_SHAPES[Math.floor(Math.random() * TAP_SHAPES.length)];
        return next;
      });
    } else {
      playNote(50, { dur: 0.3, wave: "sawtooth" });
    }
  }

  return (
    <div className="stat-card max-w-md space-y-4 text-center">
      <div className="flex items-center justify-between text-xs font-bold text-gray-600">
        <span>Target: <strong>{target.label}</strong></span>
        <span>Score: {score}</span>
      </div>

      <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
        <p className="text-sm font-bold text-gray-800">Tap every:</p>
        <p className="text-4xl mt-1">{target.emoji} <span className="text-lg font-extrabold text-amber-900">{target.label}</span></p>
      </div>

      <div className="grid grid-cols-3 gap-3 max-w-[260px] mx-auto">
        {grid.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleTap(i)}
            className="btn-chunky h-20 text-4xl bg-white border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50 active:scale-90"
          >
            {item.emoji}
          </button>
        ))}
      </div>

      <button type="button" onClick={refresh} className="btn-chunky bg-gray-100 text-gray-700 px-4 py-2 text-xs font-bold">
        🎲 New Target
      </button>
    </div>
  );
}

// ─── 6. Riddle Quest ────────────────────────────────────────────────────────
const RIDDLES = [
  { riddle: "I have four legs and love to bark, I fetch your ball in the sunny park. What am I?", answer: "Dog", emoji: "🐶", wrong: ["Cat", "Duck", "Frog"] },
  { riddle: "I am yellow and curved, delicious and sweet. Monkeys love to peel me and eat. What am I?", answer: "Banana", emoji: "🍌", wrong: ["Apple", "Carrot", "Lemon"] },
  { riddle: "I shine high above in the daytime bright, giving Earth warmth and golden light. What am I?", answer: "The Sun", emoji: "☀️", wrong: ["The Moon", "A Star", "A Cloud"] },
  { riddle: "I have no wings, but I soar up high. I'm filled with air and float through the sky. What am I?", answer: "Balloon", emoji: "🎈", wrong: ["Airplane", "Bird", "Kite"] },
  { riddle: "I swim in the ocean with fins and a tail, I come in all sizes from tiny to whale. What am I?", answer: "Fish", emoji: "🐟", wrong: ["Turtle", "Octopus", "Duck"] },
  { riddle: "I have two wheels and pedals to spin, wear your helmet and let the ride begin! What am I?", answer: "Bicycle", emoji: "🚲", wrong: ["Car", "Bus", "Train"] },
  { riddle: "I have a fluffy tail and long soft ears, I love fresh carrots and hopping near. What am I?", answer: "Rabbit", emoji: "🐰", wrong: ["Dog", "Bear", "Panda"] },
  { riddle: "I wear a hard shell wherever I roam, walking so slowly with my little home. What am I?", answer: "Turtle", emoji: "🐢", wrong: ["Snail", "Frog", "Crab"] },
];

function RiddleQuest() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const current = RIDDLES[idx % RIDDLES.length];
  const options = shuffled([current.answer, ...current.wrong]);

  function handleChoose(ans: string) {
    if (selected) return;
    setSelected(ans);
    if (ans === current.answer) {
      playNote(76, { dur: 0.3 });
      setScore((s) => {
        const ns = s + 1;
        if (ns >= 5) awardSticker("game:riddles");
        return ns;
      });
      say(`Correct! That is a ${current.answer}.`);
    } else {
      playNote(52, { dur: 0.3, wave: "sawtooth" });
      say(`Good try! The answer is ${current.answer}.`);
    }
  }

  function nextRiddle() {
    setSelected(null);
    setIdx((i) => i + 1);
  }

  return (
    <div className="stat-card max-w-md space-y-4 text-center">
      <div className="flex items-center justify-between text-xs font-bold text-gray-600">
        <span>Riddle #{idx + 1}</span>
        <span>Stars: {score} ⭐</span>
      </div>

      <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200">
        <p className="text-base font-extrabold text-indigo-950 leading-relaxed">
          &ldquo;{current.riddle}&rdquo;
        </p>
        <button
          type="button"
          onClick={() => say(current.riddle)}
          className="mt-2 text-xs font-bold text-indigo-700 hover:underline inline-flex items-center gap-1"
        >
          🔊 Read Riddle
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => {
          const isCorrect = opt === current.answer;
          const isPicked = opt === selected;
          return (
            <button
              key={opt}
              type="button"
              disabled={selected !== null}
              onClick={() => handleChoose(opt)}
              className={`btn-chunky py-3 text-sm font-bold border-2 ${
                selected
                  ? isCorrect
                    ? "bg-green-100 border-green-500 text-green-900"
                    : isPicked
                    ? "bg-red-100 border-red-400 text-red-900"
                    : "bg-white border-gray-200 opacity-60"
                  : "bg-white border-gray-200 hover:border-brand-300"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected && (
        <button type="button" onClick={nextRiddle} className="btn-chunky bg-brand-500 text-white px-5 py-2 text-sm font-bold">
          Next Riddle ➔
        </button>
      )}
    </div>
  );
}

// ─── 7. Bubble Pop ──────────────────────────────────────────────────────────
interface Bubble {
  id: number;
  x: number;
  size: number;
  color: string;
  dur: number;
}
const BUBBLE_COLORS = ["#ff6b6b", "#ff9f1c", "#ffd23f", "#9be564", "#2ec4b6", "#3ec6ff", "#8b45f7", "#ff7ac6"];
const GOAL = 20;

function Bubbles() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [popped, setPopped] = useState(0);
  const nextId = useRef(0);

  useEffect(() => {
    const t = setInterval(() => {
      setBubbles((b) => {
        if (b.length >= 8) return b;
        const id = nextId.current++;
        return [
          ...b,
          {
            id,
            x: 5 + Math.random() * 80,
            size: 52 + Math.random() * 36,
            color: BUBBLE_COLORS[id % BUBBLE_COLORS.length],
            dur: 6 + Math.random() * 4,
          },
        ];
      });
    }, 900);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (popped >= GOAL) awardSticker("game:bubbles");
  }, [popped]);

  function pop(b: Bubble) {
    playNote(72 + (b.id % 5) * 2, { dur: 0.25, gain: 0.7 });
    setBubbles((list) => list.filter((x) => x.id !== b.id));
    setPopped((p) => p + 1);
  }

  return (
    <div className="space-y-3">
      <p className="font-semibold text-gray-700">
        Popped: {popped} {popped >= GOAL && <span className="text-green-700">· Amazing! 🎉 Keep popping if you like.</span>}
      </p>
      <div className="relative h-[380px] overflow-hidden rounded-3xl bg-gradient-to-b from-sky-200 to-cyan-100 shadow-inner">
        {bubbles.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-label="Pop the bubble"
            onClick={() => pop(b)}
            onAnimationEnd={() => setBubbles((list) => list.filter((x) => x.id !== b.id))}
            className="absolute bottom-[-100px] rounded-full border-2 border-white/70 shadow-sm"
            style={{
              left: `${b.x}%`,
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle at 30% 30%, #fff 0 12%, ${b.color} 60%)`,
              animation: `bubble-rise ${b.dur}s linear forwards`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── 8. Calm Cloud ──────────────────────────────────────────────────────────
const PHASES = [
  { label: "Breathe in slowly… 🌸", scale: 1.4 },
  { label: "Hold gently… ✨", scale: 1.4 },
  { label: "Breathe out calmly… 🍃", scale: 0.8 },
];

function Breathe() {
  const [step, setStep] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      const next = (step + 1) % PHASES.length;
      setStep(next);
      if (next === 0) setCycles((c) => c + 1);
    }, 4000);
    return () => clearTimeout(t);
  }, [running, step]);

  useEffect(() => {
    if (cycles >= 3) {
      awardSticker("game:breathe");
      setRunning(false);
    }
  }, [cycles]);

  const phase = PHASES[step];

  return (
    <div className="stat-card flex max-w-md flex-col items-center gap-5 py-8 text-center">
      <div
        className="flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 via-indigo-200 to-pink-200 text-6xl shadow-lg border-4 border-white"
        style={{ transform: `scale(${running ? phase.scale : 1})`, transition: "transform 4s ease-in-out" }}
      >
        ☁️
      </div>

      <p className="text-xl font-bold text-gray-800">{running ? phase.label : "Take a calming breath break"}</p>
      <p className="text-xs text-gray-500 max-w-xs">Follow the cloud as it grows and gently shrinks. 3 calm breath cycles.</p>

      <button
        type="button"
        onClick={() => {
          setRunning((r) => !r);
          setStep(0);
          setCycles(0);
        }}
        className={`btn-chunky px-6 py-3 font-bold text-white shadow-md ${running ? "bg-red-500" : "bg-brand-500"}`}
      >
        {running ? "⏹ Stop" : "▶ Start Breathing"}
      </button>

      {cycles > 0 && <span className="text-xs font-bold text-indigo-700">Completed cycles: {cycles}/3</span>}
    </div>
  );
}
