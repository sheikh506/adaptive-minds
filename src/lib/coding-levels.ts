/**
 * Early Coding & Computational Thinking Logic Engine.
 * P2 Developmental Learning: Sequenced block-based logic, loops, obstacle avoidance,
 * star collection, and grid path execution without syntax or typing.
 */

export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
export type ActionType = "FORWARD" | "TURN_LEFT" | "TURN_RIGHT" | "JUMP" | "COLLECT" | "LOOP_2X" | "LOOP_3X" | "LOOP_4X";

export interface CodeBlock {
  id: string;
  type: ActionType;
  label: string;
  emoji: string;
  subBlocks?: CodeBlock[];
}

export type CellType = "empty" | "path" | "obstacle" | "lava" | "water" | "star" | "robot" | "goal";

export interface CodingLevel {
  id: number;
  title: string;
  concept: string;
  description: string;
  gridSize: number;
  grid: CellType[][];
  robotStart: [number, number]; // [row, col]
  initialFacing: Direction;
  goalPos: [number, number];
  stars: [number, number][];
  maxBlocks: number;
  allowedBlocks: ActionType[];
  hint: string;
}

export interface ExecutionStep {
  stepIndex: number;
  blockId: string;
  robotPos: [number, number];
  facing: Direction;
  collectedStars: [number, number][];
  hitObstacle: boolean;
  reachedGoal: boolean;
  statusMessage: string;
}

export const DIRECTION_ROTATION: Record<Direction, number> = {
  UP: 0,
  RIGHT: 90,
  DOWN: 180,
  LEFT: 270,
};

export const TURN_LEFT_MAP: Record<Direction, Direction> = {
  UP: "LEFT",
  LEFT: "DOWN",
  DOWN: "RIGHT",
  RIGHT: "UP",
};

export const TURN_RIGHT_MAP: Record<Direction, Direction> = {
  UP: "RIGHT",
  RIGHT: "DOWN",
  DOWN: "LEFT",
  LEFT: "UP",
};

export const DELTA_MAP: Record<Direction, [number, number]> = {
  UP: [-1, 0],
  DOWN: [1, 0],
  LEFT: [0, -1],
  RIGHT: [0, 1],
};

