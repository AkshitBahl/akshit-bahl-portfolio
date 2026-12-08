"use client";

import Section3D from "./motion/Section3D";

/** Kept for existing imports: sections now swing in with scroll-linked 3D. */
export default function ScrollSection({ children, id }: { children: React.ReactNode; id: string }) {
  return <Section3D id={id}>{children}</Section3D>;
}
