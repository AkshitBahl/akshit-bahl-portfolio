"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionIntensity } from "./hooks";

type Props = {
  children: React.ReactNode;
  /** Pixels travelled across the viewport pass. Negative values move against the scroll. */
  distance?: number;
  /** Optional sideways drift in pixels. */
  x?: number;
  /** Optional rotation in degrees over the pass. */
  rotate?: number;
  className?: string;
};

/** Moves its children at a different speed from the page, for layered depth. */
export default function Parallax({ children, distance = 120, x = 0, rotate = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const k = useMotionIntensity();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ty = useTransform(scrollYProgress, [0, 1], [distance * k, -distance * k]);
  const tx = useTransform(scrollYProgress, [0, 1], [-x * k, x * k]);
  const rz = useTransform(scrollYProgress, [0, 1], [-rotate * k, rotate * k]);

  return (
    <motion.div ref={ref} style={{ y: ty, x: tx, rotate: rz }} className={className}>
      {children}
    </motion.div>
  );
}
