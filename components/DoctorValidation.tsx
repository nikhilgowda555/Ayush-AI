"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Cpu, ArrowRight, UserCheck, Stethoscope } from "lucide-react";
import { GlassCard } from "./ui/glass-card";

export function DoctorValidation() {
  return (
    <section id="validations" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading mb-6"
          >
            Verified by Human Intellect.
          </motion.h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Our AI generates lightning-fast preliminary diagnostics. A certified specialist verifies every single result before you see it. 
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {/* AI Processing */}
          <GlassCard delay={0.1} glowColor="rgba(59, 130, 246, 0.15)" className="text-center">
            <div className="w-16 h-16 mx-auto bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
              <Cpu className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">AI Analysis</h3>
            <p className="text-white/50 text-sm">Deep learning models cross-reference symptoms with millions of medical records.</p>
            <div className="mt-6 flex justify-center">
              <div className="px-3 py-1 bg-black/50 border border-white/10 rounded-full text-xs text-blue-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Processing 0.3s
              </div>
            </div>
          </GlassCard>

          {/* Arrow */}
          <div className="hidden md:flex justify-center text-white/20">
            <ArrowRight className="w-8 h-8" />
          </div>

          {/* Doctor Verification */}
          <GlassCard delay={0.3} glowColor="rgba(168, 85, 247, 0.15)" className="text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)] animate-pulse" />
            </div>
            <div className="w-16 h-16 mx-auto bg-purple-500/10 rounded-full flex items-center justify-center mb-6">
              <UserCheck className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Doctor Review</h3>
            <p className="text-white/50 text-sm">A licensed specialist reviews the AI's findings and approves the final diagnosis.</p>
            
            <div className="mt-6 p-4 bg-black/40 rounded-xl text-left border border-white/5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Stethoscope className="w-4 h-4 text-white/70" />
                </div>
                <div>
                  <div className="text-sm font-medium">Dr. Sarah Jenkins</div>
                  <div className="text-xs text-white/40">Cardiologist • Verified ✓</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4" /> Final Report Approved
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
