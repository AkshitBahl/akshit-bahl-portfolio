"use client";

import { useMemo, useRef } from "react";
import { useAnimationFrame, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "./hooks";

/**
 * Words spread over a sphere that turns on its own and leans toward the cursor.
 * Positions are written straight to the DOM each frame, so React never re-renders while it spins.
 */
export default function TagSphere({ tags }: { tags: string[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);
  const inView = useInView(wrap, { margin: "200px" });
  const reduced = usePrefersReducedMotion();
  const state = useRef({ ax: 0.0022, ay: 0.0035, rx: 0, ry: 0, tx: 0.0022, ty: 0.0035 });

  const points = useMemo(() => {
    const n = tags.length;
    return tags.map((_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return [Math.cos(theta) * Math.sin(phi), Math.sin(theta) * Math.sin(phi), Math.cos(phi)];
    });
  }, [tags]);

  const onMove = (e: React.PointerEvent) => {
    if (!wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    state.current.ty = dx * 0.03;
    state.current.tx = -dy * 0.03;
  };
  const onLeave = () => {
    state.current.tx = 0.0022;
    state.current.ty = 0.0035;
  };

  useAnimationFrame((_, delta) => {
    if (!inView) return;
    const s = state.current;
    const step = reduced ? 0 : Math.min(delta, 50) / 16.67;
    s.ax += (s.tx - s.ax) * 0.05;
    s.ay += (s.ty - s.ay) * 0.05;
    s.rx += s.ax * step;
    s.ry += s.ay * step;
    const radius = (wrap.current?.clientWidth ?? 560) * 0.36;
    const cx = Math.cos(s.rx), sx = Math.sin(s.rx), cy = Math.cos(s.ry), sy = Math.sin(s.ry);
    points.forEach(([x, y, z], i) => {
      const el = items.current[i];
      if (!el) return;
      // rotate around X, then Y
      const y1 = y * cx - z * sx;
      const z1 = y * sx + z * cx;
      const x2 = x * cy + z1 * sy;
      const z2 = -x * sy + z1 * cy;
      const depth = (z2 + 1) / 2; // 0 back .. 1 front
      const scale = 0.6 + depth * 0.7;
      el.style.transform = `translate3d(${x2 * radius}px, ${y1 * radius}px, 0) translate(-50%, -50%) scale(${scale})`;
      el.style.opacity = String(0.25 + depth * 0.75);
      el.style.zIndex = String(Math.round(depth * 100));
      el.style.filter = depth < 0.35 ? "blur(1px)" : "none";
    });
  });

  return (
    <div
      ref={wrap}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto aspect-square w-full max-w-[560px] select-none"
      aria-label="Skills"
      role="list"
    >
      <div aria-hidden className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.18),transparent_65%)] blur-2xl" />
      {tags.map((t, i) => (
        <span
          key={t}
          role="listitem"
          ref={(el) => {
            items.current[i] = el;
          }}
          className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/40 px-3 py-1 text-sm font-semibold text-pink-200 shadow-[0_0_20px_rgba(236,72,153,0.25)] will-change-transform md:text-base"
        >
          {t}
        </span>
      ))}
    </div>
  );
}
