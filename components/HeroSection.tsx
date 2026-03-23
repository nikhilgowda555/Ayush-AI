"use client";

import { motion } from "framer-motion";
import { GlowButton } from "./ui/glow-button";
import { AIChatSystem } from "./AIChatSystem";
import { Stethoscope, UploadCloud } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-32 pb-20">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-hero-glow blur-[120px] opacity-30 rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-sm font-medium text-white/80 tracking-wide uppercase">AI never replaces doctors. Doctor-in-the-loop enabled.</span>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl lg:text-9xl font-bold font-heading tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-6 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          Intelligence that<br />cares for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">Humanity.</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-xl md:text-2xl text-white/60 max-w-3xl mx-auto font-light leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Ayush AI bridges state-of-the-art diagnostic models with real-world clinical validation. Rapid answers, verified by leading physicians.
        </motion.p>
        
        <AIChatSystem />

        <motion.div 
          className="mt-16 flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="flex items-center gap-3 text-white/50 bg-black/40 px-6 py-3 rounded-2xl border border-white/5 backdrop-blur-sm">
            <Stethoscope className="w-5 h-5 text-blue-400" />
            <span className="font-medium">10,000+ Verified Doctors</span>
          </div>
          <div className="flex items-center gap-3 text-white/50 bg-black/40 px-6 py-3 rounded-2xl border border-white/5 backdrop-blur-sm">
            <UploadCloud className="w-5 h-5 text-purple-400" />
            <span className="font-medium">Instant Report Analysis</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
