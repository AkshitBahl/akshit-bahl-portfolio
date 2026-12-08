"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";

const NAV_OFFSET = -88;

/** Keeps Lenis in step with App Router navigations (top of page, or the #hash target). */
function RouteScrollSync() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;
    lenis.resize();
    const hash = window.location.hash;
    if (hash) {
      // Wait for the new page to paint, then glide to the anchor.
      const id = window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) lenis.scrollTo(el as HTMLElement, { offset: NAV_OFFSET, duration: 1.4 });
      }, 120);
      return () => window.clearTimeout(id);
    }
    lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis]);

  // Pages change height as images, fonts and reveals settle.
  useEffect(() => {
    if (!lenis) return;
    const ro = new ResizeObserver(() => lenis.resize());
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.075,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
        anchors: { offset: NAV_OFFSET, duration: 1.4 },
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
        autoRaf: true,
      }}
    >
      <MotionConfig reducedMotion="user">
        <RouteScrollSync />
        {children}
      </MotionConfig>
    </ReactLenis>
  );
}
