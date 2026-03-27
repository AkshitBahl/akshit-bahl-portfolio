"use client";

import { motion, Variants } from "framer-motion";

export default function ScrollSection({ children, id }: { children: React.ReactNode, id: string }) {
  const scrollVariants: Variants = {
    hidden: { opacity: 0, y: 80 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      // once: false ensures it fades away when leaving the screen and triggers again when scrolling back
      viewport={{ once: false, margin: "-100px" }} 
      variants={scrollVariants}
      className="min-h-screen py-24 flex items-center justify-center relative z-10"
    >
      <div className="max-w-6xl w-full mx-auto px-8 md:px-24">
        {children}
      </div>
    </motion.section>
  );
}