export const CODING_LEVELS: CodingLevel[] = [
  {
    id: 1,
    title: "1. First Steps Forward",
    concept: "Sequencing",
    description: "Program the robot to move forward 3 steps in a straight line to reach the green goal flag!",
    gridSize: 5,
    robotStart: [4, 2],
    initialFacing: "UP",
    goalPos: [1, 2],
    stars: [[2, 2]],
    maxBlocks: 5,
    allowedBlocks: ["FORWARD"],
    hint: "Use 3 Move Forward blocks in a row to reach the goal flag.",
    grid: [
      ["empty", "empty", "empty", "empty", "empty"],
      ["empty", "empty", "goal", "empty", "empty"],
      ["empty", "empty", "star", "empty", "empty"],
      ["empty", "empty", "path", "empty", "empty"],
      ["empty", "empty", "path", "empty", "empty"],
    ],
  },
  {
    id: 2,
    title: "2. Turning Corners",
    concept: "Orientation & Turning",
    description: "Move forward, turn right, and walk straight to the goal flag!",
    gridSize: 5,
    robotStart: [3, 1],
    initialFacing: "UP",
    goalPos: [1, 3],
    stars: [[1, 2]],
    maxBlocks: 6,
    allowedBlocks: ["FORWARD", "TURN_LEFT", "TURN_RIGHT"],
    hint: "Move forward 2 steps, turn right 90 degrees, and move forward 2 steps.",
    grid: [
      ["empty", "empty", "empty", "empty", "empty"],
      ["empty", "empty", "star", "goal", "empty"],
      ["empty", "path", "empty", "empty", "empty"],
      ["empty", "path", "empty", "empty", "empty"],
      ["empty", "empty", "empty", "empty", "empty"],
    ],
  },
  {
    id: 3,
    title: "3. Star Collector Zigzag",
    concept: "Multi-Step Navigation",
    description: "Collect all glowing stars on your way to the target!",
    gridSize: 5,
    robotStart: [4, 0],
    initialFacing: "RIGHT",
    goalPos: [0, 4],
    stars: [[4, 2], [2, 2], [2, 4]],
    maxBlocks: 9,
    allowedBlocks: ["FORWARD", "TURN_LEFT", "TURN_RIGHT"],
    hint: "Go forward 2 times, turn left, forward 2 times, turn right, forward 2 times, turn left, forward 2 times.",
    grid: [
      ["empty", "empty", "empty", "empty", "goal"],
      ["empty", "empty", "empty", "empty", "path"],
      ["empty", "empty", "star", "path", "star"],
      ["empty", "empty", "path", "empty", "empty"],
      ["path", "path", "star", "empty", "empty"],
    ],
  },
  {
    id: 4,
    title: "4. Avoiding Lava Rocks",
    concept: "Obstacle Avoidance",
    description: "Steer around the bubbling lava hazards to safely guide the robot to the goal.",
    gridSize: 5,
    robotStart: [4, 1],
    initialFacing: "UP",
    goalPos: [0, 3],
    stars: [[3, 3], [1, 1]],
    maxBlocks: 10,
    allowedBlocks: ["FORWARD", "TURN_LEFT", "TURN_RIGHT"],
    hint: "Don't step into the red lava rocks! Take the safe detour around the outside.",
    grid: [
      ["empty", "empty", "empty", "goal", "empty"],
      ["empty", "star", "lava", "path", "empty"],
      ["empty", "path", "lava", "path", "empty"],
      ["empty", "path", "lava", "star", "empty"],
      ["empty", "path", "path", "empty", "empty"],
    ],
  },
  {
    id: 5,
    title: "5. Repeat Loop Wonder",
    concept: "Loops & Patterns",
    description: "Instead of adding many forward blocks, use a Loop block to repeat your actions!",
    gridSize: 6,
    robotStart: [5, 0],
    initialFacing: "RIGHT",
    goalPos: [5, 5],
    stars: [[5, 1], [5, 2], [5, 3], [5, 4]],
    maxBlocks: 4,
    allowedBlocks: ["FORWARD", "LOOP_4X", "LOOP_2X"],
    hint: "Put a Move Forward inside a Repeat 4x or 5x loop to glide straight across!",
    grid: [
      ["empty", "empty", "empty", "empty", "empty", "empty"],
      ["empty", "empty", "empty", "empty", "empty", "empty"],
      ["empty", "empty", "empty", "empty", "empty", "empty"],
      ["empty", "empty", "empty", "empty", "empty", "empty"],
      ["empty", "empty", "empty", "empty", "empty", "empty"],
      ["path", "star", "star", "star", "star", "goal"],
    ],
  },
  {
    id: 6,
    title: "6. Staircase Algorithm",
    concept: "Pattern Recognition & Loops",
    description: "Ascend the diagonal staircase by finding a repeating sequence of moves.",
    gridSize: 6,
    robotStart: [5, 0],
    initialFacing: "UP",
    goalPos: [1, 4],
    stars: [[4, 1], [3, 2], [2, 3]],
    maxBlocks: 8,
    allowedBlocks: ["FORWARD", "TURN_LEFT", "TURN_RIGHT", "LOOP_3X"],
    hint: "Notice the pattern: (Forward, Turn Right, Forward, Turn Left) repeated 3 times!",
    grid: [
      ["empty", "empty", "empty", "empty", "empty", "empty"],
      ["empty", "empty", "empty", "empty", "goal", "empty"],
      ["empty", "empty", "empty", "star", "path", "empty"],
      ["empty", "empty", "star", "path", "empty", "empty"],
      ["empty", "star", "path", "empty", "empty", "empty"],
      ["path", "path", "empty", "empty", "empty", "empty"],
    ],
  },
  {
    id: 7,
    title: "7. Jump Over the River",
    concept: "Advanced Actions",
    description: "Use the Jump block to leap 2 squares over water puddles!",
    gridSize: 5,
    robotStart: [4, 2],
    initialFacing: "UP",
    goalPos: [0, 2],
    stars: [[3, 2], [1, 2]],
    maxBlocks: 6,
    allowedBlocks: ["FORWARD", "JUMP", "TURN_LEFT", "TURN_RIGHT"],
    hint: "Move forward onto the star, then Jump over the water stream straight to the next landing!",
    grid: [
      ["empty", "empty", "goal", "empty", "empty"],
      ["empty", "empty", "star", "empty", "empty"],
      ["water", "water", "water", "water", "water"],
      ["empty", "empty", "star", "empty", "empty"],
      ["empty", "empty", "path", "empty", "empty"],
    ],
  },
  {
    id: 8,
    title: "8. Master Maze Architect",
    concept: "Full Algorithmic Planning",
    description: "Navigate through the winding garden maze to gather all stars and reach the victory arch!",
    gridSize: 6,
    robotStart: [5, 0],
    initialFacing: "UP",
    goalPos: [0, 5],
    stars: [[1, 0], [1, 2], [3, 2], [3, 4], [0, 4]],
    maxBlocks: 16,
    allowedBlocks: ["FORWARD", "TURN_LEFT", "TURN_RIGHT", "JUMP", "LOOP_2X"],
    hint: "Trace the path with your finger first. Plan each turn before placing your code blocks.",
    grid: [
      ["path", "path", "path", "obstacle", "star", "goal"],
      ["star", "obstacle", "star", "obstacle", "path", "empty"],
      ["path", "obstacle", "path", "obstacle", "path", "empty"],
      ["path", "obstacle", "star", "path", "star", "empty"],
      ["path", "obstacle", "obstacle", "obstacle", "path", "empty"],
      ["path", "empty", "empty", "empty", "empty", "empty"],
    ],
  },
];

/**
 * Unrolls recursive/loop blocks into a flat linear sequence of atomic actions.
 */
