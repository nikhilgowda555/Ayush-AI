"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Search, Sparkles, Send, Paperclip, Microchip } from "lucide-react";

export function AIChatSystem() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <motion.div 
      className="relative w-full max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <div 
        className={`relative z-20 flex items-center bg-black/40 backdrop-blur-2xl border transition-all duration-500 rounded-[2rem] p-2 shadow-2xl ${
          isFocused ? "border-purple-500/50 shadow-[0_0_50px_-12px_rgba(168,85,247,0.5)] bg-black/60" : "border-white/10"
        }`}
      >
        <div className="pl-6 text-blue-400">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Describe your symptoms or upload a medical report..."
          className="flex-1 bg-transparent border-none outline-none text-white text-lg md:text-xl px-4 py-5 font-normal placeholder:text-white/30"
        />
        
        <div className="flex items-center gap-2 pr-2">
          <button className="p-4 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors flex items-center justify-center">
            <Paperclip className="w-5 h-5" />
          </button>
          <button 
            className={`p-4 rounded-full transition-all duration-300 flex items-center justify-center ${
              query.length > 0 
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-100" 
                : "bg-white/5 text-white/30 scale-95"
            }`}
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isFocused && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-4 p-6 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl text-left z-10"
          >
            <h3 className="text-white/40 font-medium mb-4 text-sm uppercase tracking-wider">Suggested Diagnostics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Persistent headache and blurry vision",
                "Analyze recent blood test results",
                "Understand high cholesterol risks",
                "Check eligibility for Ayushman Bharat"
              ].map((item, i) => (
                <button 
                  key={i}
                  className="text-left px-5 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all text-white/80 hover:text-white flex items-center gap-3"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setQuery(item);
                  }}
                >
                  <Microchip className="w-4 h-4 text-purple-400" />
                  {item}
                </button>
              ))}
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40">
              <span>Powered by state-of-the-art medical LLMs</span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Doctor in the loop
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
