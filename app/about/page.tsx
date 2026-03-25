"use client";

import { motion } from "framer-motion";

export default function About() {
  // Animation variants for the flowing text effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // This controls the delay between each paragraph flowing in
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <main className="min-h-screen text-white flex flex-col items-center justify-center p-8 md:p-24 overflow-hidden">
      <motion.div
        className="max-w-4xl w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className="text-5xl md:text-6xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-lg"
          variants={itemVariants}
        >
          About Me
        </motion.h1>

        <div className="space-y-8 text-lg md:text-2xl leading-relaxed text-gray-300 font-light">
          <motion.p variants={itemVariants}>
            Hello! I am Akshit Bahl, a Software Developer currently pursuing my MSc. in Applied Computer Science at Vrije Universiteit Brussels[cite: 1, 4, 13, 24].
          </motion.p>
          
          <motion.p variants={itemVariants}>
            My journey bridges academia and industry. I am currently working at BrightByDesign in Brussels, where I focus on developing AI-driven web applications and integrating complex APIs using technologies like Next.js and Machine Learning[cite: 25, 27, 28].
          </motion.p>
          
          <motion.p variants={itemVariants}>
            Previously, I earned my B.Tech in IT from VIT University[cite: 6, 15]. During that time, I gained valuable experience as a Full-Stack Developer creating impactful solutions, such as a VR product built with ReactJS to assist children with Autism Spectrum Disorder (ASD)[cite: 29, 32]. 
          </motion.p>

          <motion.p variants={itemVariants}>
            I am passionate about creating seamless, user-centric applications and constantly exploring the intersection of modern web technologies and artificial intelligence.
          </motion.p>
        </div>
      </motion.div>
    </main>
  );
}