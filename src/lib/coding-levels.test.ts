import { describe, it, expect } from "vitest";
import {
  CODING_LEVELS,
  flattenBlocks,
  simulateExecution,
  TURN_LEFT_MAP,
  TURN_RIGHT_MAP,
  type CodeBlock,
} from "./coding-levels";

describe("Early Coding & Grid Bot Logic Engine", () => {
  it("defines comprehensive progressive levels", () => {
    expect(CODING_LEVELS.length).toBeGreaterThanOrEqual(8);
    const level1 = CODING_LEVELS[0];
    expect(level1.id).toBe(1);
    expect(level1.concept).toBe("Sequencing");
    expect(level1.robotStart).toEqual([4, 2]);
    expect(level1.goalPos).toEqual([1, 2]);
  });

  it("turns robot correctly in all cardinal directions", () => {
    expect(TURN_RIGHT_MAP["UP"]).toBe("RIGHT");
    expect(TURN_RIGHT_MAP["RIGHT"]).toBe("DOWN");
    expect(TURN_RIGHT_MAP["DOWN"]).toBe("LEFT");
    expect(TURN_RIGHT_MAP["LEFT"]).toBe("UP");

    expect(TURN_LEFT_MAP["UP"]).toBe("LEFT");
    expect(TURN_LEFT_MAP["LEFT"]).toBe("DOWN");
    expect(TURN_LEFT_MAP["DOWN"]).toBe("RIGHT");
    expect(TURN_LEFT_MAP["RIGHT"]).toBe("UP");
  });

  it("unrolls loop blocks properly into linear execution lists", () => {
    const blocks: CodeBlock[] = [
      { id: "b1", type: "FORWARD", label: "Forward", emoji: "⬆️" },
      {
        id: "b2",
        type: "LOOP_3X",
        label: "Repeat 3x",
        emoji: "🔁",
        subBlocks: [
          { id: "b2-1", type: "FORWARD", label: "Forward", emoji: "⬆️" },
          { id: "b2-2", type: "TURN_RIGHT", label: "Turn Right", emoji: "↪️" },
        ],
      },
      { id: "b3", type: "FORWARD", label: "Forward", emoji: "⬆️" },
    ];

    const flattened = flattenBlocks(blocks);
    expect(flattened.length).toBe(1 + 3 * 2 + 1); // 8
    expect(flattened[0].type).toBe("FORWARD");
    expect(flattened[1].type).toBe("FORWARD");
    expect(flattened[2].type).toBe("TURN_RIGHT");
    expect(flattened[7].type).toBe("FORWARD");
  });

  it("simulates level 1 solving correctly", () => {
    const level1 = CODING_LEVELS[0];
    const solution: CodeBlock[] = [
      { id: "1", type: "FORWARD", label: "Forward", emoji: "⬆️" },
      { id: "2", type: "FORWARD", label: "Forward", emoji: "⬆️" },
      { id: "3", type: "FORWARD", label: "Forward", emoji: "⬆️" },
    ];

    const steps = simulateExecution(level1, solution);
    expect(steps.length).toBe(4);
    const lastStep = steps[steps.length - 1];
    expect(lastStep.hitObstacle).toBe(false);
    expect(lastStep.reachedGoal).toBe(true);
    expect(lastStep.collectedStars.length).toBe(1);
    expect(lastStep.robotPos).toEqual([1, 2]);
  });

  it("detects obstacle collision and halts gracefully", () => {
    const level4 = CODING_LEVELS[3]; // Lava obstacles in column 2
    // Move up to [3, 1], then turn right to face RIGHT, then forward into lava [3, 2]
    const crashingPlan: CodeBlock[] = [
      { id: "1", type: "FORWARD", label: "Forward", emoji: "⬆️" },
      { id: "2", type: "TURN_RIGHT", label: "Turn Right", emoji: "↪️" },
      { id: "3", type: "FORWARD", label: "Forward", emoji: "⬆️" },
    ];

    const steps = simulateExecution(level4, crashingPlan);
    const lastStep = steps[steps.length - 1];
    expect(lastStep.hitObstacle).toBe(true);
    expect(lastStep.reachedGoal).toBe(false);
  });
});
