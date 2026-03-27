"use client";

import { motion, useMotionValue, useTransform, useSpring, useScroll } from "framer-motion";
import Link from "next/link";
import { FaLinkedin, FaFileDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import ScrollSection from "../components/ScrollSection";
import SpotlightCard from "../components/SpotlightCard";

export default function Home() {
  // --- Existing 3D Tilt Logic ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["45deg", "-45deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-45deg", "45deg"]);

  // --- NEW: Scroll Parallax Logic ---
  const { scrollY } = useScroll();
  // As the user scrolls down 800px, move the box down 400px (half-speed parallax)
  const yParallax = useTransform(scrollY, [0, 800], [0, 450]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // ... (keep your existing handleHeroMouseMove code here)
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.2;
    const yPct = mouseY / rect.height - 0.2;
    x.set(xPct);
    y.set(yPct);
  };

  // NEW: Data for your 3D rotating carousel
  const carouselCards = [
    { title: "HealthBuddy", subtitle: "AI Healthcare", icon: "🩺", gradient: "from-emerald-500/30 to-teal-900/40" },
    { title: "Tripperoma AI", subtitle: "Smart Itineraries", icon: "✈️", gradient: "from-blue-500/30 to-cyan-900/40" },
    { title: "Next.JS", subtitle: "Web Architecture", icon: "⚛️", gradient: "from-purple-500/30 to-pink-900/40" },
    { title: "Languages", subtitle: "English • Dutch • French", icon: "🌍", gradient: "from-amber-500/30 to-orange-900/40" },
    { title: "Software Dev", subtitle: "Full-Stack & ML", icon: "💻", gradient: "from-rose-500/30 to-red-900/40" },
    { title: "Belgium", subtitle: "Brussels", icon: "📍", gradient: "from-indigo-500/30 to-blue-900/40" },
  ];

  return (
    <main className="relative w-full overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section 
        id="home"
        // Added perspective to the parent to enable 3D depth
        className="relative min-h-screen flex items-center justify-center overflow-hidden perspective-[1200px] pt-20 pb-32"
      >
        {/* --- Background Glowing Orbs (Kept from previous) --- */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2], x: [0, 50, -50, 0], y: [0, -50, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-500 rounded-full mix-blend-screen filter blur-[120px] z-0 pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2], x: [0, -60, 40, 0], y: [0, 60, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[150px] z-0 pointer-events-none"
        />

        {/* --- SPLIT LAYOUT CONTAINER --- */}
        <div className="max-w-7xl mx-auto px-8 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
          
          {/* LEFT COLUMN: Text & CTAs */}
          <div className="flex flex-col items-start text-left gap-6">
            
            {/* Optional Profile Image Circle (like the reference) */}
            <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 p-1 mb-2 shadow-xl overflow-hidden flex items-center justify-center">
               <span className="text-4xl">👨‍💻</span>
               {/* Replace the span above with an <img src="/your-face.jpg" className="rounded-full w-full h-full object-cover" /> later! */}
            </div>

            <motion.h1 
              style={{ backgroundSize: "200% 200%" }} 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 drop-shadow-xl"
            >
              Akshit Bahl
            </motion.h1>

            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xl md:text-2xl font-medium text-gray-300 drop-shadow-md tracking-wide max-w-lg leading-relaxed"
            >
              Software Developer shaping modern AI-driven web applications and scalable architectures.
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-6 mt-4"
            >
              <Link href="/Akshit_Bahl_CV.pdf" target="_blank" download>
                <button className="flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  <FaFileDownload /> Download CV
                </button>
              </Link>
              <Link href="https://linkedin.com" target="_blank" className="text-gray-300 hover:text-[#0a66c2] hover:scale-110 transition-all duration-300 text-4xl">
                <FaLinkedin />
              </Link>
              <Link href="https://leetcode.com" target="_blank" className="text-gray-300 hover:text-[#ffa116] hover:scale-110 transition-all duration-300 text-4xl">
                <SiLeetcode />
              </Link>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: 3D Rotating Carousel */}
          <div className="hidden lg:flex relative h-[600px] w-full items-center justify-center perspective-[1000px]">
            <motion.div
              // This spins the entire cylinder 360 degrees endlessly
              animate={{ rotateY: [0, 360] }} 
              transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 0.5 }}
              className="relative w-50 h-80"
              style={{ transformStyle: "preserve-3d" }}
            >
              {carouselCards.map((card, index) => {
                const rotateY = index * 60;
                return (
                  <div
                    key={index}
                    className={`absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/20 bg-black/40 backdrop-blur-sm bg-gradient-to-br ${card.gradient} shadow-[0_0_30px_rgba(0,0,0,0.5)] p-6 text-center`}
                    style={{
                      // 1. Anchors the tilt to the bottom center (the "stem" of the bouquet)
                      transformOrigin: "bottom center",
                      // 2. rotateY creates the circle
                      // 3. translateZ pushes them outward (reduced slightly to 240px for better overlapping)
                      // 4. rotateX(15deg) flares them out like a flower
                      // 5. rotateZ(-8deg) gives that slanted playing-card twist
                      transform: `rotateY(${rotateY}deg) translateZ(300px) rotateX(10deg) rotateZ(7deg)`,
                    }}
                  >
                    <span className="text-6xl mb-6 drop-shadow-md">{card.icon}</span>
                    <h3 className="text-2xl font-extrabold text-white tracking-tight mb-2">{card.title}</h3>
                    <p className="text-gray-300 font-medium text-sm">{card.subtitle}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>






      {/* --- ABOUT SECTION --- */}
      <ScrollSection id="about">
        <h2 className="text-5xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">About Me</h2>
        <p className="text-2xl text-gray-300 leading-relaxed">
          Hello! I am Akshit Bahl, a Software Developer currently pursuing my MSc. in Applied Computer Science at Vrije Universiteit Brussels. My journey bridges academia and industry. I am currently working at BrightByDesign in Brussels, where I focus on developing AI-driven web applications and integrating complex APIs using technologies like Next.js and Machine Learning. Previously, I earned my B.Tech in IT from VIT University. During that time, I gained valuable experience as a Full-Stack Developer creating impactful solutions, such as a VR product built with ReactJS to assist children with Autism Spectrum Disorder (ASD). I am passionate about creating seamless, user-centric applications and constantly exploring the intersection of modern web technologies and artificial intelligence.
        </p>

        {/* NEW: Action Buttons Container */}
        <div className="mt-12 flex flex-wrap justify-start gap-6">
          
          {/* About Button */}
          <Link href="/about">
            <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold rounded-full hover:bg-white/10 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.1)] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] flex items-center gap-2">
              Read Full Story
              <span className="text-xl">→</span>
            </button>
          </Link>

          {/* Contact Button */}
          <Link href="/contact">
            <button className="px-8 py-4 bg-gradient-to-r from-red-500/80 to-rose-600/80 backdrop-blur-md border border-rose-400/50 text-white font-bold rounded-full hover:from-red-500 hover:to-rose-600 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_30px_rgba(225,29,72,0.5)] flex items-center gap-2">
              Get In Touch
              <span className="text-xl">✉️</span>
            </button>
          </Link>

        </div>
      </ScrollSection>




      {/* --- EXPERIENCE SECTION --- */}
      <ScrollSection id="experience">
        <h2 className="text-5xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Experience</h2>
        
        <div className="flex flex-col gap-8">
          {/* Experience 1 */}
          <SpotlightCard>
            <div className="flex flex-col md:flex-row justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white">Software Developer</h3>
                <p className="text-xl text-amber-400 font-medium">BrightByDesign</p>
              </div>
              <div className="text-gray-400 mt-2 md:mt-0 md:text-right">
                <p>October 15, 2025 - Current </p>
                <p>Brussels, Belgium </p>
              </div>
            </div>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Worked with Belgian colleagues to develop an Al-driven web application.</li>
              <li>Worked with AI/ML, Deep Learning, Next.js and other Cloud Services.</li>
            </ul>
          </SpotlightCard>

          {/* Experience 2 */}
          <SpotlightCard>
            <div className="flex flex-col md:flex-row justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white">Full-Stack Developer </h3>
                <p className="text-xl text-amber-400 font-medium">Halara by VIFR Tech </p>
              </div>
              <div className="text-gray-400 mt-2 md:mt-0 md:text-right">
                <p>June 20, 2023 - December 10, 2023</p>
                <p>Chennai, India </p>
              </div>
            </div>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>A VR product to help children with ASD(Autism Spectrum Disorder) with ReactJS and Firebase.</li>
              <li>Managed real-time device communication, API integration, and embedded multi-page functionality.</li>
            </ul>
          </SpotlightCard>
        </div>

        {/* See More Button */}
        <div className="mt-12 flex justify-center">
          <Link href="/experience">
            <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold rounded-full hover:bg-white/10 hover:border-amber-400/50 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.1)] hover:shadow-[0_0_30px_rgba(245,158,11,0.3)] flex items-center gap-2">
              See Full Experience
              <span className="text-xl">→</span>
            </button>
          </Link>
        </div>
      </ScrollSection>






      {/* --- SKILLS SECTION --- */}
      <ScrollSection id="skills">
        <h2 className="text-5xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <SpotlightCard>
            <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">Programming </h3>
            <div className="flex flex-wrap gap-2">
              {["JAVA", "C", "C++", "Python", "TypeScript", "OOPS"].map((skill) => (
                <span key={skill} className="bg-white/10 backdrop-blur-sm border border-white/5 text-pink-300 text-xs px-3 py-1 rounded-full shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard>
            <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">Libraries & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {["NextJS", "ReactJS", "NodeJS", "Django", "Docker", "Kubernetes"].map((skill) => (
                <span key={skill} className="bg-white/10 backdrop-blur-sm border border-white/5 text-pink-300 text-xs px-3 py-1 rounded-full shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard>
            <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">Cloud & DBs</h3>
            <div className="flex flex-wrap gap-2">
              {["AWS Cloud", "Firebase", "MongoDB", "PostgreSQL", "MySQL"].map((skill) => (
                <span key={skill} className="bg-white/10 backdrop-blur-sm border border-white/5 text-pink-300 text-xs px-3 py-1 rounded-full shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>

        </div>

        {/* See More Button */}
        <div className="mt-12 flex justify-center">
          <Link href="/skills">
            <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold rounded-full hover:bg-white/10 hover:border-pink-400/50 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(236,72,153,0.1)] hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] flex items-center gap-2">
              See All Skills
              <span className="text-xl">→</span>
            </button>
          </Link>
        </div>
      </ScrollSection>






      {/* --- PROJECTS SECTION --- */}
      <ScrollSection id="projects">
        <h2 className="text-5xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Project 1: HealthBuddy */}
          <SpotlightCard>
            <h3 className="text-2xl font-bold mb-4 text-white">HealthBuddy</h3>
            <p className="text-gray-400 mb-6 flex-grow">An AI-powered all-in-one healthcare platform offering accurate diagnosis and prescriptions.</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/10 backdrop-blur-sm border border-white/5 text-cyan-300 text-xs px-3 py-1 rounded-full shadow-sm">Django</span>
              <span className="bg-white/10 backdrop-blur-sm border border-white/5 text-cyan-300 text-xs px-3 py-1 rounded-full shadow-sm">Machine Learning</span>
            </div>
          </SpotlightCard>

          {/* Project 2: PayGuard Plus */}
          <SpotlightCard>
            <h3 className="text-2xl font-bold mb-4 text-white">PayGuard Plus</h3>
            <p className="text-gray-400 mb-6 flex-grow">An ML-based fraud detection system for online payments, using feature-engineered datasets to identify risks and send alerts.</p> {/*  */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/10 backdrop-blur-sm border border-white/5 text-cyan-300 text-xs px-3 py-1 rounded-full shadow-sm">TensorFlow</span> 
              <span className="bg-white/10 backdrop-blur-sm border border-white/5 text-cyan-300 text-xs px-3 py-1 rounded-full shadow-sm">Flask</span> 
            </div>
          </SpotlightCard>
          
        </div>

        {/* See More Button */}
        <div className="mt-16 flex justify-center">
          <Link href="/projects">
            <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold rounded-full hover:bg-white/10 hover:border-emerald-400/50 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(52,211,153,0.1)] hover:shadow-[0_0_30px_rgba(52,211,153,0.3)] flex items-center gap-2">
              See More Projects
              <span className="text-xl">→</span>
            </button>
          </Link>
        </div>
      </ScrollSection>






      

    </main>
  );
}