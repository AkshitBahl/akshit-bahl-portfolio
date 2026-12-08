"use client";

import { motion } from "framer-motion";

/** Every route swings in from slightly below and behind the screen. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 60, damping: 18, mass: 0.9 }}
      style={{ transformPerspective: 1600, transformOrigin: "50% 0%" }}
    >
      {children}
    </motion.div>
  );
}
