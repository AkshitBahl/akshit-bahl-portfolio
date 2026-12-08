"use client";

import { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion, useScrollOpacity } from "./hooks";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useScrollOpacity(progress, range, [0.15, 1]);
  const y = useTransform(progress, range, [12, 0]);
  const rotateX = useTransform(progress, range, [-50, 0]);
  return (
    <motion.span style={{ opacity, y, rotateX, transformOrigin: "50% 100%" }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

/** Paragraph that lights up word by word as it is scrolled through. */
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.45"] });
  const words = text.split(" ");

  if (reduced) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className} style={{ perspective: 600 }} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, Math.min(1, start + 2 / words.length + 0.02)]}>
            {w}
          </Word>
        );
      })}
    </p>
  );
}
