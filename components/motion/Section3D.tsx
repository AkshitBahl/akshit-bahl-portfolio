"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionIntensity, useScrollOpacity } from "./hooks";

type Props = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  innerClassName?: string;
};

/**
 * A section that swings up out of the floor as it scrolls in and tips away as it scrolls out.
 * Every value is tied to scroll position, so Lenis' interpolation drives the motion frame by frame.
 */
export default function Section3D({ children, id, className = "", innerClassName = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const k = useMotionIntensity();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const rotateX = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [28 * k, 0, 0, -18 * k]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1 - 0.14 * k, 1, 1, 1 - 0.08 * k]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [120 * k, 0, 0, -60 * k]);
  const opacity = useScrollOpacity(scrollYProgress, [0, 0.22, 0.8, 1], k ? [0, 1, 1, 0.35] : [1, 1, 1, 1]);

  return (
    <section
      id={id}
      ref={ref}
      className={`relative z-10 flex min-h-screen items-center justify-center py-24 [perspective:1400px] ${className}`}
    >
      <motion.div
        style={{ rotateX, scale, y, opacity, transformOrigin: "50% 100%" }}
        className={`mx-auto w-full max-w-6xl px-6 md:px-24 will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
