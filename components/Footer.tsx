import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import FooterReveal from "./FooterReveal";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <FooterReveal>
    <footer className="relative z-10 bg-black/40 backdrop-blur-md border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 hover:to-white transition-colors tracking-tighter w-fit">
              AKSHIT BAHL
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Software Developer crafting modern, AI-driven web applications and immersive digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold mb-2">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/#about" className="text-gray-400 hover:text-emerald-400 transition-colors w-fit">About</Link>
              <Link href="/projects" className="text-gray-400 hover:text-emerald-400 transition-colors w-fit">Projects</Link>
              <Link href="/experience" className="text-gray-400 hover:text-emerald-400 transition-colors w-fit">Experience</Link>
              <Link href="/contact" className="text-gray-400 hover:text-emerald-400 transition-colors w-fit">Contact</Link>
              <Link href="/skills" className="text-gray-400 hover:text-emerald-400 transition-colors w-fit">Skills</Link>
              <Link href="/languages" className="text-gray-400 hover:text-emerald-400 transition-colors w-fit">Languages</Link>
              <Link href="/achievements" className="text-gray-400 hover:text-emerald-400 transition-colors w-fit">Achievements</Link>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold mb-2">Connect</h3>
            <div className="flex gap-4">
              <Link href="https://github.com/AkshitBahl" target="_blank" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 shadow-lg">
                <FaGithub size={18} />
              </Link>
              <Link href="https://linkedin.com/in/akshit-bahl" target="_blank" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-[#0a66c2] hover:bg-white/10 hover:border-[#0a66c2]/50 hover:-translate-y-1 transition-all duration-300 shadow-lg">
                <FaLinkedin size={18} />
              </Link>
              <Link href="mailto:akshitbahl.ab@gmail.com" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-rose-500 hover:bg-white/10 hover:border-rose-500/50 hover:-translate-y-1 transition-all duration-300 shadow-lg">
                <FaEnvelope size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Akshit Bahl. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Built with <FaHeart className="text-rose-500" /> using Next.js & Tailwind
          </p>
        </div>
      </div>
    </footer>
    </FooterReveal>
  );
}