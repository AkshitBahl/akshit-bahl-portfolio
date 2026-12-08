"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionIntensity } from "./hooks";

/** Two tilted bands of words that slide in opposite directions as you scroll. */
export default function Marquee({ rows }: { rows: string[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const k = useMotionIntensity();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", `${-40 * k}%`]);
  const right = useTransform(scrollYProgress, [0, 1], ["-40%", `${-40 + 40 * k}%`]);

  return (
    <div ref={ref} aria-hidden className="relative z-10 overflow-hidden py-16 [perspective:900px]">
      <div className="[transform:rotateX(18deg)_rotateZ(-4deg)] space-y-6">
        {rows.map((row, r) => (
          <motion.div
            key={r}
            style={{ x: r % 2 === 0 ? left : right }}
            className="flex w-max gap-10 whitespace-nowrap text-5xl font-black uppercase tracking-tight md:text-7xl"
          >
            {[...row, ...row, ...row].map((word, i) => (
              <span
                key={i}
                className={
                  i % 2 === 0
                    ? "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)]"
                    : "bg-gradient-to-r from-emerald-300 via-cyan-300 to-purple-400 bg-clip-text text-transparent"
                }
              >
                {word}
                <span className="mx-6 text-white/25">✦</span>
              </span>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
