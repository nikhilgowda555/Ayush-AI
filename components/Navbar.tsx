"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Globe, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/store";
import { useTranslation, Language } from "@/lib/i18n";

export function Navbar() {
  const { isAuthenticated, setAuthModalOpen } = useAuth();
  const { t, lang, setLanguage } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="max-w-[1700px] mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className={`flex items-center gap-3 transition-all duration-500 ${
          scrolled ? "bg-black/60 backdrop-blur-2xl border border-white/10 px-6 py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)]" : ""
        }`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold font-heading tracking-tight text-white flex items-center gap-2">
            Ayush AI
            {!isAuthenticated && (
              <span className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">Preview Mode</span>
            )}
          </span>
        </div>

        <nav className={`hidden md:flex items-center gap-1 transition-all duration-500 ${
          scrolled ? "bg-black/60 backdrop-blur-2xl border border-white/10 px-2 py-1.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)]" : "gap-8"
        }`}>
          {[
            { name: t.nav.home, path: "/" },
            { name: t.nav.dashboard, path: "/dashboard" },
            { name: t.nav.nutrition, path: "/nutrition" },
            { name: t.nav.emergency, path: "/emergency" },
            { name: t.nav.telemedicine, path: "/telemedicine" },
            { name: t.nav.vault, path: "/vault" },
            { name: t.nav.subsidy, path: "/subsidy" },
            { name: "Doctor", path: "/doctor" },
            { name: "Nutritionist", path: "/nutritionist" }
          ].map((item, idx) => (
            <Link 
              key={idx} 
              href={item.path}
              className={`text-sm font-medium transition-colors ${
                item.name === "Clinician Sign-in" ? "text-purple-400 hover:text-purple-300" : "text-white/70 hover:text-white"
              } ${
                scrolled ? "px-4 py-2 hover:bg-white/10 rounded-full" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className={`flex items-center gap-4 transition-all duration-500 ${
          scrolled ? "bg-black/60 backdrop-blur-2xl border border-white/10 px-2 py-1.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)]" : ""
        }`}>
          
          <div className="relative">
            <button 
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors px-3 py-2 rounded-full hover:bg-white/10"
            >
              <Globe className="w-4 h-4" />
              {lang.toUpperCase()}
              <ChevronDown className="w-3 h-3 opacity-50" />
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-32 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl py-2 z-50 overflow-hidden"
                >
                  {[
                     { id: "en", label: "EN (English)" },
                     { id: "hi", label: "HI (हिन्दी)" },
                     { id: "kn", label: "KN (ಕನ್ನಡ)" }
                  ].map(l => (
                    <button 
                      key={l.id}
                      onClick={() => {
                        setLanguage(l.id as Language);
                        setLangOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {l.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!isAuthenticated ? (
            <>
              <button onClick={() => setAuthModalOpen(true)} className={`hidden sm:block text-sm font-medium text-white/80 hover:text-white transition-colors ${scrolled ? "px-2" : ""}`}>
                {t.nav.patientSignin}
              </button>
              <button onClick={() => setAuthModalOpen(true)} className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:scale-105 active:scale-95 transition-transform hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                {t.nav.getStarted}
              </button>
            </>
          ) : (
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 border border-white/20 flex items-center justify-center text-sm font-bold shadow-lg shadow-blue-500/20 cursor-pointer hover:scale-105 transition-transform">
              NG
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
}
