"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "./motion/hooks";

/** Ambient video at the back of every page. Slowly zooms with scroll; stays still for reduced motion. */
export default function BackgroundVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.05, 1.3]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced) v.pause();
    else v.play().catch(() => {});
  }, [reduced]);

  return (
    <motion.video
      ref={ref}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster="/bg-video-poster.jpg"
      style={{ scale }}
      className="fixed inset-0 z-[-2] h-full w-full object-cover opacity-50"
    >
      <source src="/bg-video-web.mp4" type="video/mp4" />
    </motion.video>
  );
}
