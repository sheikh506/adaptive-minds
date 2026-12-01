import { describe, it, expect } from "vitest";
import { FEELINGS_CARDS, SOCIAL_SCENARIOS } from "./feelings";

describe("Social-Emotional Learning & Empathy Data", () => {
  it("defines comprehensive feelings cards with child-friendly coping tips", () => {
    expect(FEELINGS_CARDS.length).toBeGreaterThanOrEqual(10);
    for (const card of FEELINGS_CARDS) {
      expect(card.id).toBeTruthy();
      expect(card.feeling).toBeTruthy();
      expect(card.emoji).toBeTruthy();
      expect(card.description).toBeTruthy();
      expect(card.examples.length).toBeGreaterThan(0);
      expect(card.copingTip).toBeTruthy();
      expect(card.faceClue).toBeTruthy();
    }
  });

  it("contains diverse, non-punitive social scenarios with kind choices", () => {
    expect(SOCIAL_SCENARIOS.length).toBeGreaterThanOrEqual(8);
    for (const scenario of SOCIAL_SCENARIOS) {
      expect(scenario.title).toBeTruthy();
      expect(scenario.situation).toBeTruthy();
      expect(scenario.question).toBeTruthy();
      expect(scenario.choices.length).toBeGreaterThanOrEqual(3);
      const hasKind = scenario.choices.some((c) => c.isKind);
      expect(hasKind).toBe(true);
    }
  });
});
