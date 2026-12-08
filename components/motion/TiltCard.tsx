"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useFinePointer, usePrefersReducedMotion } from "./hooks";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Inner padding / layout classes for the content layer. */
  contentClassName?: string;
  /** Max tilt in degrees. */
  max?: number;
  /** Glow colour of the spotlight, as an rgba() string. */
  glow?: string;
};

/**
 * Glass card that tilts toward the cursor in 3D, lifts its content off the surface,
 * and paints a moving spotlight. Falls back to a flat card on touch or reduced motion.
 */
export default function TiltCard({
  children,
  className = "",
  contentClassName = "p-8",
  max = 12,
  glow = "rgba(255,255,255,0.12)",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const active = fine && !reduced;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 170, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 170, damping: 18, mass: 0.6 });
  const sh = useSpring(hover, { stiffness: 200, damping: 25 });

  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const lift = useTransform(sh, [0, 1], [0, 40]);
  const scale = useTransform(sh, [0, 1], [1, 1.025]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${gx} ${gy}, ${glow}, transparent 45%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onEnter = () => active && hover.set(1);
  const onLeave = () => {
    hover.set(0);
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div className={`[perspective:1000px] h-full w-full ${className}`}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        style={active ? { rotateX, rotateY, scale, transformStyle: "preserve-3d" } : undefined}
        className="group relative h-full w-full rounded-2xl"
      >
        {/* Glass surface lives on its own layer so the blur survives the 3D context. */}
        <div className="absolute inset-0 rounded-2xl border border-white/10 bg-black/40 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors duration-300 group-hover:border-white/25 group-hover:bg-black/50" />
        {active && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
        )}
        <motion.div
          style={active ? { z: lift, transformStyle: "preserve-3d" } : undefined}
          className={`relative flex h-full flex-col ${contentClassName}`}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
