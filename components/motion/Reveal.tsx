"use client";

import { motion, Variants } from "framer-motion";

export type RevealFrom = "up" | "down" | "left" | "right" | "flip" | "flipX" | "zoom";

const offscreen: Record<RevealFrom, Record<string, number>> = {
  up: { y: 80, rotateX: 35 },
  down: { y: -60, rotateX: -30 },
  left: { x: -120, rotateY: 35 },
  right: { x: 120, rotateY: -35 },
  flip: { rotateY: 90, x: 40 },
  flipX: { rotateX: -90, y: 40 },
  zoom: { scale: 0.6, z: -300 },
};

export const revealVariants = (from: RevealFrom = "up", delay = 0): Variants => ({
  hidden: { opacity: 0, ...offscreen[from] },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    z: 0,
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    transition: { type: "spring", stiffness: 70, damping: 16, mass: 0.9, delay },
  },
});

export const staggerContainer = (stagger = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

type Props = {
  children: React.ReactNode;
  from?: RevealFrom;
  delay?: number;
  className?: string;
  once?: boolean;
  as?: "div" | "li" | "section" | "article";
};

/** Element that springs into place in 3D the first time it scrolls into view. */
export function Reveal({ children, from = "up", delay = 0, className = "", once = true, as = "div" }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      style={{ transformPerspective: 1200 }}
      variants={revealVariants(from, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
    >
      {children}
    </Tag>
  );
}

/** Child of a <Stagger>: inherits the parent's timing. */
export function RevealItem({ children, from = "up", className = "" }: Omit<Props, "delay" | "once">) {
  return (
    <motion.div className={className} style={{ transformPerspective: 1200 }} variants={revealVariants(from)}>
      {children}
    </motion.div>
  );
}

/** Staggers the reveal of its <RevealItem> children once it scrolls into view. */
export function Stagger({
  children,
  className = "",
  stagger = 0.12,
  delay = 0,
  onMount = false,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  /** Animate on mount instead of on scroll into view (for above-the-fold content). */
  onMount?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      {...(onMount ? { animate: "visible" } : { whileInView: "visible", viewport: { once: true, amount: 0.15 } })}
    >
      {children}
    </motion.div>
  );
}
