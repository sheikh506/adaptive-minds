import { describe, it, expect } from "vitest";
import {
  MULTILINGUAL_VOCAB,
  SURVIVAL_PHRASES,
  LANGUAGE_OPTIONS,
} from "./multilingual-vocab";

describe("Multilingual & ESL Immersion Studio Data", () => {
  it("provides comprehensive multilingual vocabulary items", () => {
    expect(MULTILINGUAL_VOCAB.length).toBeGreaterThanOrEqual(8);
    for (const item of MULTILINGUAL_VOCAB) {
      expect(item.english).toBeTruthy();
      expect(item.phonemes.length).toBeGreaterThan(0);
      expect(item.emoji).toBeTruthy();
      expect(item.translations.es.word).toBeTruthy();
      expect(item.translations.fr.word).toBeTruthy();
      expect(item.translations.zh.word).toBeTruthy();
      expect(item.translations.ar.word).toBeTruthy();
    }
  });

  it("provides classroom survival phrases with all 5 languages", () => {
    expect(SURVIVAL_PHRASES.length).toBeGreaterThanOrEqual(5);
    for (const phrase of SURVIVAL_PHRASES) {
      expect(phrase.en).toBeTruthy();
      expect(phrase.es).toBeTruthy();
      expect(phrase.fr).toBeTruthy();
      expect(phrase.zh).toBeTruthy();
      expect(phrase.ar).toBeTruthy();
      expect(phrase.context).toBeTruthy();
    }
  });

  it("supports Spanish, French, Mandarin, and Arabic languages", () => {
    expect(LANGUAGE_OPTIONS.length).toBe(4);
    const codes = LANGUAGE_OPTIONS.map((l) => l.id);
    expect(codes).toContain("es");
    expect(codes).toContain("fr");
    expect(codes).toContain("zh");
    expect(codes).toContain("ar");
  });
});
