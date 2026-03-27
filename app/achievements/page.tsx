"use client";

import { motion, Variants } from "framer-motion";
import { FaTrophy, FaCertificate, FaMedal } from "react-icons/fa";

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
      <div className="max-w-5xl mx-auto">
        <motion.h1 
          className="text-5xl md:text-6xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 drop-shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Achievements & Certifications
        </motion.h1>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Certifications Section */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6 text-gray-200 flex items-center gap-3">
              <FaCertificate className="text-yellow-500" /> Certifications
            </h2>
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ x: 10, backgroundColor: "rgba(31, 41, 55, 1)" }}
                className="bg-black/10 backdrop-blur-sm border-l-4 border-yellow-500 rounded-r-2xl p-6 shadow-lg transition-all cursor-default"
              >
                <h3 className="text-xl font-bold text-white">{cert.title}</h3>
                <p className="text-gray-400 mt-2">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>

          {/* Achievements Section */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6 text-gray-200 flex items-center gap-3">
              <FaTrophy className="text-yellow-500" /> Awards
            </h2>
            {achievements.map((achieve, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ x: 10, backgroundColor: "rgba(31, 41, 55, 1)" }}
                className="bg-black/10 backdrop-blur-sm border-l-4 border-yellow-500 rounded-r-2xl p-6 shadow-lg transition-all cursor-default"
              >
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaMedal className="text-yellow-400 text-sm" /> {achieve.title}
                </h3>
                <p className="text-gray-400 mt-2 leading-relaxed">{achieve.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}