import { describe, it, expect } from "vitest";
import { parseVoiceCommand, FUN_LEARNING_FACTS } from "./voice-commands";

describe("Voice Command & Speech Navigation Engine", () => {
  it("parses navigation commands correctly", () => {
    const mathCmd = parseVoiceCommand("go to math lab");
    expect(mathCmd.type).toBe("NAVIGATE");
    expect(mathCmd.route).toBe("/dashboard/learn/math-lab");
    expect(mathCmd.label).toBe("Math Lab");

    const storiesCmd = parseVoiceCommand("open storybook");
    expect(storiesCmd.type).toBe("NAVIGATE");
    expect(storiesCmd.route).toBe("/dashboard/stories");

    const phonicsCmd = parseVoiceCommand("go to phonics studio");
    expect(phonicsCmd.type).toBe("NAVIGATE");
    expect(phonicsCmd.route).toBe("/dashboard/learn/phonics-studio");

    const discoveryCmd = parseVoiceCommand("science lab");
    expect(discoveryCmd.type).toBe("NAVIGATE");
    expect(discoveryCmd.route).toBe("/dashboard/learn/discovery");

    const homeCmd = parseVoiceCommand("take me home");
    expect(homeCmd.type).toBe("NAVIGATE");
    expect(homeCmd.route).toBe("/dashboard");
  });

  it("parses action commands like read, hint, next, repeat, and mute", () => {
    const readCmd = parseVoiceCommand("read to me");
    expect(readCmd.type).toBe("READ_ALOUD");

    const hintCmd = parseVoiceCommand("give me a hint");
    expect(hintCmd.type).toBe("REQUEST_HINT");

    const repeatCmd = parseVoiceCommand("say again please");
    expect(repeatCmd.type).toBe("REPEAT");

    const nextCmd = parseVoiceCommand("next question");
    expect(nextCmd.type).toBe("NEXT_QUESTION");

    const muteCmd = parseVoiceCommand("turn voice off");
    expect(muteCmd.type).toBe("MUTE_VOICE");

    const unmuteCmd = parseVoiceCommand("voice on");
    expect(unmuteCmd.type).toBe("UNMUTE_VOICE");

    const switchCmd = parseVoiceCommand("switch teacher persona");
    expect(switchCmd.type).toBe("SWITCH_PERSONA");
  });

  it("parses conversational greetings and fun learning facts", () => {
    const greeting = parseVoiceCommand("hello teacher!");
    expect(greeting.type).toBe("GREETING");

    const factCmd = parseVoiceCommand("tell me a fun fact");
    expect(factCmd.type).toBe("FACT");
    expect(FUN_LEARNING_FACTS).toContain(factCmd.spokenReply);

    const cheerCmd = parseVoiceCommand("cheer me up");
    expect(cheerCmd.type).toBe("CHEER");
    expect(cheerCmd.spokenReply).toContain("Superstar effort");
  });

  it("handles unknown commands gracefully with helpful prompts", () => {
    const unknown = parseVoiceCommand("flying spaceship 12345 xyz");
    expect(unknown.type).toBe("UNKNOWN");
    expect(unknown.spokenReply).toContain("flying spaceship 12345 xyz");
  });
});
