"use client";

import { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useMediaQuery, usePrefersReducedMotion } from "../motion/hooks";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** If WebGL is unavailable the page simply keeps its video background. */
class SilentBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Fixed WebGL layer: the camera flies through a tunnel of shapes as the page scrolls. */
export default function Background3D() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) return;
    // Let the page paint and hydrate first; the scene is decoration.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const id = idle(() => setReady(true));
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id as number);
  }, []);

  if (!ready) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[-1] animate-[fadeIn_1.6s_ease-out]">
      <SilentBoundary>
        <Scene pathname={pathname} animate={!reduced} mobile={mobile} />
      </SilentBoundary>
    </div>
  );
}
