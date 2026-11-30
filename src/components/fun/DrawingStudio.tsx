"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PALETTE } from "@/lib/crafts";
import { awardSticker } from "@/lib/stickers";

const SIZES = [
  { px: 4, label: "Fine" },
  { px: 10, label: "Medium" },
  { px: 20, label: "Thick" },
  { px: 36, label: "Giant" },
];

const STAMPS = [
  "⭐", "❤️", "🌸", "🐱", "🐶", "🦁", "🦋", "🌈",
  "🚀", "🐟", "🐬", "🌻", "🎈", "🎨", "🦄", "🦖",
];

const BACKGROUNDS = [
  { id: "white", name: "White", color: "#ffffff", border: "border-gray-200" },
  { id: "cream", name: "Soft Cream", color: "#fef9c3", border: "border-yellow-200" },
  { id: "sky", name: "Day Sky", color: "#e0f2fe", border: "border-sky-200" },
  { id: "meadow", name: "Meadow", color: "#dcfce7", border: "border-green-200" },
  { id: "sunset", name: "Sunset", color: "#ffedd5", border: "border-orange-200" },
  { id: "night", name: "Night Sky", color: "#0f172a", border: "border-slate-700" },
];

const W = 800;
const H = 520;

type Tool = "brush" | "eraser" | "stamp";

