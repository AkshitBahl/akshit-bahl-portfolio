"use client";

import { motion } from "framer-motion";

type Props = {
  text: string;
  /** Tailwind gradient stops, e.g. "#34d399, #22d3ee, #a855f7". Painted across the whole line. */
  gradient?: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  /** Animate on mount (default) or when scrolled into view. */
  inView?: boolean;
};

/**
 * Splits a line into letters that flip up from below in 3D, one after another.
 * Each letter shows its own slice of one shared gradient, so the colour still reads as a single sweep.
 */
export default function SplitText({
  text,
  gradient,
  className = "",
  as = "h1",
  delay = 0,
  stagger = 0.035,
  inView = false,
}: Props) {
  const Tag = motion[as];
  const words = text.split(" ");
  const total = text.replace(/ /g, "").length;
  let index = 0;

  const trigger = inView
    ? { whileInView: "visible", viewport: { once: true, amount: 0.5 } }
    : { animate: "visible" };

  return (
    <Tag
      aria-label={text}
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      style={{ perspective: 800 }}
    >
      {words.map((word, w) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap">
          {word.split("").map((ch) => {
            const i = index++;
            const pos = total > 1 ? (i / (total - 1)) * 100 : 0;
            return (
              <motion.span
                key={i}
                className="inline-block will-change-transform"
                style={
                  gradient
                    ? {
                        backgroundImage: `linear-gradient(90deg, ${gradient})`,
                        backgroundSize: `${total * 100}% 100%`,
                        backgroundPosition: `${pos}% 0`,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                        transformOrigin: "50% 100%",
                      }
                    : { transformOrigin: "50% 100%" }
                }
                variants={{
                  hidden: { opacity: 0, y: "0.6em", rotateX: -95, z: -60 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    z: 0,
                    transition: { type: "spring", stiffness: 110, damping: 14 },
                  },
                }}
              >
                {ch}
              </motion.span>
            );
          })}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
