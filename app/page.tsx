"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaLinkedin, FaFileDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function Home() {
  return (
    <main className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image Setup */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: "url('/profile-bg.jpg')" }} 
      />

      {/* Animated Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="z-10 text-center flex flex-col items-center gap-6"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-xl">
          Akshit Bahl
        </h1>
        <h2 className="text-xl md:text-3xl font-medium text-gray-300 drop-shadow-md">
          Software Developer
        </h2>

        {/* Buttons and Links */}
        <div className="flex items-center gap-6 mt-6">
          <Link href="/Akshit_Bahl_CV.pdf" target="_blank" download>
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 transform">
              <FaFileDownload /> Download CV
            </button>
          </Link>
          
          <Link href="https://linkedin.com/in/akshit-bahl" target="_blank" className="text-white hover:text-[#0a66c2] transition duration-300 text-4xl hover:-translate-y-1 transform shadow-sm">
            <FaLinkedin />
          </Link>
          
          <Link href="https://leetcode.com/AkshitBahl" target="_blank" className="text-white hover:text-[#ffa116] transition duration-300 text-4xl hover:-translate-y-1 transform shadow-sm">
            <SiLeetcode />
          </Link>
        </div>
      </motion.div>
    </main>
  );
}