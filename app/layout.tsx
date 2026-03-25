import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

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
        {/* 1. The actual background image */}
        <div 
          className="fixed inset-0 z-[-2] bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: "url('/common-bg.jpg')" }} 
        />
        {/* 2. A dark gradient overlay to ensure the text and cards remain highly readable */}
        <div className="fixed inset-0 z-[-1] bg-gradient-to-b from-black/80 via-black/90 to-black" />
        {/* ------------------------------- */}

        {/* Removed 'bg-black' from here since we now have a custom background behind it */}
        <div className="pt-20 min-h-screen text-white relative z-0">
          {children}
        </div>
      </body>
    </html>
  );
}