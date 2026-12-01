import { describe, it, expect } from "vitest";
import { computeGrowthProfile } from "./radar-insights";

describe("Holistic Developmental Radar & Growth Profile Engine", () => {
  it("computes 5-dimension scores and dominant strength", () => {
    const profile = computeGrowthProfile({
      name: "Leo",
      grade: "1",
      progressList: [
        { topic: { subject: "READING", name: "Phonics CVC" }, correctCount: 18, totalCount: 20, mastered: true },
        { topic: { subject: "MATH", name: "Counting & Bonds" }, correctCount: 15, totalCount: 20, mastered: false },
        { topic: { subject: "MATH", name: "Patterns & Puzzles" }, correctCount: 19, totalCount: 20, mastered: true },
        { topic: { subject: "SCIENCE", name: "Nature Discovery" }, correctCount: 12, totalCount: 20, mastered: false },
      ],
    });

    expect(profile.studentName).toBe("Leo");
    expect(profile.dimensions.length).toBe(5);
    expect(profile.overallMasteryRate).toBeGreaterThan(0);
    expect(profile.dominantStrength).toBeDefined();
    expect(profile.growthArea).toBeDefined();
    expect(profile.narrativeSummary).toContain("Leo demonstrates");
  });

  it("handles empty or default inputs gracefully with sensible baselines", () => {
    const defaultProfile = computeGrowthProfile({ name: "" });
    expect(defaultProfile.studentName).toBe("Little Learner");
    expect(defaultProfile.dimensions.length).toBe(5);
    expect(defaultProfile.overallMasteryRate).toBeGreaterThanOrEqual(50);
  });
});
