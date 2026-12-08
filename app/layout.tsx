import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SmoothScroll from "../components/motion/SmoothScroll";
import ScrollProgress from "../components/motion/ScrollProgress";
import CursorGlow from "../components/motion/CursorGlow";
import BackgroundVideo from "../components/BackgroundVideo";
import Background3D from "../components/three/Background3D";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Akshit Bahl | Portfolio",
  description: "Personal portfolio of Akshit Bahl, Software Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} overflow-x-hidden`}>
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />

          {/* --- GLOBAL BACKGROUND: video, readability gradient, then the WebGL fly-through --- */}
          <BackgroundVideo />
          <div className="fixed inset-0 z-[-1] bg-gradient-to-b from-black/40 via-black/70 to-black/90" />
          <Background3D />
          <CursorGlow />

          <div className="relative z-0 min-h-screen pt-20 text-white">{children}</div>

          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
