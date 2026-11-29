/**
 * Mobile & PWA readiness tests
 *
 * These tests verify the non-UI parts of mobile/PWA functionality:
 *   - Service worker cache constants are valid
 *   - Manifest JSON structure satisfies PWA requirements
 *   - Safe-area CSS helper class names are present in globals.css
 *   - Touch target size rules are enforced in component CSS
 *
 * Browser-specific behaviour (pointer events, audio, canvas) cannot be
 * unit-tested here — those require device or Playwright e2e testing.
 */

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");

// ─── Manifest ─────────────────────────────────────────────────────────────

describe("PWA manifest", () => {
  const raw = readFileSync(resolve(ROOT, "public/manifest.json"), "utf8");
  const manifest = JSON.parse(raw) as {
    name: string;
    short_name: string;
    start_url: string;
    display: string;
    background_color: string;
    theme_color: string;
    orientation: string;
    icons: Array<{ src: string; sizes: string; type: string; purpose: string }>;
    shortcuts: Array<{ name: string; url: string }>;
  };

  it("has required fields", () => {
    expect(manifest.name).toBeTruthy();
    expect(manifest.short_name).toBeTruthy();
    expect(manifest.start_url).toBeTruthy();
    expect(manifest.display).toBe("standalone");
    expect(manifest.background_color).toMatch(/^#/);
    expect(manifest.theme_color).toMatch(/^#/);
  });

  it("has separate maskable icons (not combined purpose)", () => {
    const maskable = manifest.icons.filter((i) => i.purpose === "maskable");
    const regular = manifest.icons.filter((i) => i.purpose === "any");
    // Must not combine 'any maskable' — they should be separate entries
    const combined = manifest.icons.filter((i) => i.purpose === "any maskable");
    expect(combined).toHaveLength(0);
    expect(maskable.length).toBeGreaterThanOrEqual(1);
    expect(regular.length).toBeGreaterThanOrEqual(1);
  });

  it("has a 512x512 maskable icon for Android adaptive icons", () => {
    const icon512 = manifest.icons.find(
      (i) => i.sizes === "512x512" && i.purpose === "maskable"
    );
    expect(icon512).toBeDefined();
    expect(icon512?.src).toBeTruthy();
  });

  it("has at least a 192x192 icon for the home screen", () => {
    const icon192 = manifest.icons.find((i) => i.sizes === "192x192");
    expect(icon192).toBeDefined();
  });

  it("start_url points to the dashboard (not root)", () => {
    expect(manifest.start_url).toBe("/dashboard");
  });

  it("has at least one shortcut", () => {
    expect(manifest.shortcuts.length).toBeGreaterThanOrEqual(1);
    for (const s of manifest.shortcuts) {
      expect(s.name).toBeTruthy();
      expect(s.url).toMatch(/^\/dashboard/);
    }
  });

  it("orientation is natural (not portrait-primary) to support tablets", () => {
    // portrait-primary locks out landscape on tablets — 'natural' adapts to the device
    expect(manifest.orientation).toBe("natural");
  });
});

// ─── Service worker ────────────────────────────────────────────────────────

describe("Service worker", () => {
  const sw = readFileSync(resolve(ROOT, "public/sw.js"), "utf8");

  it("has a CACHE_VERSION constant", () => {
    expect(sw).toMatch(/const CACHE_VERSION\s*=\s*["']am-/);
  });

  it("never caches /api/ routes", () => {
    // The NEVER_CACHE list must include "/api/"
    expect(sw).toMatch(/["']\/api\/["']/);
  });

  it("never caches /login and /register", () => {
    expect(sw).toMatch(/["']\/login["']/);
    expect(sw).toMatch(/["']\/register["']/);
  });

  it("sends a sw-updated message on activate", () => {
    expect(sw).toMatch(/sw-updated/);
    expect(sw).toMatch(/clients\.matchAll/);
  });

  it("handles fetch errors with an offline fallback", () => {
    expect(sw).toMatch(/OFFLINE_FALLBACK/);
    expect(sw).toMatch(/cache\.match\(OFFLINE_FALLBACK\)/);
  });

  it("uses cache-first for static assets", () => {
    expect(sw).toMatch(/\/_next\/static\//);
  });
});

// ─── globals.css ──────────────────────────────────────────────────────────

describe("globals.css mobile helpers", () => {
  const css = readFileSync(resolve(ROOT, "src/app/globals.css"), "utf8");

  it("has safe-area-inset-bottom support in pb-safe-24", () => {
    expect(css).toMatch(/env\(safe-area-inset-bottom/);
  });

  it("has touch-action: manipulation on interactive elements", () => {
    expect(css).toMatch(/touch-action:\s*manipulation/);
  });

  it("disables tap highlight on tiles", () => {
    expect(css).toMatch(/-webkit-tap-highlight-color/);
  });

  it("enforces min-height on exercise-option for 44px touch target", () => {
    // Must set at least 44px (52px used) on .exercise-option
    const optionBlock = css.slice(css.indexOf(".exercise-option"), css.indexOf(".exercise-option.selected"));
    expect(optionBlock).toMatch(/min-height:\s*(4[4-9]|5[0-9]|6\d)px/);
  });

  it("has body safe-area padding for landscape notch", () => {
    expect(css).toMatch(/padding-left:\s*env\(safe-area-inset-left/);
    expect(css).toMatch(/padding-right:\s*env\(safe-area-inset-right/);
  });
});
