import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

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
      <body className={inter.className}>
        <Navbar /> 
        
        
        {/* --- GLOBAL BACKGROUND SETUP --- */}
        {/* 1. The Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="fixed inset-0 w-full h-full object-cover z-[-2] opacity-60"
        >
          <source src="/bg-video.mp4" type="video/mp4" />
          {/* Fallback text if the browser doesn't support video */}
          Your browser does not support the video tag.
        </video>
        
        {/* 2. The dark gradient overlay (keeps your text readable) */}
        <div className="fixed inset-0 z-[-1] bg-gradient-to-b from-black/40 via-black/70 to-black/90" />
        {/* ------------------------------- */}



        {/* Removed 'bg-black' from here since we now have a custom background behind it */}
        <div className="pt-20 min-h-screen text-white relative z-0">
          {children}
        </div>


        <Footer />
      </body>
    </html>
  );
}