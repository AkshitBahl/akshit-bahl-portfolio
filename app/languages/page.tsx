"use client";

import { motion, Variants } from "framer-motion";
import { FaGlobeAmericas } from "react-icons/fa";

export default function Languages() {
  // Feel free to adjust the languages and proficiency percentages!
  const languages = [
    { name: "English", proficiency: 100, level: "Native / Bilingual" },
    { name: "Hindi", proficiency: 100, level: "Native / Bilingual" },
    { name: "French", proficiency: 30, level: "Basic / Conversational" },
    { name: "Dutch", proficiency: 50, level: "Basic / Conversational" },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen text-white py-24 px-8 md:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          className="text-5xl md:text-6xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500 drop-shadow-lg flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <FaGlobeAmericas className="text-teal-400" /> Languages
        </motion.h1>

        <motion.div 
          className="bg-black/10 backdrop-blur-sm border border-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="space-y-8">
            {languages.map((lang, index) => (
              <motion.div key={index} variants={itemVariants} className="w-full">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-2xl font-bold text-white">{lang.name}</span>
                  <span className="text-sm text-teal-300 font-medium">{lang.level}</span>
                </div>
                {/* Progress Bar Background */}
                <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden">
                  {/* Progress Bar Fill */}
                  <motion.div 
                    className="bg-gradient-to-r from-teal-400 to-cyan-500 h-4 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${lang.proficiency}%` }}
                    transition={{ duration: 1.2, delay: 0.3 + (index * 0.2), ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}