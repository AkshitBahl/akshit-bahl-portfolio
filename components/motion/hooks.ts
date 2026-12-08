"use client";

import { useEffect, useState } from "react";
import { MotionValue, transform, useReducedMotion, useTransform } from "framer-motion";

/** Subscribes to a CSS media query. Returns `fallback` until mounted to keep SSR stable. */
export function useMediaQuery(query: string, fallback = false) {
  const [matches, setMatches] = useState(fallback);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/** True when the visitor asked the OS to reduce motion. */
export function usePrefersReducedMotion() {
  return useReducedMotion() ?? false;
}

/** True for a precise pointer (mouse / trackpad): enables hover tilt, magnetic buttons, cursor glow. */
export function useFinePointer() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}

/** True on large screens, where the heavier scroll-linked 3D is turned up. */
export function useIsDesktop() {
  return useMediaQuery("(min-width: 1024px)");
}

/**
 * Depth multiplier for scroll-linked 3D: 0 when reduced motion is on,
 * softer on small screens, full on desktop.
 */
export function useMotionIntensity() {
  const reduced = usePrefersReducedMotion();
  const desktop = useIsDesktop();
  if (reduced) return 0;
  return desktop ? 1 : 0.55;
}

/**
 * Scroll-linked opacity computed on the main thread.
 * framer-motion hands plain `useTransform(scrollProgress, …)` opacity to a native ScrollTimeline,
 * which drops the value back to its start whenever the range ends before 1 or the timeline finishes.
 */
export function useScrollOpacity(progress: MotionValue<number>, input: number[], output: number[]) {
  return useTransform(progress, (v) => transform(v, input, output));
}
