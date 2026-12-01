"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Play,
  RotateCcw,
  Sparkles,
  Award,
  ChevronRight,
  ChevronLeft,
  Trash2,
  HelpCircle,
  Plus,
  CornerDownRight,
  Volume2,
  Wrench,
  CheckCircle,
} from "lucide-react";
import {
  CODING_LEVELS,
  simulateExecution,
  DIRECTION_ROTATION,
  type CodingLevel,
  type CodeBlock,
  type ActionType,
  type ExecutionStep,
} from "@/lib/coding-levels";
import { say, stopSpeaking } from "@/components/fun/voice";
import { playSfx } from "@/components/fun/sfx";

const AVAILABLE_ACTIONS: { type: ActionType; label: string; emoji: string; color: string; desc: string }[] = [
  { type: "FORWARD", label: "Forward", emoji: "⬆️", color: "bg-blue-500 hover:bg-blue-600 text-white", desc: "Move 1 tile ahead" },
  { type: "TURN_LEFT", label: "Turn Left", emoji: "↩️", color: "bg-amber-500 hover:bg-amber-600 text-white", desc: "Rotate left 90°" },
  { type: "TURN_RIGHT", label: "Turn Right", emoji: "↪️", color: "bg-amber-500 hover:bg-amber-600 text-white", desc: "Rotate right 90°" },
  { type: "JUMP", label: "Jump 2x", emoji: "🦘", color: "bg-emerald-500 hover:bg-emerald-600 text-white", desc: "Leap 2 tiles over water/hazards" },
  { type: "LOOP_2X", label: "Repeat 2x", emoji: "🔁", color: "bg-purple-600 hover:bg-purple-700 text-white", desc: "Repeat inner block 2 times" },
  { type: "LOOP_3X", label: "Repeat 3x", emoji: "🔁", color: "bg-purple-600 hover:bg-purple-700 text-white", desc: "Repeat inner block 3 times" },
  { type: "LOOP_4X", label: "Repeat 4x", emoji: "🔁", color: "bg-purple-600 hover:bg-purple-700 text-white", desc: "Repeat inner block 4 times" },
];

