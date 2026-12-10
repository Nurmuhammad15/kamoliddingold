import { describe, expect, it } from "vitest";
import {
  GOLD_ROTATION_DEGREES_PER_SECOND,
  GOLD_SCROLL_ROTATION_DEGREES,
  GOLD_ORBIT_COUNT,
  GOLD_SCROLL_SCRUB,
  CATALOG_ON_WEBSITE,
  goldMotion,
  goldCameraDistance,
} from "./gold-motion";
describe("Gold World brief", () => {
  it("rotates gently at 3–5 degrees per second", () => {
    expect(GOLD_ROTATION_DEGREES_PER_SECOND).toBeGreaterThanOrEqual(3);
    expect(GOLD_ROTATION_DEGREES_PER_SECOND).toBeLessThanOrEqual(5);
  });
  it("adds 30–45 degrees during scrolling", () => {
    expect(GOLD_SCROLL_ROTATION_DEGREES).toBeGreaterThanOrEqual(30);
    expect(GOLD_SCROLL_ROTATION_DEGREES).toBeLessThanOrEqual(45);
    expect(goldMotion(1).rotation).toBeCloseTo((40 * Math.PI) / 180);
  });
  it("has exactly three orbital rings", () => {
    expect(GOLD_ORBIT_COUNT).toBe(3);
  });
  it("uses the requested 1.2 second scrub", () => {
    expect(GOLD_SCROLL_SCRUB).toBe(1.2);
  });
  it("scales from 0.85 to 1 during the first 20 percent", () => {
    expect(goldMotion(0).scale).toBe(0.85);
    expect(goldMotion(0.2).scale).toBe(1);
  });
  it("keeps the globe visible across the entire scroll section", () => {
    for (const progress of [0, 0.5, 0.9, 0.95, 1]) expect(goldMotion(progress).opacity).toBe(1);
  });
  it("fits the full 3.45-unit scene at portrait and desktop aspect ratios", () => {
    for (const aspect of [0.6, 1, 1.6]) {
      const angle = Math.atan(Math.tan((44 * Math.PI) / 360) * Math.min(aspect, 1));
      for (const progress of [0, 0.5, 1])
        expect(goldCameraDistance(aspect, progress) * Math.sin(angle)).toBeGreaterThanOrEqual(
          3.45 - 0.000001,
        );
    }
  });
  it("never provides a website catalog", () => {
    expect(CATALOG_ON_WEBSITE).toBe(false);
  });
});