export function flattenBlocks(blocks: CodeBlock[]): { blockId: string; type: ActionType }[] {
  const result: { blockId: string; type: ActionType }[] = [];

  for (const block of blocks) {
    if (block.type === "LOOP_2X" || block.type === "LOOP_3X" || block.type === "LOOP_4X") {
      const times = block.type === "LOOP_2X" ? 2 : block.type === "LOOP_3X" ? 3 : 4;
      const inner = block.subBlocks && block.subBlocks.length > 0 ? flattenBlocks(block.subBlocks) : [{ blockId: block.id, type: "FORWARD" as ActionType }];
      for (let i = 0; i < times; i++) {
        for (const item of inner) {
          result.push({ blockId: block.id, type: item.type });
        }
      }
    } else {
      result.push({ blockId: block.id, type: block.type });
    }
  }

  return result;
}

/**
 * Simulates executing the code blocks on the level grid step-by-step.
 */
export function simulateExecution(level: CodingLevel, blocks: CodeBlock[]): ExecutionStep[] {
  const flattened = flattenBlocks(blocks);
  const steps: ExecutionStep[] = [];

  let currentPos: [number, number] = [...level.robotStart];
  let currentFacing: Direction = level.initialFacing;
  const collectedStars: [number, number][] = [];

  // Initial starting state
  steps.push({
    stepIndex: 0,
    blockId: "start",
    robotPos: [...currentPos],
    facing: currentFacing,
    collectedStars: [...collectedStars],
    hitObstacle: false,
    reachedGoal: currentPos[0] === level.goalPos[0] && currentPos[1] === level.goalPos[1],
    statusMessage: "Robot ready at starting position.",
  });

  for (let i = 0; i < flattened.length; i++) {
    const action = flattened[i];
    let hitObstacle = false;
    let statusMessage = "";

    if (action.type === "TURN_LEFT") {
      currentFacing = TURN_LEFT_MAP[currentFacing];
      statusMessage = `Turned left to face ${currentFacing.toLowerCase()}.`;
    } else if (action.type === "TURN_RIGHT") {
      currentFacing = TURN_RIGHT_MAP[currentFacing];
      statusMessage = `Turned right to face ${currentFacing.toLowerCase()}.`;
    } else if (action.type === "FORWARD") {
      const delta = DELTA_MAP[currentFacing];
      const nextRow = currentPos[0] + delta[0];
      const nextCol = currentPos[1] + delta[1];

      // Check boundaries
      if (nextRow < 0 || nextRow >= level.gridSize || nextCol < 0 || nextCol >= level.gridSize) {
        hitObstacle = true;
        statusMessage = "Oops! Bumped into the edge of the grid.";
      } else {
        const cell = level.grid[nextRow][nextCol];
        if (cell === "obstacle" || cell === "lava" || cell === "water") {
          hitObstacle = true;
          statusMessage = `Oh no! Stepped into a ${cell === "lava" ? "lava hazard" : cell === "water" ? "water river" : "stone obstacle"}!`;
        } else {
          currentPos = [nextRow, nextCol];
          statusMessage = `Moved forward to [${nextRow}, ${nextCol}].`;
        }
      }
    } else if (action.type === "JUMP") {
      const delta = DELTA_MAP[currentFacing];
      const nextRow = currentPos[0] + delta[0] * 2;
      const nextCol = currentPos[1] + delta[1] * 2;

      if (nextRow < 0 || nextRow >= level.gridSize || nextCol < 0 || nextCol >= level.gridSize) {
        hitObstacle = true;
        statusMessage = "Jump landed outside the grid boundary!";
      } else {
        const landingCell = level.grid[nextRow][nextCol];
        if (landingCell === "obstacle" || landingCell === "lava" || landingCell === "water") {
          hitObstacle = true;
          statusMessage = "Jump landed on a hazard!";
        } else {
          currentPos = [nextRow, nextCol];
          statusMessage = `Jumped 2 tiles forward to [${nextRow}, ${nextCol}]!`;
        }
      }
    }

    // Check if on a star
    const isStarHere = level.stars.some(
      ([sr, sc]) => sr === currentPos[0] && sc === currentPos[1] && !collectedStars.some(([cr, cc]) => cr === sr && cc === sc)
    );
    if (isStarHere) {
      collectedStars.push([...currentPos]);
      statusMessage += " Collected a glowing star! ⭐";
    }

    const reachedGoal = currentPos[0] === level.goalPos[0] && currentPos[1] === level.goalPos[1];
    if (reachedGoal) {
      statusMessage += " Reached the victory goal flag! 🏁🎉";
    }

    steps.push({
      stepIndex: i + 1,
      blockId: action.blockId,
      robotPos: [...currentPos],
      facing: currentFacing,
      collectedStars: [...collectedStars],
      hitObstacle,
      reachedGoal,
      statusMessage,
    });

    if (hitObstacle) {
      break;
    }
  }

  return steps;
}