export default function CodingGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [blocks, setBlocks] = useState<CodeBlock[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [robotPos, setRobotPos] = useState<[number, number]>([0, 0]);
  const [robotFacing, setRobotFacing] = useState<"UP" | "DOWN" | "LEFT" | "RIGHT">("UP");
  const [collectedStars, setCollectedStars] = useState<[number, number][]>([]);
  const [executionMessage, setExecutionMessage] = useState<string>("");
  const [levelSolved, setLevelSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Sandbox Mode states
  const [isSandbox, setIsSandbox] = useState(false);
  const [customGoal, setCustomGoal] = useState<[number, number]>([0, 4]);
  const [customStars, setCustomStars] = useState<[number, number][]>([[2, 2], [3, 1]]);

  const level = CODING_LEVELS[levelIdx];

  const resetRobot = useCallback(() => {
    stopSpeaking();
    setIsRunning(false);
    setActiveBlockId(null);
    setCurrentStepIndex(0);
    setRobotPos([...level.robotStart]);
    setRobotFacing(level.initialFacing);
    setCollectedStars([]);
    setExecutionMessage("Ready to run your algorithm!");
  }, [level.robotStart, level.initialFacing]);

  // Initialize robot position on level change
  useEffect(() => {
    resetRobot();
    setBlocks([]);
    setLevelSolved(false);
    setShowHint(false);
    say(`${level.title}! ${level.description}`);
  }, [levelIdx, isSandbox, resetRobot, level.title, level.description]);

  const addBlock = (type: ActionType) => {
    if (isRunning || blocks.length >= level.maxBlocks) return;
    const info = AVAILABLE_ACTIONS.find((a) => a.type === type)!;
    const newBlock: CodeBlock = {
      id: `blk-${Date.now()}-${Math.random()}`,
      type,
      label: info.label,
      emoji: info.emoji,
      subBlocks: type.startsWith("LOOP") ? [{ id: `sub-${Date.now()}`, type: "FORWARD", label: "Forward", emoji: "⬆️" }] : undefined,
    };
    playSfx("tap");
    setBlocks([...blocks, newBlock]);
  };

  const removeBlock = (id: string) => {
    if (isRunning) return;
    playSfx("tap");
    setBlocks(blocks.filter((b) => b.id !== id));
  };

  const clearAllBlocks = () => {
    if (isRunning) return;
    playSfx("tap");
    setBlocks([]);
    resetRobot();
  };

  const runCode = async () => {
    if (isRunning || blocks.length === 0) return;
    resetRobot();
    setIsRunning(true);
    playSfx("hint");

    const steps = simulateExecution(level, blocks);

    for (let i = 1; i < steps.length; i++) {
      const step = steps[i];
      setActiveBlockId(step.blockId);
      setCurrentStepIndex(i);
      setRobotPos([...step.robotPos]);
      setRobotFacing(step.facing);
      setCollectedStars([...step.collectedStars]);
      setExecutionMessage(step.statusMessage);

      if (step.collectedStars.length > steps[i - 1].collectedStars.length) {
        playSfx("sticker");
      } else if (step.hitObstacle) {
        playSfx("gentle");
        say("Oops! The robot bumped into an obstacle. Let's debug our code blocks and try again!");
      } else {
        playSfx("step");
      }

      await new Promise((r) => setTimeout(r, 650));

      if (step.hitObstacle) {
        setIsRunning(false);
        setActiveBlockId(null);
        return;
      }

      if (step.reachedGoal) {
        setLevelSolved(true);
        setIsRunning(false);
        setActiveBlockId(null);
        playSfx("correct");
        say(`Hooray! Outstanding coding! You guided the robot to the goal flag!`);
        return;
      }
    }

    setIsRunning(false);
    setActiveBlockId(null);
    if (!steps[steps.length - 1].reachedGoal) {
      setExecutionMessage("The robot stopped before reaching the goal flag. Add more instructions!");
      say("The robot needs more steps to reach the flag. Keep building!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Level Header & Progress Navigation */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-4 border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
              Concept: {level.concept}
            </span>
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
              Max Blocks: {level.maxBlocks}
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-gray-900 mt-1">{level.title}</h2>
          <p className="text-xs text-gray-600 mt-0.5">{level.description}</p>
        </div>

        {/* Level Pager */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            type="button"
            disabled={levelIdx === 0 || isRunning}
            onClick={() => setLevelIdx((prev) => Math.max(0, prev - 1))}
            className="rounded-xl border border-gray-200 p-2 text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
            title="Previous Level"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-extrabold text-gray-700">
            Mission {levelIdx + 1} of {CODING_LEVELS.length}
          </span>
          <button
            type="button"
            disabled={levelIdx === CODING_LEVELS.length - 1 || isRunning}
            onClick={() => setLevelIdx((prev) => Math.min(CODING_LEVELS.length - 1, prev + 1))}
            className="rounded-xl border border-gray-200 p-2 text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
            title="Next Level"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Coding Stage: Grid (Left) + Code Block Workspace (Right) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Interactive Grid Board (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-3xl bg-slate-900 p-5 shadow-inner border-4 border-slate-800">
          <div
            className="grid gap-1.5 p-2 bg-slate-950 rounded-2xl border border-slate-700 shadow-2xl"
            style={{
              gridTemplateColumns: `repeat(${level.gridSize}, minmax(0, 1fr))`,
            }}
          >
            {level.grid.map((row, rIdx) =>
              row.map((cell, cIdx) => {
                const isRobotHere = robotPos[0] === rIdx && robotPos[1] === cIdx;
                const isGoal = level.goalPos[0] === rIdx && level.goalPos[1] === cIdx;
                const isStar = level.stars.some(([sr, sc]) => sr === rIdx && sc === cIdx);
                const isStarCollected = collectedStars.some(([cr, cc]) => cr === rIdx && cc === cIdx);
                const isLava = cell === "lava";
                const isWater = cell === "water";
                const isObstacle = cell === "obstacle";

                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl font-bold transition-all ${
                      isLava
                        ? "bg-rose-950/80 border border-rose-500/40 text-rose-300 animate-pulse"
                        : isWater
                        ? "bg-sky-950/80 border border-sky-400/40 text-sky-200"
                        : isObstacle
                        ? "bg-stone-800 border border-stone-600 text-stone-400"
                        : "bg-slate-800/90 border border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    {/* Goal Flag */}
                    {isGoal && !isRobotHere && (
                      <span className="text-2xl animate-bounce" title="Goal Flag">
                        🏁
                      </span>
                    )}

                    {/* Star Token */}
                    {isStar && !isStarCollected && !isRobotHere && (
                      <span className="text-xl animate-pulse" title="Collect Star">
                        ⭐
                      </span>
                    )}

                    {/* Hazard icons */}
                    {isLava && !isRobotHere && <span className="text-xl">🌋</span>}
                    {isWater && !isRobotHere && <span className="text-xl">🌊</span>}
                    {isObstacle && !isRobotHere && <span className="text-xl">🪨</span>}

                    {/* Robot Character */}
                    {isRobotHere && (
                      <div
                        className="relative z-20 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500 text-2xl shadow-lg border-2 border-white transition-transform duration-300"
                        style={{
                          transform: `rotate(${DIRECTION_ROTATION[robotFacing]}deg)`,
                        }}
                      >
                        🤖
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Status Bar */}
          <div className="mt-4 w-full rounded-2xl bg-slate-800 p-3 text-center text-xs font-bold text-slate-200 border border-slate-700">
            <span>{executionMessage}</span>
          </div>
        </div>

        {/* Right: Coding Blocks Workspace (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4 rounded-3xl bg-gray-50 p-5 border border-gray-200">
          <div>
            <div className="flex items-center justify-between border-b pb-3 border-gray-200">
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold text-gray-900">Program Sequence</span>
                <span className="text-xs text-gray-500">
                  ({blocks.length} / {level.maxBlocks} blocks used)
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-1 rounded-xl bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 hover:bg-amber-200"
                  title="Show teacher hint"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>Hint</span>
                </button>
                <button
                  type="button"
                  onClick={clearAllBlocks}
                  disabled={isRunning || blocks.length === 0}
                  className="flex items-center gap-1 rounded-xl bg-gray-200 px-2.5 py-1 text-xs font-bold text-gray-700 hover:bg-gray-300 disabled:opacity-40"
                  title="Clear all blocks"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Hint Box */}
            {showHint && (
              <div className="mt-3 rounded-2xl bg-amber-50 p-3 text-xs font-medium text-amber-900 border border-amber-200 animate-in fade-in">
                <p className="font-bold">💡 Teacher Hint:</p>
                <p className="mt-0.5">{level.hint}</p>
              </div>
            )}

            {/* Blocks Queue Workspace */}
            <div className="mt-4 min-h-40 rounded-2xl bg-white p-3 border-2 border-dashed border-gray-300 flex flex-wrap gap-2 items-start content-start">
              {blocks.length === 0 ? (
                <div className="flex h-36 w-full flex-col items-center justify-center text-center text-xs text-gray-400">
                  <span className="text-3xl mb-1">🧩</span>
                  <p className="font-bold">Your code sequence is empty!</p>
                  <p>Tap action blocks below to add instructions for your robot.</p>
                </div>
              ) : (
                blocks.map((block, idx) => {
                  const isActive = activeBlockId === block.id;
                  const isLoop = block.type.startsWith("LOOP");
                  return (
                    <div
                      key={block.id}
                      className={`group relative flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold shadow-sm transition-all border ${
                        isActive
                          ? "bg-amber-400 text-amber-950 scale-105 border-amber-500 shadow-md ring-2 ring-amber-300"
                          : isLoop
                          ? "bg-purple-100 text-purple-900 border-purple-300"
                          : "bg-indigo-50 text-indigo-900 border-indigo-200"
                      }`}
                    >
                      <span className="text-gray-400 font-mono text-[10px]">{idx + 1}.</span>
                      <span className="text-base">{block.emoji}</span>
                      <span>{block.label}</span>
                      <button
                        type="button"
                        onClick={() => removeBlock(block.id)}
                        disabled={isRunning}
                        className="ml-1 rounded-md p-0.5 text-gray-400 hover:bg-black/10 hover:text-rose-600"
                        title="Remove block"
                      >
                        ×
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Action Blocks Toolbox */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Available Action Blocks:</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {AVAILABLE_ACTIONS.filter((a) => level.allowedBlocks.includes(a.type)).map((action) => (
                <button
                  key={action.type}
                  type="button"
                  disabled={isRunning || blocks.length >= level.maxBlocks}
                  onClick={() => addBlock(action.type)}
                  className={`flex flex-col items-center justify-center rounded-2xl p-2.5 text-xs font-bold shadow-sm transition-transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${action.color}`}
                >
                  <span className="text-2xl mb-1">{action.emoji}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Run & Control Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              disabled={isRunning || blocks.length === 0}
              onClick={runCode}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-98"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>{isRunning ? "Running Algorithm..." : "Run Program"}</span>
            </button>
            <button
              type="button"
              onClick={resetRobot}
              disabled={isRunning}
              className="flex items-center gap-1.5 rounded-2xl border border-gray-300 bg-white px-4 py-3.5 text-xs font-bold text-gray-700 hover:bg-gray-100 disabled:opacity-40"
              title="Reset robot position"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Level Solved Celebration Modal */}
      {levelSolved && (
        <div className="rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white shadow-xl animate-in fade-in space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🏆</span>
              <div>
                <h3 className="text-xl font-extrabold">Mission Complete! Great Algorithm!</h3>
                <p className="text-xs text-emerald-100">
                  You successfully programmed the robot to reach the target in {blocks.length} instructions!
                </p>
              </div>
            </div>
            {levelIdx < CODING_LEVELS.length - 1 && (
              <button
                type="button"
                onClick={() => setLevelIdx(levelIdx + 1)}
                className="btn-chunky bg-white px-5 py-2.5 text-xs font-extrabold text-emerald-800 hover:bg-emerald-50 shadow-md"
              >
                Next Mission ➔
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
