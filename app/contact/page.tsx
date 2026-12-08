"use client";

import { motion, Variants } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import SplitText from "../../components/motion/SplitText";
import Magnetic from "../../components/motion/Magnetic";

export default function Contact() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, rotateX: -35 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { type: "spring", stiffness: 80, damping: 16 } }
  };

  return (
    <main className="min-h-screen text-white py-24 px-8 md:px-24 flex justify-center items-center">
      <div className="max-w-6xl w-full">
        <SplitText
          text="Get In Touch"
          gradient="#f87171, #e11d48"
          className="text-5xl md:text-6xl font-extrabold mb-16 text-center drop-shadow-lg"
        />

        <motion.div 
          // Glass panel that swings up from below; the form itself never moves while typing
          className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-black/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ transformPerspective: 1400 }}
        >
          {/* Contact Information Side */}
          <div className="space-y-8 flex flex-col justify-center">
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-white mb-4">
              Let us Connect
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 leading-relaxed">
              Whether you have a question, a project idea, or just want to say hi, my inbox is always open. I will try my best to get back to you!
            </motion.p>
            
            <div className="space-y-6 mt-8">
              <motion.div variants={itemVariants} whileHover={{ x: 8 }} className="group flex items-center gap-4 text-gray-300 hover:text-rose-400 transition-colors">
                {/* UPDATED: Glassy icon circles */}
                <div className="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center text-rose-500 transition-all duration-500 group-hover:[transform:rotateY(360deg)] group-hover:bg-rose-500/20 group-hover:shadow-[0_0_20px_rgba(244,63,94,0.5)]">
                  <FaEnvelope className="text-xl" />
                </div>
                <span className="text-lg font-medium">akshitbahl.ab@gmail.com</span> {/* [cite: 2] */}
              </motion.div>

              <motion.div variants={itemVariants} whileHover={{ x: 8 }} className="group flex items-center gap-4 text-gray-300 hover:text-rose-400 transition-colors">
                <div className="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center text-rose-500 transition-all duration-500 group-hover:[transform:rotateY(360deg)] group-hover:bg-rose-500/20 group-hover:shadow-[0_0_20px_rgba(244,63,94,0.5)]">
                  <FaPhoneAlt className="text-xl" />
                </div>
                <span className="text-lg font-medium">+32 465494625</span> {/* [cite: 2] */}
              </motion.div>

              <motion.div variants={itemVariants} whileHover={{ x: 8 }} className="group flex items-center gap-4 text-gray-300 hover:text-rose-400 transition-colors">
                <div className="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center text-rose-500 transition-all duration-500 group-hover:[transform:rotateY(360deg)] group-hover:bg-rose-500/20 group-hover:shadow-[0_0_20px_rgba(244,63,94,0.5)]">
                  <FaMapMarkerAlt className="text-xl" />
                </div>
                <span className="text-lg font-medium">Brussels, Belgium</span> {/* [cite: 13] */}
              </motion.div>
            </div>
          </div>

          {/* Contact Form Side */}
          <motion.form 
            variants={itemVariants}
            action="https://formsubmit.co/akshitbahl.ab@gmail.com" 
            method="POST"
            className="flex flex-col gap-6"
          >
            <input type="hidden" name="_subject" value="New Contact Form Submission from Portfolio!" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-gray-400 font-medium ml-1">Your Name</label>
              <input 
                type="text" 
                name="name" 
                id="name" 
                required 
                // UPDATED: Glassy input fields
                className="bg-white/5 backdrop-blur-sm border border-white/10 text-white text-sm rounded-xl focus:ring-rose-500 focus:border-rose-500 focus:bg-black/40 focus:shadow-[0_0_0_1px_rgba(244,63,94,0.6),0_10px_30px_-10px_rgba(244,63,94,0.5)] focus:-translate-y-0.5 block w-full p-4 transition-all outline-none" 
                placeholder="John Doe" 
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-gray-400 font-medium ml-1">Your Email</label>
              <input 
                type="email" 
                name="email" 
                id="email" 
                required 
                className="bg-white/5 backdrop-blur-sm border border-white/10 text-white text-sm rounded-xl focus:ring-rose-500 focus:border-rose-500 focus:bg-black/40 focus:shadow-[0_0_0_1px_rgba(244,63,94,0.6),0_10px_30px_-10px_rgba(244,63,94,0.5)] focus:-translate-y-0.5 block w-full p-4 transition-all outline-none" 
                placeholder="john@example.com" 
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-gray-400 font-medium ml-1">Your Message</label>
              <textarea 
                name="message" 
                id="message" 
                rows={5} 
                required 
                className="bg-white/5 backdrop-blur-sm border border-white/10 text-white text-sm rounded-xl focus:ring-rose-500 focus:border-rose-500 focus:bg-black/40 focus:shadow-[0_0_0_1px_rgba(244,63,94,0.6),0_10px_30px_-10px_rgba(244,63,94,0.5)] focus:-translate-y-0.5 block w-full p-4 transition-all resize-none outline-none" 
                placeholder="How can I help you?" 
              />
            </div>

            <Magnetic strength={0.12} className="mt-4 w-full">
            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center justify-center gap-2 w-full text-white bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 font-bold rounded-xl text-lg px-5 py-4 text-center transition-all shadow-lg shadow-rose-500/30 border border-rose-400/20"
            >
              <FaPaperPlane className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:-rotate-12" /> Send Message
            </motion.button>
            </Magnetic>
          </motion.form>
        </motion.div>
      </div>
    </main>
  );
}