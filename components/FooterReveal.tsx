"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionIntensity, useScrollOpacity } from "./motion/hooks";

/** The footer rises and un-tilts from the bottom of the page like a lid opening. */
export default function FooterReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const k = useMotionIntensity();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [35 * k, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [80 * k, 0]);
  const opacity = useScrollOpacity(scrollYProgress, [0, 0.6], k ? [0, 1] : [1, 1]);

  return (
    <div ref={ref} className="relative z-10 mt-24 [perspective:1400px]">
      <motion.div style={{ rotateX, y, opacity, transformOrigin: "50% 100%" }}>{children}</motion.div>
    </div>
  );
}
