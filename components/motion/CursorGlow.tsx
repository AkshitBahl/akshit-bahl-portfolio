"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer, usePrefersReducedMotion } from "./hooks";

/** Soft light and a trailing ring that follow the mouse. Mouse only; never hides the real cursor. */
export default function CursorGlow() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const gx = useSpring(x, { stiffness: 60, damping: 20, mass: 0.8 });
  const gy = useSpring(y, { stiffness: 60, damping: 20, mass: 0.8 });
  const rx = useSpring(x, { stiffness: 400, damping: 30 });
  const ry = useSpring(y, { stiffness: 400, damping: 30 });
  const ringScale = useSpring(1, { stiffness: 300, damping: 20 });

  useEffect(() => {
    if (!fine || reduced) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      ringScale.set(t?.closest("a, button, input, textarea, [role=button]") ? 1.9 : 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [fine, reduced, x, y, ringScale]);

  if (!fine || reduced) return null;

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: gx, y: gy, translateX: "-50%", translateY: "-50%" }}
        className="pointer-events-none fixed left-0 top-0 z-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12),rgba(168,85,247,0.06)_40%,transparent_70%)]"
      />
      <motion.div
        aria-hidden
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%", scale: ringScale }}
        className="pointer-events-none fixed left-0 top-0 z-[70] h-8 w-8 rounded-full border border-white/40 mix-blend-difference"
      />
    </>
  );
}
