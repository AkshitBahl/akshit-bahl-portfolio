"use client";

import { motion, Variants } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
  };
  
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen text-white py-24 px-8 md:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          className="text-5xl md:text-6xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 drop-shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Work Experience
        </motion.h1>

        <motion.div 
          className="flex flex-col gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                boxShadow: "0px 15px 25px rgba(245, 158, 11, 0.15)"
              }}
              className="bg-black/10 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 shadow-lg transition-colors hover:border-amber-500/50"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 border-b border-gray-700 pb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                    <FaBriefcase className="text-amber-500" />
                    {exp.role}
                  </h2>
                  <h3 className="text-xl text-gray-300 font-medium">
                    {exp.company}
                  </h3>
                </div>
                
                <div className="mt-4 md:mt-0 text-sm text-gray-400 flex flex-col gap-2">
                  {/* Conditionally rendering date and location so empty fields don't show blank icons */}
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
              </div>

              <ul className="list-disc list-inside text-gray-300 space-y-3 leading-relaxed">
                {exp.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}