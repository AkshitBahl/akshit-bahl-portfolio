"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import SplitText from "../../components/motion/SplitText";
import TiltCard from "../../components/motion/TiltCard";
import Parallax from "../../components/motion/Parallax";
import { RevealItem, Stagger } from "../../components/motion/Reveal";
import { useMotionIntensity } from "../../components/motion/hooks";

const facts = [
  { label: "Studying", value: "MSc. Applied Computer Science", sub: "Vrije Universiteit Brussels" },
  { label: "Working", value: "Software Developer", sub: "BrightByDesign, Brussels" },
  { label: "Graduated", value: "B.Tech in IT", sub: "VIT University" },
];

export default function About() {
  const k = useMotionIntensity();
  const { scrollYProgress } = useScroll();
  const ringSpin = useTransform(scrollYProgress, [0, 1], [0, 220 * k]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden p-8 text-white md:p-24">
      <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        {/* 3D portrait card */}
        <Parallax distance={60} className="mx-auto w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, rotateY: -60, z: -200 }}
            animate={{ opacity: 1, rotateY: 0, z: 0 }}
            transition={{ type: "spring", stiffness: 50, damping: 14, delay: 0.2 }}
            style={{ transformPerspective: 1200 }}
            className="relative"
          >
            {/* Orbiting rings behind the card */}
            <motion.div
              aria-hidden
              style={{ rotate: ringSpin }}
              className="pointer-events-none absolute -inset-10 rounded-full border border-dashed border-blue-400/30"
            />
            <motion.div
              aria-hidden
              style={{ rotate: ringSpin, scale: 1.15 }}
              className="pointer-events-none absolute -inset-10 rounded-full border border-purple-400/20 [border-style:dotted]"
            />
            <TiltCard max={16} contentClassName="p-3" glow="rgba(96,165,250,0.25)">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
                <Image
                  src="/akshit-photo.jpg"
                  alt="Portrait of Akshit Bahl"
                  fill
                  sizes="(max-width: 1024px) 90vw, 384px"
                  loading="eager"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xl font-bold">Akshit Bahl</p>
                  <p className="text-sm text-blue-300">Software Developer · Brussels</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </Parallax>

        <div className="w-full">
          <SplitText
            text="About Me"
            gradient="#60a5fa, #a855f7"
            className="mb-10 text-5xl font-extrabold drop-shadow-lg md:text-6xl"
            delay={0.1}
          />

          <Stagger onMount delay={0.5} stagger={0.25} className="space-y-8 text-lg font-light leading-relaxed text-gray-300 md:text-2xl">
            <RevealItem from="up">
              <p>
                Hello! I am Akshit Bahl, a Software Developer currently pursuing my MSc. in Applied Computer Science at Vrije Universiteit Brussels.
              </p>
            </RevealItem>
            <RevealItem from="up">
              <p>
                My journey bridges academia and industry. I am currently working at BrightByDesign in Brussels, where I focus on developing AI-driven web applications and integrating complex APIs using technologies like Next.js and Machine Learning.
              </p>
            </RevealItem>
            <RevealItem from="up">
              <p>
                Previously, I earned my B.Tech in IT from VIT University. During that time, I gained valuable experience as a Full-Stack Developer creating impactful solutions, such as a VR product built with ReactJS to assist children with Autism Spectrum Disorder (ASD).
              </p>
            </RevealItem>
            <RevealItem from="up">
              <p>
                I am passionate about creating seamless, user-centric applications and constantly exploring the intersection of modern web technologies and artificial intelligence.
              </p>
            </RevealItem>
          </Stagger>
        </div>
      </div>

      {/* Quick facts drawn from the story above */}
      <Stagger className="mt-24 grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3" stagger={0.15}>
        {facts.map((f) => (
          <RevealItem key={f.label} from="flipX" className="h-full">
            <TiltCard glow="rgba(168,85,247,0.2)">
              <p className="text-xs uppercase tracking-[0.3em] text-blue-300">{f.label}</p>
              <p className="mt-3 text-xl font-bold text-white">{f.value}</p>
              <p className="mt-1 text-gray-400">{f.sub}</p>
            </TiltCard>
          </RevealItem>
        ))}
      </Stagger>
    </main>
  );
}
