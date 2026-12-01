import { describe, it, expect } from "vitest";
import {
  VOICE_PERSONAS,
  DEFAULT_PERSONA_ID,
  getVoicePersona,
  scoreVoice,
  prepareSpeech,
  GREETINGS,
  CHEERS,
  GENTLE_RETRIES,
  THANKS,
} from "./voice-style";

describe("Voice Personas & Style", () => {
  it("provides rich curated teacher personas", () => {
    expect(VOICE_PERSONAS.length).toBeGreaterThanOrEqual(8);
    const sonia = getVoicePersona(DEFAULT_PERSONA_ID);
    expect(sonia.name).toBe("Miss Sonia");
    expect(sonia.accent).toBe("UK");
    expect(sonia.voiceId).toBe("en-GB-SoniaNeural");

    const jenny = getVoicePersona("jenny");
    expect(jenny.name).toBe("Miss Jenny");
    expect(jenny.accent).toBe("US");

    const ana = getVoicePersona("ana");
    expect(ana.name).toBe("Miss Ana");
    expect(ana.voiceId).toBe("en-US-AnaNeural");

    const libby = getVoicePersona("libby");
    expect(libby.name).toBe("Miss Libby");
    expect(libby.voiceId).toBe("en-GB-LibbyNeural");

    const maisie = getVoicePersona("maisie");
    expect(maisie.name).toBe("Teacher Maisie");
    expect(maisie.accent).toBe("UK");

    const guy = getVoicePersona("guy");
    expect(guy.name).toBe("Mr. Guy");
    expect(guy.voiceId).toBe("en-US-GuyNeural");
  });

  it("handles unknown or fallback personas gracefully", () => {
    const fallback = getVoicePersona("nonexistent-persona");
    expect(fallback.id).toBe(DEFAULT_PERSONA_ID);

    const nullFallback = getVoicePersona(null);
    expect(nullFallback.id).toBe(DEFAULT_PERSONA_ID);
  });

  it("cleans and prepares text for natural teacher speech", () => {
    const raw = "Look at this! 🌟 Cat — dog… let's go #1!";
    const prepared = prepareSpeech(raw);
    expect(prepared).not.toContain("🌟");
    expect(prepared).not.toContain("#");
    expect(prepared).toContain("Cat, dog, let's go 1!");

    const mathRaw = "What is 4 + 3 = 7 and 10 - 2 = 8?";
    const mathPrepared = prepareSpeech(mathRaw);
    expect(mathPrepared).toContain("4 plus 3 equals 7");
    expect(mathPrepared).toContain("10 minus 2 equals 8");
  });

  it("scores neural Western educator voices highly over legacy robotic ones", () => {
    const neuralSonia = scoreVoice("Microsoft Sonia Online (Natural) - English (United Kingdom)", "en-GB");
    const roboticDavid = scoreVoice("Microsoft David Desktop - English (United States)", "en-US");
    const nonEnglish = scoreVoice("Spanish Voice", "es-ES");

    expect(neuralSonia).toBeGreaterThan(roboticDavid);
    expect(roboticDavid).toBeLessThan(5);
    expect(nonEnglish).toBe(-1);
  });

  it("contains rich growth-mindset phrase banks", () => {
    expect(GREETINGS.length).toBeGreaterThanOrEqual(4);
    expect(CHEERS.length).toBeGreaterThanOrEqual(6);
    expect(GENTLE_RETRIES.length).toBeGreaterThanOrEqual(5);
    expect(THANKS.length).toBeGreaterThanOrEqual(3);
  });
});
