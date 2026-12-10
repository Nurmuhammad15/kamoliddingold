export const GOLD_ROTATION_DEGREES_PER_SECOND = 4;
export const GOLD_SCROLL_ROTATION_DEGREES = 40;
export const GOLD_ORBIT_COUNT = 3;
export const GOLD_SCROLL_SCRUB = 1.2;
export const CATALOG_ON_WEBSITE = false;
export function goldMotion(progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  return {
    rotation: (p * GOLD_SCROLL_ROTATION_DEGREES * Math.PI) / 180,
    scale: 0.85 + Math.min(p / 0.2, 1) * 0.15,
    lift: Math.max(0, (p - 0.7) / 0.3) * 0.55,
    opacity: 1,
    cameraDistance: 6.5 - Math.sin(p * Math.PI) * 0.65,
  };
}

// Fit the complete outer orbit and pedestal, including their scroll movement.
export function goldCameraDistance(aspect: number, progress: number) {
  const halfFov = (44 * Math.PI) / 360;
  const limitingAngle = Math.atan(Math.tan(halfFov) * Math.min(Math.max(aspect, 0.1), 1));
  const fitted = 3.45 / Math.sin(limitingAngle);
  return fitted + 0.3 * (1 - Math.sin(Math.max(0, Math.min(1, progress)) * Math.PI));
}
