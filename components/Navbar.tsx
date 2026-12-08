"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Skills", path: "/skills" },
  { name: "Languages", path: "/languages" },
  { name: "Achievements", path: "/achievements" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  // Tuck the bar away while reading down, bring it back on any scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 160 && !isOpen);
  });

  const toggleMenu = () => setIsOpen((o) => !o);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className={`fixed top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-500 ${
        scrolled ? "border-white/10 bg-black/60 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]" : "border-gray-800 bg-black/30"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <Link href="/" className="group flex text-2xl font-extrabold tracking-tighter [perspective:400px]" aria-label="Akshit Bahl, home">
          {"AKSHIT BAHL".split("").map((ch, i) => (
            <span
              key={i}
              aria-hidden
              className="inline-block bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent transition-transform duration-500 group-hover:[transform:rotateX(360deg)]"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {ch === " " ? " " : ch}
            </span>
          ))}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link key={link.name} href={link.path} className="group relative text-sm font-medium">
                <span
                  className={`inline-block transition-all duration-300 group-hover:-translate-y-0.5 ${
                    isActive ? "text-white" : "text-gray-400 group-hover:text-white"
                  }`}
                >
                  {link.name}
                </span>
                <span className="absolute -bottom-2 left-0 right-0 h-[2px] origin-left scale-x-0 rounded-full bg-white/30 transition-transform duration-300 group-hover:scale-x-100" />
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="text-2xl text-gray-300 hover:text-white focus:outline-none lg:hidden"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="block"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, rotateX: -25, y: -20 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, rotateX: -20, y: -20 }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            style={{ transformPerspective: 900, transformOrigin: "50% 0%" }}
            className="absolute left-0 top-20 flex w-full flex-col items-center gap-6 border-b border-gray-800 bg-gray-900/95 py-6 shadow-xl backdrop-blur-xl lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
              >
                <Link
                  href={link.path}
                  onClick={() => setIsOpen(false)} // Close menu on click
                  className={`text-lg font-medium transition-colors ${
                    pathname === link.path ? "text-blue-400" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
