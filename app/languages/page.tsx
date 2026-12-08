"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView } from "framer-motion";
import { FaGlobeAmericas } from "react-icons/fa";
import SplitText from "../../components/motion/SplitText";
import Globe from "../../components/motion/Globe";
import TiltCard from "../../components/motion/TiltCard";
import { RevealItem, Stagger } from "../../components/motion/Reveal";

/** Counts up to the target percentage when it scrolls into view. */
function Counter({ to, delay }: { to: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 1.4,
      delay,
      ease: "easeOut",
      onUpdate: (v) => (node.textContent = `${Math.round(v)}%`),
    });
    return () => controls.stop();
  }, [inView, to, delay]);
  return <span ref={ref}>0%</span>;
}

export default function Languages() {
  // Feel free to adjust the languages and proficiency percentages!
  const languages = [
    { name: "English", proficiency: 100, level: "Native / Bilingual" },
    { name: "Hindi", proficiency: 100, level: "Native / Bilingual" },
    { name: "French", proficiency: 30, level: "Basic / Conversational" },
    { name: "Dutch", proficiency: 50, level: "Basic / Conversational" },
  ];

  return (
    <main className="min-h-screen px-8 py-24 text-white md:px-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 flex items-center justify-center gap-4">
          <motion.span
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
            className="text-5xl text-teal-400 md:text-6xl"
          >
            <FaGlobeAmericas />
          </motion.span>
          <SplitText
            text="Languages"
            gradient="#2dd4bf, #06b6d4"
            className="text-5xl font-extrabold drop-shadow-lg md:text-6xl"
            delay={0.15}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5, z: -300 }}
          animate={{ opacity: 1, scale: 1, z: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.3 }}
          className="mb-16"
        >
          <Globe />
        </motion.div>

        <TiltCard max={6} contentClassName="p-8 md:p-12" glow="rgba(45,212,191,0.15)">
          <Stagger className="space-y-8" stagger={0.18} delay={0.2}>
            {languages.map((lang, index) => (
              <RevealItem key={index} from={index % 2 ? "right" : "left"} className="w-full">
                <div className="mb-2 flex items-end justify-between">
                  <span className="text-2xl font-bold text-white">{lang.name}</span>
                  <span className="flex items-baseline gap-3 text-sm font-medium text-teal-300">
                    {lang.level}
                    <span className="tabular-nums text-white/70">
                      <Counter to={lang.proficiency} delay={0.3 + index * 0.2} />
                    </span>
                  </span>
                </div>
                {/* Progress Bar Background */}
                <div className="h-4 w-full overflow-hidden rounded-full bg-gray-800">
                  {/* Progress Bar Fill */}
                  <motion.div
                    className="relative h-4 overflow-hidden rounded-full bg-gradient-to-r from-teal-400 to-cyan-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 + index * 0.2, ease: "easeOut" }}
                  >
                    <motion.span
                      aria-hidden
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                      animate={{ x: ["-100%", "400%"] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 + index * 0.2 }}
                    />
                  </motion.div>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </TiltCard>
      </div>
    </main>
  );
}
