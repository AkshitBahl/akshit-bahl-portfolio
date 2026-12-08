"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaLinkedin, FaFileDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import ScrollSection from "../components/ScrollSection";
import SpotlightCard from "../components/SpotlightCard";
import SplitText from "../components/motion/SplitText";
import ScrollWords from "../components/motion/ScrollWords";
import Marquee from "../components/motion/Marquee";
import Magnetic from "../components/motion/Magnetic";
import Parallax from "../components/motion/Parallax";
import { Reveal, RevealItem, Stagger } from "../components/motion/Reveal";
import { useMotionIntensity, usePrefersReducedMotion, useScrollOpacity } from "../components/motion/hooks";

const ABOUT_TEXT =
  "Hello! I am Akshit Bahl, a Software Developer currently pursuing my MSc. in Applied Computer Science at Vrije Universiteit Brussels. My journey bridges academia and industry. I am currently working at BrightByDesign in Brussels, where I focus on developing AI-driven web applications and integrating complex APIs using technologies like Next.js and Machine Learning. Previously, I earned my B.Tech in IT from VIT University. During that time, I gained valuable experience as a Full-Stack Developer creating impactful solutions, such as a VR product built with ReactJS to assist children with Autism Spectrum Disorder (ASD). I am passionate about creating seamless, user-centric applications and constantly exploring the intersection of modern web technologies and artificial intelligence.";

// Data for the 3D rotating carousel
const carouselCards = [
  { title: "HealthBuddy", subtitle: "AI Healthcare", icon: "🩺", gradient: "from-emerald-500/30 to-teal-900/40" },
  { title: "Tripperoma AI", subtitle: "Smart Itineraries", icon: "✈️", gradient: "from-blue-500/30 to-cyan-900/40" },
  { title: "Next.JS", subtitle: "Web Architecture", icon: "⚛️", gradient: "from-purple-500/30 to-pink-900/40" },
  { title: "Languages", subtitle: "English • Dutch • French", icon: "🌍", gradient: "from-amber-500/30 to-orange-900/40" },
  { title: "Software Dev", subtitle: "Full-Stack & ML", icon: "💻", gradient: "from-rose-500/30 to-red-900/40" },
  { title: "Belgium", subtitle: "Brussels", icon: "📍", gradient: "from-indigo-500/30 to-blue-900/40" },
];

const pill =
  "bg-white/10 backdrop-blur-sm border border-white/5 text-xs px-3 py-1 rounded-full shadow-sm inline-block transition-transform duration-300 hover:-translate-y-1 hover:scale-110";

function SkillPills({ skills }: { skills: string[] }) {
  return (
    <Stagger className="flex flex-wrap gap-2" stagger={0.05}>
      {skills.map((skill) => (
        <RevealItem key={skill} from="zoom">
          <span className={`${pill} text-pink-300`}>{skill}</span>
        </RevealItem>
      ))}
    </Stagger>
  );
}

