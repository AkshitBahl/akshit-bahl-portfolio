"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import SplitText from "../../components/motion/SplitText";
import TiltCard from "../../components/motion/TiltCard";
import { Reveal } from "../../components/motion/Reveal";
import { useMotionIntensity } from "../../components/motion/hooks";

export default function Experience() {
  const experiences = [
    {
      role: "Software Developer",
      company: "BrightByDesign",
      location: "Brussels, Belgium",
      date: "October 15, 2025 - Current",
      responsibilities: [
        "Worked with Belgian colleagues to develop an Al-driven web application, integrating APIs along with testing features and deployment.",
        "Worked with AI/ML, Deep Learning, Next.js and other Cloud Services."
      ]
    },
    {
      role: "Full-Stack Developer",
      company: "Halara by VIFR Tech.",
      location: "Chennai, India",
      date: "June 20, 2023 - December 10, 2023",
      responsibilities: [
        "Developed a VR product to help children with ASD (Autism Spectrum Disorder) with ReactJS and Firebase.",
        "Managed real-time device communication, API integration, and embedded multi-page functionality in a single page."
      ]
    },
    {
      role: "Back-End Developer",
      company: "Jurident by VALSCO Tech. Pvt. Ltd.",
      location: "VIT, Vellore, India",
      date: "July 1, 2023 - September 30, 2023",
      responsibilities: [
        "Built legalized solutions for court cases running offline.",
        "Worked to set up a reliable Database and integrate APIs into their website."
      ]
    },
    {
      role: "Technical Head",
      company: "Vicuna Kouture",
      location: "", // Add your location here if needed
      date: "", // Add your timeline here if needed
      responsibilities: [
        "Worked with AI and AR based tech to build and integrate advanced digital experiences."
      ]
    }
  ];

  const timelineRef = useRef<HTMLDivElement>(null);
  const k = useMotionIntensity();
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 0.7", "end 0.6"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const glowY = useTransform(drawn, [0, 1], ["0%", "100%"]);

  return (
    <main className="min-h-screen px-6 py-24 text-white md:px-24">
      <div className="mx-auto max-w-5xl">
        <SplitText
          text="Work Experience"
          gradient="#fbbf24, #f97316"
          className="mb-20 text-center text-5xl font-extrabold drop-shadow-lg md:text-6xl"
        />

        <div ref={timelineRef} className="relative">
          {/* Timeline spine: draws itself as you scroll */}
          <div aria-hidden className="absolute bottom-0 left-4 top-0 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY: k ? drawn : 1 }}
            className="absolute bottom-0 left-4 top-0 w-[2px] origin-top bg-gradient-to-b from-amber-400 via-orange-500 to-rose-500 shadow-[0_0_14px_rgba(245,158,11,0.8)] md:left-1/2 md:-translate-x-1/2"
          />
          {k > 0 && (
            <motion.div
              aria-hidden
              style={{ top: glowY }}
              className="absolute left-4 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_25px_8px_rgba(245,158,11,0.6)] md:left-1/2"
            />
          )}

          <div className="flex flex-col gap-16">
            {experiences.map((exp, index) => {
              const right = index % 2 === 1;
              return (
                <div key={index} className={`relative flex pl-12 md:pl-0 ${right ? "md:justify-end" : "md:justify-start"}`}>
                  {/* Node on the spine */}
                  <motion.span
                    aria-hidden
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="absolute left-4 top-10 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-amber-400 bg-black md:left-1/2"
                  >
                    <span className="h-2.5 w-2.5 animate-ping rounded-full bg-amber-400" />
                  </motion.span>

                  <Reveal from={right ? "right" : "left"} className="w-full md:w-[calc(50%-3rem)]">
                    <TiltCard glow="rgba(245,158,11,0.18)">
                      <div className="mb-6 flex flex-col border-b border-gray-700 pb-6 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h2 className="mb-2 flex items-center gap-3 text-2xl font-bold text-white">
                            <FaBriefcase className="text-amber-500" />
                            {exp.role}
                          </h2>
                          <h3 className="text-xl font-medium text-gray-300">{exp.company}</h3>
                        </div>
                      </div>
                      {(exp.date || exp.location) && (
                        <div className="-mt-2 mb-6 flex flex-col gap-2 text-sm text-gray-400">
                          {exp.date && (
                            <span className="flex items-center gap-2">
                              <FaCalendarAlt className="text-amber-500" />
                              {exp.date}
                            </span>
                          )}
                          {exp.location && (
                            <span className="flex items-center gap-2">
                              <FaMapMarkerAlt className="text-amber-500" />
                              {exp.location}
                            </span>
                          )}
                        </div>
                      )}
                      <ul className="list-inside list-disc space-y-3 leading-relaxed text-gray-300">
                        {exp.responsibilities.map((item, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.12 }}
                          >
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </TiltCard>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
