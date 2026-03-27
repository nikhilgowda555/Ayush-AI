"use client";

import { motion } from "framer-motion";
import { GlowButton } from "./ui/glow-button";
import { AIChatSystem } from "./AIChatSystem";
import { Stethoscope, UploadCloud } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

export function HeroSection() {
  const { t } = useTranslation();
  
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
          <span className="text-sm font-medium text-white/80 tracking-wide uppercase">{t.hero.badge}</span>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl lg:text-9xl font-bold font-heading tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-6 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {t.hero.titlePrefix} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">{t.hero.titleHighlight}</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-xl md:text-2xl text-white/60 max-w-3xl mx-auto font-light leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t.hero.subtitle}
        </motion.p>
        
        <motion.div
           className="mt-8 mb-16 flex flex-wrap justify-center gap-6 relative z-20"
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.3 }}
        >
           <button onClick={() => window.location.href='/dashboard'} className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold tracking-wide shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all flex items-center gap-2">
              Explore Live Environment
           </button>
           <button onClick={() => window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'})} className="px-8 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold transition-all flex items-center gap-2 backdrop-blur-md">
              Request a Corporate Demo
           </button>
        </motion.div>
        
        <div className="w-full max-w-4xl mx-auto relative mb-8">
           <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[2rem] blur opacity-20 pointer-events-none" />
           <div className="relative">
              <AIChatSystem />
           </div>
        </div>
        <motion.div 
          className="mt-16 flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="flex items-center gap-3 text-white/50 bg-black/40 px-6 py-3 rounded-2xl border border-white/5 backdrop-blur-sm">
            <Stethoscope className="w-5 h-5 text-blue-400" />
            <span className="font-medium">{t.hero.verifiedDocs}</span>
          </div>
          <div className="flex items-center gap-3 text-white/50 bg-black/40 px-6 py-3 rounded-2xl border border-white/5 backdrop-blur-sm">
            <UploadCloud className="w-5 h-5 text-purple-400" />
            <span className="font-medium">{t.hero.instantReport}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