function SeeMore({ href, label, hover }: { href: string; label: string; hover: string }) {
  return (
    <Reveal from="up" className="mt-12 flex justify-center">
      <Magnetic>
        <Link
          href={href}
          className={`group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-bold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/10 ${hover}`}
        >
          {label}
          <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </Magnetic>
    </Reveal>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const k = useMotionIntensity();
  const reduced = usePrefersReducedMotion();

  // --- Mouse-driven 3D tilt for the hero ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 120, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 120, damping: 20 });
  const tiltX = useTransform(mouseYSpring, [-0.5, 0.5], [12 * k, -12 * k]);
  const tiltY = useTransform(mouseXSpring, [-0.5, 0.5], [-14 * k, 14 * k]);
  const textX = useTransform(mouseXSpring, [-0.5, 0.5], [-18 * k, 18 * k]);
  const textY = useTransform(mouseYSpring, [-0.5, 0.5], [-10 * k, 10 * k]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  // --- Scroll-linked hero depth: layers leave at different speeds ---
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const textLift = useTransform(heroP, [0, 1], [0, -220 * k]);
  const textTip = useTransform(heroP, [0, 1], [0, 30 * k]);
  const textFade = useScrollOpacity(heroP, [0, 0.75], [1, 0]);
  const carouselDrop = useTransform(heroP, [0, 1], [0, 260 * k]);
  const carouselScale = useTransform(heroP, [0, 1], [1, 1 - 0.35 * k]);
  const orbA = useTransform(heroP, [0, 1], [0, 300 * k]);
  const orbB = useTransform(heroP, [0, 1], [0, -200 * k]);
  const gridShift = useTransform(heroP, [0, 1], [0, 400 * k]);
  const gridBg = useMotionTemplate`0px ${gridShift}px`;
  const cueFade = useScrollOpacity(heroP, [0, 0.15], [1, 0]);

  // --- Carousel: steady spin, plus a push from scrolling ---
  const { scrollY } = useScroll();
  const spin = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (!reduced) spin.set((spin.get() + delta * 0.0144) % 360); // ~25s per turn, as before
  });
  const carouselRotate = useTransform([spin, scrollY], ([s, sy]: number[]) => s + sy * 0.12 * k);

  return (
    <main className="relative w-full overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section
        id="home"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative flex min-h-screen items-center justify-center overflow-hidden pb-32 pt-20 [perspective:1200px]"
      >
        {/* Glowing orbs, each on its own parallax layer */}
        <motion.div style={{ y: orbA }} className="pointer-events-none absolute left-1/4 top-1/4 z-0">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2], x: [0, 50, -50, 0], y: [0, -50, 50, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="h-72 w-72 rounded-full bg-emerald-500 mix-blend-screen blur-[120px] filter"
          />
        </motion.div>
        <motion.div style={{ y: orbB }} className="pointer-events-none absolute bottom-1/3 right-1/4 z-0">
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2], x: [0, -60, 40, 0], y: [0, 60, -40, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="h-96 w-96 rounded-full bg-blue-600 mix-blend-screen blur-[150px] filter"
          />
        </motion.div>

        {/* Perspective grid floor that rolls toward you as you scroll */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[45vh] [perspective:600px]">
          <motion.div
            style={{ backgroundPosition: gridBg }}
            className="absolute inset-x-[-50%] bottom-[-10%] h-[200%] origin-bottom [transform:rotateX(70deg)] bg-[linear-gradient(rgba(34,211,238,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.25)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:linear-gradient(to_top,black_20%,transparent_75%)]"
          />
        </div>

        {/* --- SPLIT LAYOUT CONTAINER --- */}
        <div className="z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-8 md:px-12 lg:grid-cols-2">
          {/* LEFT COLUMN: Text & CTAs */}
          <motion.div
            style={{ y: textLift, rotateX: textTip, opacity: textFade, transformOrigin: "50% 100%" }}
            className="flex flex-col items-start gap-6 text-left"
          >
            <motion.div style={{ x: textX, y: textY }} className="flex flex-col items-start gap-6">
              {/* Profile photo with a spinning light ring */}
              <motion.div
                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.1 }}
                className="relative mb-2 h-24 w-24"
              >
                <div className="absolute -inset-1 animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#34d399,#22d3ee,#a855f7,#34d399)] opacity-80 blur-[2px]" />
                <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-black/60 bg-black shadow-xl">
                  <Image
                    src="/akshit-photo.jpg"
                    alt="Akshit Bahl"
                    fill
                    sizes="96px"
                    loading="eager"
                    fetchPriority="high"
                    className="origin-[50%_34%] scale-[2.2] object-cover object-[50%_0%]"
                  />
                </div>
              </motion.div>

              <SplitText
                text="Akshit Bahl"
                gradient="#34d399, #22d3ee, #a855f7"
                className="text-6xl font-extrabold tracking-tight drop-shadow-xl md:text-8xl"
                delay={0.25}
                stagger={0.06}
              />

              <motion.h2
                initial={{ opacity: 0, y: 20, rotateX: -40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 1, delay: 0.9 }}
                className="max-w-lg text-xl font-medium leading-relaxed tracking-wide text-gray-300 drop-shadow-md md:text-2xl"
              >
                Software Developer shaping modern AI-driven web applications and scalable architectures.
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="mt-4 flex items-center gap-6"
              >
                <Magnetic>
                  <a
                    href="/Akshit_Bahl_CV.pdf"
                    target="_blank"
                    rel="noopener"
                    download
                    className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 hover:scale-105 hover:bg-white/20"
                  >
                    <FaFileDownload /> Download CV
                  </a>
                </Magnetic>
                <Magnetic strength={0.5}>
                  <Link
                    href="https://linkedin.com"
                    target="_blank"
                    aria-label="LinkedIn"
                    className="block text-4xl text-gray-300 transition-all duration-300 hover:scale-110 hover:text-[#0a66c2]"
                  >
                    <FaLinkedin />
                  </Link>
                </Magnetic>
                <Magnetic strength={0.5}>
                  <Link
                    href="https://leetcode.com"
                    target="_blank"
                    aria-label="LeetCode"
                    className="block text-4xl text-gray-300 transition-all duration-300 hover:scale-110 hover:text-[#ffa116]"
                  >
                    <SiLeetcode />
                  </Link>
                </Magnetic>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: 3D Rotating Carousel */}
          <motion.div
            style={{ y: carouselDrop, scale: carouselScale }}
            className="relative hidden h-[600px] w-full items-center justify-center [perspective:1000px] lg:flex"
          >
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.4, rotateX: 60 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                transition={{ type: "spring", stiffness: 50, damping: 14, delay: 0.4 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div style={{ rotateY: carouselRotate, transformStyle: "preserve-3d" }} className="relative h-80 w-50">
                  {carouselCards.map((card, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/20 bg-black/40 bg-gradient-to-br ${card.gradient} p-6 text-center shadow-[0_0_30px_rgba(0,0,0,0.5)]`}
                      style={{
                        transformOrigin: "bottom center",
                        transform: `rotateY(${index * 60}deg) translateZ(300px) rotateX(10deg) rotateZ(7deg)`,
                      }}
                    >
                      <span className="mb-6 text-6xl drop-shadow-md">{card.icon}</span>
                      <h3 className="mb-2 text-2xl font-extrabold tracking-tight text-white">{card.title}</h3>
                      <p className="text-sm font-medium text-gray-300">{card.subtitle}</p>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href="#about"
          style={{ opacity: cueFade }}
          aria-label="Scroll to About"
          className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-gray-400"
        >
          <span className="flex h-10 w-6 justify-center rounded-full border border-white/30 pt-2">
            <motion.span
              animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1 rounded-full bg-white/80"
            />
          </span>
          Scroll
        </motion.a>
      </section>

      <Marquee
        rows={[
          ["Software Developer", "AI / ML", "Next.js", "Full-Stack", "Cloud"],
          ["Brussels", "React", "Python", "TypeScript", "Docker", "AWS"],
        ]}
      />

      {/* --- ABOUT SECTION --- */}
      <ScrollSection id="about">
        <SplitText
          as="h2"
          inView
          text="About Me"
          gradient="#60a5fa, #a855f7"
          className="mb-10 text-5xl font-extrabold"
        />
        <ScrollWords text={ABOUT_TEXT} className="text-2xl leading-relaxed text-gray-300" />

        {/* Action Buttons */}
        <Stagger className="mt-12 flex flex-wrap justify-start gap-6" stagger={0.15}>
          <RevealItem from="left">
            <Magnetic>
              <Link
                href="/about"
                className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-bold text-white shadow-[0_0_20px_rgba(59,130,246,0.1)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-blue-500/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
              >
                Read Full Story
                <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>
          </RevealItem>
          <RevealItem from="right">
            <Magnetic>
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-full border border-rose-400/50 bg-gradient-to-r from-red-500/80 to-rose-600/80 px-8 py-4 font-bold text-white shadow-[0_0_20px_rgba(225,29,72,0.3)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:from-red-500 hover:to-rose-600 hover:shadow-[0_0_30px_rgba(225,29,72,0.5)]"
              >
                Get In Touch
                <span className="text-xl">✉️</span>
              </Link>
            </Magnetic>
          </RevealItem>
        </Stagger>
      </ScrollSection>

      {/* --- EXPERIENCE SECTION --- */}
      <ScrollSection id="experience">
        <SplitText
          as="h2"
          inView
          text="Experience"
          gradient="#fbbf24, #f97316"
          className="mb-10 text-5xl font-extrabold"
        />

        <div className="flex flex-col gap-8">
          <Reveal from="left">
            <SpotlightCard>
              <div className="mb-4 flex flex-col justify-between md:flex-row">
                <div>
                  <h3 className="text-2xl font-bold text-white">Software Developer</h3>
                  <p className="text-xl font-medium text-amber-400">BrightByDesign</p>
                </div>
                <div className="mt-2 text-gray-400 md:mt-0 md:text-right">
                  <p>October 15, 2025 - Current </p>
                  <p>Brussels, Belgium </p>
                </div>
              </div>
              <ul className="list-inside list-disc space-y-2 text-gray-300">
                <li>Worked with Belgian colleagues to develop an Al-driven web application.</li>
                <li>Worked with AI/ML, Deep Learning, Next.js and other Cloud Services.</li>
              </ul>
            </SpotlightCard>
          </Reveal>

          <Reveal from="right">
            <SpotlightCard>
              <div className="mb-4 flex flex-col justify-between md:flex-row">
                <div>
                  <h3 className="text-2xl font-bold text-white">Full-Stack Developer </h3>
                  <p className="text-xl font-medium text-amber-400">Halara by VIFR Tech </p>
                </div>
                <div className="mt-2 text-gray-400 md:mt-0 md:text-right">
                  <p>June 20, 2023 - December 10, 2023</p>
                  <p>Chennai, India </p>
                </div>
              </div>
              <ul className="list-inside list-disc space-y-2 text-gray-300">
                <li>A VR product to help children with ASD(Autism Spectrum Disorder) with ReactJS and Firebase.</li>
                <li>Managed real-time device communication, API integration, and embedded multi-page functionality.</li>
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>

        <SeeMore
          href="/experience"
          label="See Full Experience"
          hover="shadow-[0_0_20px_rgba(245,158,11,0.1)] hover:border-amber-400/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]"
        />
      </ScrollSection>

      {/* --- SKILLS SECTION --- */}
      <ScrollSection id="skills">
        <SplitText as="h2" inView text="Skills" gradient="#c084fc, #ec4899" className="mb-10 text-5xl font-extrabold" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            { title: "Programming ", skills: ["JAVA", "C", "C++", "Python", "TypeScript", "OOPS"], d: 40 },
            { title: "Libraries & Tools", skills: ["NextJS", "ReactJS", "NodeJS", "Django", "Docker", "Kubernetes"], d: -30 },
            { title: "Cloud & DBs", skills: ["AWS Cloud", "Firebase", "MongoDB", "PostgreSQL", "MySQL"], d: 60 },
          ].map((group, i) => (
            <Parallax key={group.title} distance={group.d}>
              <Reveal from="flip" delay={i * 0.12} className="h-full">
                <SpotlightCard>
                  <h3 className="mb-6 border-b border-white/10 pb-4 text-2xl font-bold text-white">{group.title}</h3>
                  <SkillPills skills={group.skills} />
                </SpotlightCard>
              </Reveal>
            </Parallax>
          ))}
        </div>

        <SeeMore
          href="/skills"
          label="See All Skills"
          hover="shadow-[0_0_20px_rgba(236,72,153,0.1)] hover:border-pink-400/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]"
        />
      </ScrollSection>

      {/* --- PROJECTS SECTION --- */}
      <ScrollSection id="projects">
        <SplitText as="h2" inView text="Projects" gradient="#34d399, #06b6d4" className="mb-10 text-5xl font-extrabold" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Reveal from="left" className="h-full">
            <SpotlightCard>
              <h3 className="mb-4 text-2xl font-bold text-white">HealthBuddy</h3>
              <p className="mb-6 flex-grow text-gray-400">An AI-powered all-in-one healthcare platform offering accurate diagnosis and prescriptions.</p>
              <div className="flex flex-wrap gap-2">
                <span className={`${pill} text-cyan-300`}>Django</span>
                <span className={`${pill} text-cyan-300`}>Machine Learning</span>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal from="right" delay={0.1} className="h-full">
            <SpotlightCard>
              <h3 className="mb-4 text-2xl font-bold text-white">PayGuard Plus</h3>
              <p className="mb-6 flex-grow text-gray-400">An ML-based fraud detection system for online payments, using feature-engineered datasets to identify risks and send alerts.</p>
              <div className="flex flex-wrap gap-2">
                <span className={`${pill} text-cyan-300`}>TensorFlow</span>
                <span className={`${pill} text-cyan-300`}>Flask</span>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        <SeeMore
          href="/projects"
          label="See More Projects"
          hover="shadow-[0_0_20px_rgba(52,211,153,0.1)] hover:border-emerald-400/50 hover:shadow-[0_0_30px_rgba(52,211,153,0.3)]"
        />
      </ScrollSection>
    </main>
  );
}
