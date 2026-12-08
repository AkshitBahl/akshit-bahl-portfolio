"use client";

import { motion } from "framer-motion";
import { FaTrophy, FaCertificate, FaMedal } from "react-icons/fa";
import SplitText from "../../components/motion/SplitText";
import Parallax from "../../components/motion/Parallax";
import { RevealItem, Stagger } from "../../components/motion/Reveal";

const card =
  "group relative overflow-hidden rounded-r-2xl border-l-4 border-yellow-500 bg-black/10 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default hover:translate-x-2 hover:bg-gray-800 hover:shadow-[0_15px_40px_-10px_rgba(234,179,8,0.35)]";

/** Diagonal light that sweeps across a card on hover. */
function Shine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-yellow-200/15 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
    />
  );
}

export default function Achievements() {
  const certifications = [
    { title: "AWS SAA-C03 Solutions Architect Associate", issuer: "Amazon Web Services" },
    { title: "AI/ML with Python", issuer: "In collaboration with Google" },
    { title: "SQL for Data Science", issuer: "VIT University, Vellore" }
  ];

  const achievements = [
    { 
      title: "Coding & Debating Excellence", 
      description: "Secured 2nd place in an inter-school coding competition and won a debating challenge in high school." 
    },
    { 
      title: "Academic Excellence", 
      description: "Awarded school scholarships in high school for excellent grades." 
    }
  ];

  return (
    <main className="min-h-screen px-8 py-24 text-white md:px-24">
      <div className="mx-auto max-w-5xl">
        <SplitText
          text="Achievements & Certifications"
          gradient="#facc15, #ca8a04"
          className="mb-16 text-center text-5xl font-extrabold drop-shadow-lg md:text-6xl"
          stagger={0.025}
        />

        {/* Floating trophy */}
        <Parallax distance={50} className="mb-16 flex justify-center">
          <motion.div
            initial={{ rotateY: -540, scale: 0, opacity: 0 }}
            animate={{ rotateY: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 40, damping: 12, delay: 0.4 }}
            style={{ transformPerspective: 800 }}
          >
            <motion.div
              animate={{ y: [0, -14, 0], rotateZ: [-3, 3, -3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-7xl text-yellow-400 drop-shadow-[0_0_30px_rgba(234,179,8,0.6)]"
            >
              <FaTrophy />
            </motion.div>
          </motion.div>
        </Parallax>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Certifications Section */}
          <Parallax distance={20}>
            <Stagger className="space-y-6" stagger={0.15} delay={0.3}>
              <RevealItem from="down">
                <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold text-gray-200">
                  <FaCertificate className="animate-[spin_8s_linear_infinite] text-yellow-500" /> Certifications
                </h2>
              </RevealItem>
              {certifications.map((cert, index) => (
                <RevealItem key={index} from="left">
                  <div className={card}>
                    <Shine />
                    <h3 className="text-xl font-bold text-white">{cert.title}</h3>
                    <p className="mt-2 text-gray-400">{cert.issuer}</p>
                  </div>
                </RevealItem>
              ))}
            </Stagger>
          </Parallax>

          {/* Achievements Section */}
          <Parallax distance={70}>
            <Stagger className="space-y-6" stagger={0.15} delay={0.45}>
              <RevealItem from="down">
                <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold text-gray-200">
                  <FaTrophy className="text-yellow-500" /> Awards
                </h2>
              </RevealItem>
              {achievements.map((achieve, index) => (
                <RevealItem key={index} from="flip">
                  <div className={card}>
                    <Shine />
                    <h3 className="flex items-center gap-2 text-xl font-bold text-white">
                      <FaMedal className="text-sm text-yellow-400 transition-transform duration-500 group-hover:rotate-[360deg]" /> {achieve.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-gray-400">{achieve.description}</p>
                  </div>
                </RevealItem>
              ))}
            </Stagger>
          </Parallax>
        </div>
      </div>
    </main>
  );
}
