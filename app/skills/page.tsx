"use client";

import { motion } from "framer-motion";
import SplitText from "../../components/motion/SplitText";
import TiltCard from "../../components/motion/TiltCard";
import TagSphere from "../../components/motion/TagSphere";
import Parallax from "../../components/motion/Parallax";
import { Reveal } from "../../components/motion/Reveal";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["JAVA", "C", "C++", "Python", "TypeScript", "OOPS (JAVA)"], // 
    },
    {
      title: "Libraries & Tools",
      skills: ["NextJS", "ReactJS", "NodeJS", "Django", "SpringBoot", "AI/ML", "Deep Learning", "Git", "Docker", "Kubernetes"], // 
    },
    {
      title: "Cloud & Databases",
      skills: ["AWS Cloud", "Firebase", "MongoDB", "mySQL", "PostgreSQL"], // 
    },
    {
      title: "Misc. Software & OS",
      skills: ["Windows", "Linux", "MacOS", "MATLAB", "Wireshark", "Nmap", "Notion", "Slack", "Canva", "Figma"], // 
    }
  ];

  const allSkills = Array.from(new Set(skillCategories.flatMap((c) => c.skills)));

  return (
    <main className="min-h-screen px-8 py-24 text-white md:px-24">
      <div className="mx-auto max-w-6xl">
        <SplitText
          text="Technical Skills"
          gradient="#c084fc, #ec4899"
          className="mb-8 text-center text-5xl font-extrabold drop-shadow-lg md:text-6xl"
        />

        {/* Rotating 3D cloud of every skill */}
        <Reveal from="zoom" className="mb-20">
          <TagSphere tags={allSkills} />
          <p className="mt-2 text-center text-sm text-gray-500">Move your cursor over the sphere to spin it.</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Parallax key={index} distance={index % 2 ? 70 : 20} className="h-full">
              <Reveal from={index % 2 ? "right" : "left"} delay={(index % 2) * 0.1} className="h-full">
                <TiltCard glow="rgba(236,72,153,0.18)">
                  <h2 className="mb-6 border-b border-gray-700 pb-4 text-2xl font-bold text-white">{category.title}</h2>

                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.4, rotateX: -90 }}
                        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 240, damping: 16, delay: 0.2 + i * 0.04 }}
                        whileHover={{ y: -4, scale: 1.08 }}
                        className="cursor-default rounded-lg border border-white/5 bg-white/10 px-4 py-2 text-sm font-medium text-pink-300 backdrop-blur-sm transition-colors hover:bg-pink-900 hover:text-white md:text-base"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </TiltCard>
              </Reveal>
            </Parallax>
          ))}
        </div>
      </div>
    </main>
  );
}
