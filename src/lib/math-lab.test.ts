import { describe, it, expect } from "vitest";
import { STICKERS, stickerById } from "./stickers";

describe("Math Manipulatives Suite & Stickers", () => {
  it("includes stickers for ten-frame, clock lab, and balance scales", () => {
    const tenFrameSticker = stickerById("math:ten-frame");
    expect(tenFrameSticker).toBeDefined();
    expect(tenFrameSticker?.name).toBe("Ten-Frame Master");
    expect(tenFrameSticker?.emoji).toBe("🧮");

    const clockSticker = stickerById("math:clock-lab");
    expect(clockSticker).toBeDefined();
    expect(clockSticker?.name).toBe("Time Teller");
    expect(clockSticker?.emoji).toBe("⏰");

    const scaleSticker = stickerById("math:balance-scale");
    expect(scaleSticker).toBeDefined();
    expect(scaleSticker?.name).toBe("Scale Balancer");
    expect(scaleSticker?.emoji).toBe("⚖️");
  });

  it("calculates ten-frame friends of 10 bonds correctly", () => {
    const getFriendsOf10 = (n: number) => 10 - n;
    expect(getFriendsOf10(7)).toBe(3);
    expect(getFriendsOf10(4)).toBe(6);
    expect(getFriendsOf10(10)).toBe(0);
    expect(getFriendsOf10(1)).toBe(9);
  });

  it("calculates clock hand angles correctly", () => {
    const getMinuteAngle = (mins: number) => mins * 6;
    const getHourAngle = (hrs: number, mins: number) => ((hrs % 12) + mins / 60) * 30;

    // 12:00
    expect(getMinuteAngle(0)).toBe(0);
    expect(getHourAngle(12, 0)).toBe(0);

    // 3:00 -> 90 degrees
    expect(getMinuteAngle(0)).toBe(0);
    expect(getHourAngle(3, 0)).toBe(90);

    // 6:30 -> minute hand at 180, hour hand at 195 (6.5 * 30)
    expect(getMinuteAngle(30)).toBe(180);
    expect(getHourAngle(6, 30)).toBe(195);

    // 9:45 -> minute hand at 270, hour hand at 292.5 (9.75 * 30)
    expect(getMinuteAngle(45)).toBe(270);
    expect(getHourAngle(9, 45)).toBe(292.5);
  });

  it("calculates balance scale physics and tilt angles correctly", () => {
    const computeTilt = (leftWeight: number, rightWeight: number) => {
      const diff = rightWeight - leftWeight;
      return Math.max(-14, Math.min(14, diff * 2.5));
    };

    // Equal weights -> 0 degree tilt (balanced)
    expect(computeTilt(5, 5)).toBe(0);
    expect(computeTilt(10, 10)).toBe(0);

    // Right is heavier -> positive tilt
    expect(computeTilt(2, 6)).toBe(10);

    // Left is heavier -> negative tilt
    expect(computeTilt(8, 3)).toBe(-12.5);

    // Extreme difference capped at +/- 14 degrees
    expect(computeTilt(0, 20)).toBe(14);
    expect(computeTilt(20, 0)).toBe(-14);
  });
});
