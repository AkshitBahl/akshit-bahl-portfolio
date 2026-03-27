"use client";

import { motion, Variants } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Link from "next/link";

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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen text-white py-24 px-8 md:px-24">
      <div className="max-w-6xl mx-auto">
        <motion.h1 
          className="text-5xl md:text-6xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 drop-shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Projects
        </motion.h1>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                boxShadow: "0px 20px 30px rgba(0, 255, 255, 0.15)"
              }}
              // UPDATED: Glassmorphism container classes applied here
              className="relative overflow-hidden bg-black/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col h-full shadow-xl transition-all duration-300 hover:border-white/20 hover:bg-black/50"
            >
              <h2 className="text-2xl font-bold mb-4 text-white">{project.title}</h2>
              <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech, i) => (
                  // UPDATED: Glassmorphism pill classes applied here
                  <span key={i} className="bg-white/10 backdrop-blur-sm border border-white/5 text-cyan-300 text-xs px-3 py-1 rounded-full shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>

              <Link href={project.link} target="_blank" className="mt-auto inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors w-max">
                {project.icon}
                <span className="font-medium">{project.linkText}</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}