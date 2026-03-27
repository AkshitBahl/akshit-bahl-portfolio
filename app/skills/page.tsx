"use client";

import { motion, Variants } from "framer-motion";

export default function Skills() {
  // Extracting and categorizing skills from your CV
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
          className="text-5xl md:text-6xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 drop-shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Technical Skills
        </motion.h1>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              // Hover effect for the "flying/floating" block
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                boxShadow: "0px 15px 25px rgba(236, 72, 153, 0.15)" // Subtle pink glow
              }}
              className="bg-black/10 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 shadow-lg transition-colors hover:border-pink-500/50"
            >
              <h2 className="text-2xl font-bold mb-6 text-white border-b border-gray-700 pb-4">
                {category.title}
              </h2>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="bg-white/10 backdrop-blur-sm border border-white/5 text-pink-300 text-sm md:text-base font-medium px-4 py-2 rounded-lg hover:bg-pink-900 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}