/** Free drawing on a canvas. Nothing is uploaded: pictures are saved to the child's device as PNG. */
export default function DrawingStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState(PALETTE[5]);
  const [size, setSize] = useState(SIZES[1].px);
  const [tool, setTool] = useState<Tool>("brush");
  const [stamp, setStamp] = useState(STAMPS[0]);
  const [bg, setBg] = useState(BACKGROUNDS[0]);
  const [saved, setSaved] = useState(false);
  const [history, setHistory] = useState<ImageData[]>([]);

  const ctx = useCallback(() => canvasRef.current?.getContext("2d") ?? null, []);

  const saveHistorySnapshot = useCallback(() => {
    const c = ctx();
    if (!c) return;
    const snapshot = c.getImageData(0, 0, W, H);
    setHistory((prev) => [...prev.slice(-15), snapshot]);
  }, [ctx]);

  const clear = useCallback(() => {
    const c = ctx();
    if (!c) return;
    saveHistorySnapshot();
    c.fillStyle = bg.color;
    c.fillRect(0, 0, W, H);
  }, [ctx, bg.color, saveHistorySnapshot]);

  const applyBackground = useCallback((newBg: typeof BACKGROUNDS[0]) => {
    const c = ctx();
    if (!c) return;
    saveHistorySnapshot();
    setBg(newBg);
    c.fillStyle = newBg.color;
    c.fillRect(0, 0, W, H);
  }, [ctx, saveHistorySnapshot]);

  const undo = useCallback(() => {
    if (history.length === 0) return;
    const c = ctx();
    if (!c) return;
    const prevSnapshot = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    c.putImageData(prevSnapshot, 0, 0);
  }, [ctx, history]);

  useEffect(() => {
    const c = ctx();
    if (!c) return;
    c.fillStyle = bg.color;
    c.fillRect(0, 0, W, H);
  }, [ctx, bg.color]);

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H };
  }

  function down(e: React.PointerEvent<HTMLCanvasElement>) {
    const c = ctx();
    if (!c) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    saveHistorySnapshot();
    if (tool === "stamp") {
      c.font = "56px serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(stamp, p.x, p.y);
      return;
    }
    drawing.current = true;
    last.current = p;
    c.fillStyle = tool === "eraser" ? bg.color : color;
    c.beginPath();
    c.arc(p.x, p.y, (tool === "eraser" ? size * 1.5 : size) / 2, 0, Math.PI * 2);
    c.fill();
  }

  function move(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current || !last.current) return;
    const c = ctx();
    if (!c) return;
    const p = point(e);
    c.strokeStyle = tool === "eraser" ? bg.color : color;
    c.lineWidth = tool === "eraser" ? size * 1.5 : size;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(last.current.x, last.current.y);
    c.lineTo(p.x, p.y);
    c.stroke();
    last.current = p;
  }

  function up() {
    drawing.current = false;
    last.current = null;
  }

  function save() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = "my-drawing.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
    awardSticker("art:first-drawing");
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="space-y-3">
      {/* Toolbar — scrollable row on mobile */}
      <div className="stat-card flex flex-wrap items-center gap-3 overflow-x-auto">
        {/* Colour swatches */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Colours">
          {PALETTE.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Colour ${c}`}
              onClick={() => {
                setColor(c);
                if (tool === "eraser") setTool("brush");
              }}
              className={`h-10 w-10 rounded-full border-2 transition-transform ${color === c && tool !== "eraser" ? "scale-125 border-gray-900" : "border-gray-300"}`}
              style={{ background: c }}
            />
          ))}
        </div>
        {/* Brush sizes */}
        <div className="flex gap-1.5" role="group" aria-label="Brush size">
          {SIZES.map((s) => (
            <button
              key={s.px}
              type="button"
              aria-label={`Brush size ${s.label}`}
              onClick={() => setSize(s.px)}
              title={s.label}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 ${size === s.px ? "border-brand-500 bg-brand-50" : "border-gray-200 bg-white"}`}
            >
              <span className="rounded-full bg-gray-800" style={{ width: Math.min(s.px + 2, 24), height: Math.min(s.px + 2, 24) }} />
            </button>
          ))}
        </div>
        {/* Tool buttons */}
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setTool("brush")} className={`btn-chunky px-3 py-2 text-sm ${tool === "brush" ? "bg-brand-500 text-white" : "bg-white text-gray-800"}`}>🖌️ Brush</button>
          <button type="button" onClick={() => setTool("eraser")} className={`btn-chunky px-3 py-2 text-sm ${tool === "eraser" ? "bg-brand-500 text-white" : "bg-white text-gray-800"}`}>🧽 Eraser</button>
          <button type="button" onClick={() => setTool("stamp")} className={`btn-chunky px-3 py-2 text-sm ${tool === "stamp" ? "bg-brand-500 text-white" : "bg-white text-gray-800"}`}>⭐ Stamps</button>
        </div>
      </div>

      {tool === "stamp" && (
        <div className="stat-card flex flex-wrap gap-2" role="group" aria-label="Stamps">
          {STAMPS.map((s) => (
            <button
              key={s}
              type="button"
              aria-label={`Stamp ${s}`}
              onClick={() => setStamp(s)}
              className={`h-12 w-12 rounded-xl border-2 text-2xl transition-transform hover:scale-110 ${stamp === s ? "border-brand-500 bg-brand-50 scale-110" : "border-gray-200 bg-white"}`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Canvas background themes */}
      <div className="flex items-center gap-2 overflow-x-auto text-xs font-bold text-gray-600">
        <span>Canvas Paper:</span>
        <div className="flex gap-1.5">
          {BACKGROUNDS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => applyBackground(b)}
              className={`flex items-center gap-1 rounded-lg border-2 px-2.5 py-1 text-xs font-semibold ${bg.id === b.id ? "border-brand-500 bg-brand-50 text-brand-900" : "border-gray-200 bg-white text-gray-700"}`}
            >
              <span className={`inline-block h-3.5 w-3.5 rounded-full border ${b.border}`} style={{ background: b.color }} />
              {b.name}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas — touch-none prevents scroll while drawing */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        aria-label="Drawing area — use your finger or stylus to draw"
        className="w-full touch-none rounded-3xl border-4 border-white bg-white shadow-lg"
        style={{ cursor: "crosshair", aspectRatio: `${W} / ${H}`, WebkitUserSelect: "none" }}
      />

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={undo} disabled={history.length === 0} className={`btn-chunky px-4 py-2.5 text-sm ${history.length === 0 ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400" : "bg-white text-gray-800"}`}>↩️ Undo</button>
        <button type="button" onClick={clear} className="btn-chunky bg-white px-4 py-2.5 text-sm text-gray-800">🗑️ Clear</button>
        <button type="button" onClick={save} className="btn-chunky bg-gradient-to-r from-brand-500 to-pink-500 px-5 py-2.5 text-sm text-white">💾 Save my picture</button>
        {saved && <span role="status" className="font-bold text-green-700">Saved to your device! 🎉</span>}
      </div>
    </div>
  );
}
