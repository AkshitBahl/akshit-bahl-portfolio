"use client";

import { motion } from "framer-motion";

/** Wireframe globe built from CSS 3D rings: meridians spin, latitudes stay put. */
export default function Globe({ size = 220 }: { size?: number }) {
  const meridians = [0, 30, 60, 90, 120, 150];
  const latitudes = [-60, -30, 0, 30, 60];
  return (
    <div aria-hidden className="relative mx-auto [perspective:900px]" style={{ width: size, height: size }}>
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(45,212,191,0.35),rgba(6,182,212,0.08)_55%,transparent_70%)] blur-sm" />
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d", rotateX: -18 }}
        animate={{ rotateY: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        {meridians.map((deg) => (
          <div
            key={deg}
            className="absolute inset-0 rounded-full border border-teal-300/50"
            style={{ transform: `rotateY(${deg}deg)` }}
          />
        ))}
        {latitudes.map((lat) => {
          const r = Math.cos((lat * Math.PI) / 180);
          const y = Math.sin((lat * Math.PI) / 180) * (size / 2);
          return (
            <div
              key={lat}
              className="absolute left-1/2 top-1/2 rounded-full border border-cyan-300/40"
              style={{
                width: size * r,
                height: size * r,
                transform: `translate(-50%, -50%) translateY(${y}px) rotateX(90deg)`,
              }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}
