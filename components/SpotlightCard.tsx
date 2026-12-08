"use client";

import TiltCard from "./motion/TiltCard";

/** Kept for existing imports: the spotlight card is now a 3D tilt card. */
export default function SpotlightCard({ children }: { children: React.ReactNode }) {
  return <TiltCard>{children}</TiltCard>;
}
