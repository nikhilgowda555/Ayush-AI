"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { CheckCircle2, ShieldBan, Verified } from "lucide-react";

export function SubsidyEngine() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 via-black to-black pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
        
        <div className="w-full md:w-1/2">
          <GlassCard glowColor="rgba(168, 85, 247, 0.2)" className="p-8">
            <div className="flex items-center gap-3 mb-8">
              <Verified className="w-8 h-8 text-purple-400" />
              <h3 className="text-2xl font-bold font-heading">Govt. Scheme Eligibility</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-white/50 mb-2">Select Registration ID Type</label>
                <div className="flex gap-2">
                  {['Ayushman Bharat', 'BPL Card', 'E-Shram'].map((type, i) => (
                    <button key={i} className={`px-4 py-2 rounded-full text-sm font-medium border ${i === 0 ? 'bg-purple-500 border-purple-400 text-white' : 'bg-white/5 border-white/10 text-white/60'}`}>
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/50 mb-2">ID Number</label>
                <input 
                  type="text" 
                  placeholder="Enter 14-digit ID number"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <button className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors">
                Verify Eligibility
              </button>

              <div className="pt-6 border-t border-white/10">
                <div className="flex items-start gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-green-400 mb-1">Eligible for ₹1 Consultation</div>
                    <div className="text-xs text-green-400/70">Based on your ABHA ID, you qualify for 100% subsidized care at participating hospitals.</div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="w-full md:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading mb-6"
          >
            Universal Healthcare Access.
          </motion.h2>
          <p className="text-xl text-white/50 mb-8 max-w-lg">
            Our intelligent Subsidy Engine automatically checks your eligibility against real-time government databases to unlock free or heavily subsidized care.
          </p>
          
          <ul className="space-y-4 text-white/70">
            <li className="flex items-center gap-3"><span className="w-2 h-2 bg-purple-500 rounded-full" /> Full integration with Ayushman Bharat</li>
            <li className="flex items-center gap-3"><span className="w-2 h-2 bg-purple-500 rounded-full" /> Auto-claims processing for partnered clinics</li>
            <li className="flex items-center gap-3"><span className="w-2 h-2 bg-purple-500 rounded-full" /> Transparent billing, hidden costs eliminated</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
