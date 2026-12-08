"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import SplitText from "../../components/motion/SplitText";
import TiltCard from "../../components/motion/TiltCard";
import Parallax from "../../components/motion/Parallax";
import { Reveal } from "../../components/motion/Reveal";
import { useIsDesktop } from "../../components/motion/hooks";

// Middle column drifts against the outer two for a staggered, layered grid.
const COLUMN_DRIFT = [0, 90, 30];

export default function Projects() {
  const projects = [
    {
      title: "HealthBuddy",
      description: "An AI-powered all-in-one healthcare platform offering accurate diagnosis, personalized prescriptions, disease predictor, diet-planner, remote appointment booking, and chatbot support.",
      tech: ["Django", "SQLite3", "KMeans", "RandomForest", "LightGBM"],
      link: "https://github.com/AkshitBahl/Hackovation", 
      icon: <FaGithub className="text-xl" />,
      linkText: "View Source"
    },
    {
      title: "PayGuard Plus",
      description: "An ML-based fraud detection system for online payments, using feature-engineered datasets to identify risks and send alerts.",
      tech: ["TensorFlow", "Keras", "Flask", "SQLite", "Pandas", "SKLearn"],
      link: "https://github.com/AkshitBahl/PayGuardPlus-The-Ultimate-Payments-Fraud-Detection-App",
      icon: <FaGithub className="text-xl" />,
      linkText: "View Source"
    },
    {
      title: "Tripperoma-AI",
      description: "An intelligent travel planning system that generates personalized itineraries using user constraints. It uses ML to model behavior and a scalable full-stack architecture to adapt plans dynamically.",
      tech: ["Machine Learning", "Full-Stack", "APIs"],
      link: "https://github.com/AkshitBahl/tripperoma-ai-soft-skills",
      icon: <FaExternalLinkAlt className="text-xl" />,
      linkText: "View Source"
    },
    {
      title: "GUDIYA",
      description: "A Single Page Application built to help parents raise and educate toddlers using curated online resources, with a dedicated backend and database.",
      tech: ["ReactJS", "NodeJS", "MongoDB"],
      link: "https://github.com/AkshitBahl/GUDIYA-AnOnlineToddlerHelp",
      icon: <FaGithub className="text-xl" />,
      linkText: "View Source"
    },
    {
      title: "IoT Collision Detection System",
      description: "A hardware-based system that detects vehicle collisions and automatically sends rescue signals to emergency departments using GPS and sensor data.",
      tech: ["Embedded C", "NodeMCU ESP8266", "GPS", "Relay Module"],
      link: "https://github.com/AkshitBahl/CollisionDetectionSystem",
      icon: <FaGithub className="text-xl" />,
      linkText: "View Source"
    },
    {
      title: "Online Voting System",
      description: "A desktop application designed to facilitate secure online voting, built completely using socket programming and synchronous multithreading.",
      tech: ["Python", "Socket Programming", "Multithreading"],
      link: "https://github.com/AkshitBahl/OnlineVotingSystem",
      icon: <FaGithub className="text-xl" />,
      linkText: "View Source"
    }
  ];

  const desktop = useIsDesktop();

  return (
    <main className="min-h-screen px-8 py-24 text-white md:px-24">
      <div className="mx-auto max-w-6xl">
        <SplitText
          text="My Projects"
          gradient="#60a5fa, #34d399"
          className="mb-16 text-center text-5xl font-extrabold drop-shadow-lg md:text-6xl"
        />

        <div className="grid grid-cols-1 gap-8 pb-24 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Parallax key={index} distance={desktop ? COLUMN_DRIFT[index % 3] : 0} className="h-full">
              <Reveal from={index % 2 ? "flip" : "flipX"} delay={(index % 3) * 0.12} className="h-full">
                <TiltCard glow="rgba(34,211,238,0.18)">
                  <motion.span
                    aria-hidden
                    className="absolute right-6 top-6 text-5xl font-black text-white/5"
                    initial={{ opacity: 0, scale: 2 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </motion.span>
                  <h2 className="mb-4 text-2xl font-bold text-white">{project.title}</h2>
                  <p className="mb-6 flex-grow leading-relaxed text-gray-400">{project.description}</p>

                  <div className="mb-8 flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 + i * 0.05, type: "spring", stiffness: 260, damping: 18 }}
                        className="rounded-full border border-white/5 bg-white/10 px-3 py-1 text-xs text-cyan-300 shadow-sm backdrop-blur-sm"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  <Link
                    href={project.link}
                    target="_blank"
                    className="group/link mt-auto inline-flex w-max items-center gap-2 text-gray-300 transition-colors hover:text-white"
                  >
                    <span className="transition-transform duration-300 group-hover/link:-rotate-12 group-hover/link:scale-125">
                      {project.icon}
                    </span>
                    <span className="font-medium">{project.linkText}</span>
                    <span className="translate-x-[-4px] opacity-0 transition-all duration-300 group-hover/link:translate-x-0 group-hover/link:opacity-100">→</span>
                  </Link>
                </TiltCard>
              </Reveal>
            </Parallax>
          ))}
        </div>
      </div>
    </main>
  );
}
