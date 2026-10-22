// Utility for detecting device tiers, low-RAM / low-CPU capabilities, and touch devices

export const isTouchDevice = () => {
  if (typeof window === "undefined") return false;
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(pointer: coarse)").matches
  );
};

export const isMobileDevice = () => {
  if (typeof window === "undefined") return false;
  return window.innerWidth <= 768 || isTouchDevice();
};

export const isLowTierDevice = () => {
  if (typeof window === "undefined") return false;

  // Check for low memory (RAM <= 4GB)
  const isLowMemory =
    typeof navigator.deviceMemory !== "undefined" && navigator.deviceMemory <= 4;

  // Check for low CPU concurrency (<= 4 cores)
  const isLowCores =
    typeof navigator.hardwareConcurrency !== "undefined" &&
    navigator.hardwareConcurrency <= 4;

  // Check for mobile or small screen
  const isMobile = window.innerWidth <= 768;

  // Check user preference for reduced motion
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return isLowMemory || isLowCores || isMobile || prefersReducedMotion;
};

export const getOptimalDpr = (forceLowTier) => {
  if (typeof window === "undefined") return 1;
  const rawDpr = window.devicePixelRatio || 1;
  if (forceLowTier || isLowTierDevice()) {
    // Clamp DPR to 1 on mobile/low-end devices to eliminate GPU fill-rate bottlenecks
    return 1;
  }
  // Clamp DPR to 1.5 on desktop to avoid rendering millions of redundant pixels
  return Math.min(rawDpr, 1.5);
};
