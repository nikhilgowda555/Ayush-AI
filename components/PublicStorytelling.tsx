"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Stethoscope, Database, Globe, HeartPulse, Zap, Layers, ActivitySquare, Lock, ArrowRight, Microchip, WifiOff, FileSearch } from "lucide-react";
import { GlassCard } from "./ui/glass-card";

export function PublicStorytelling() {
  return (
    <div className="w-full flex flex-col items-center bg-black relative">
      
      {/* Section 1: The Problem & The Mission */}
      <section className="w-full max-w-[1400px] mx-auto px-6 py-32 relative">
        <div className="text-center max-w-4xl mx-auto mb-16">
           <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 mb-6 text-xs font-bold uppercase tracking-widest">
              The Access Gap
           </motion.div>
           <motion.h2 initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay:0.1}} className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight">
              India requires 2 Million more doctors. <br /> <span className="text-white/40">We cannot wait.</span>
           </motion.h2>
           <motion.p initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay:0.2}} className="text-xl text-white/60 leading-relaxed font-light">
              Rural healthcare infrastructure is strained, clinical workflows are fragmented, and patients are left navigating blind. Ayush AI was engineered to bridge this divide—using advanced AI to structure symptom triage, while keeping human doctors as the final authority.
           </motion.p>
        </div>
      </section>
      
      {/* Section 2: Trust Model / Doctor-in-the-Loop */}
      <section className="w-full bg-neutral-950 border-t border-b border-white/5 py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 mb-6 text-xs font-bold uppercase tracking-widest">
                   Safety Architecture
                </div>
                <h3 className="text-4xl md:text-5xl font-bold font-heading mb-6">The Doctor-in-the-Loop Framework</h3>
                <p className="text-lg text-white/50 leading-relaxed mb-8">
                   We explicitly reject the "AI replaces Doctors" narrative. Ayush AI acts as a high-powered clinical assistant—running optical character recognition (OCR) on lab reports and mapping differential triage. However, zero medical interventions occur without a verified clinician's digital signature.
                </p>
                <ul className="space-y-4">
                   <li className="flex items-center gap-3 text-white/80"><ShieldCheck className="w-5 h-5 text-green-400" /> DPDP Compliant Data Sovereignty</li>
                   <li className="flex items-center gap-3 text-white/80"><Stethoscope className="w-5 h-5 text-blue-400" /> Mandatory Clinical Verification</li>
                   <li className="flex items-center gap-3 text-white/80"><Lock className="w-5 h-5 text-purple-400" /> AES-256 Vault Encryption</li>
                </ul>
             </div>
             <div className="relative">
                <GlassCard glowColor="rgba(59, 130, 246, 0.15)" className="p-8 border-white/10">
                   <div className="flex flex-col gap-6">
                      <div className="bg-black/50 p-4 rounded-xl border border-white/5 flex gap-4 opacity-50">
                         <Microchip className="w-8 h-8 text-white/40" />
                         <div>
                            <div className="font-bold text-sm">Phase 1: AI Perception</div>
                            <div className="text-xs text-white/50">NLP symptom mapping & unstructured data parsing.</div>
                         </div>
                      </div>
                      <div className="bg-black/50 p-4 rounded-xl border border-white/5 flex gap-4 opacity-50">
                         <Layers className="w-8 h-8 text-white/40" />
                         <div>
                            <div className="font-bold text-sm">Phase 2: Data Structuring</div>
                            <div className="text-xs text-white/50">Patient timeline aggregation into unified JSON payloads.</div>
                         </div>
                      </div>
                      <div className="bg-blue-500/10 p-4 rounded-xl border border-blue-500/30 flex gap-4 relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-2xl rounded-full" />
                         <Stethoscope className="w-8 h-8 text-blue-400" />
                         <div>
                            <div className="font-bold text-blue-400 text-sm">Phase 3: Clinical Authority</div>
                            <div className="text-xs text-blue-200/70">Verified doctors review structured context and authorize care.</div>
                         </div>
                      </div>
                   </div>
                </GlassCard>
             </div>
          </div>
        </div>
      </section>

      {/* Section 3: Product Highlights Grid */}
      <section className="w-full max-w-[1400px] mx-auto px-6 py-32">
         <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">An Omnichannel Healthcare Engine</h2>
            <p className="text-xl text-white/50 max-w-2xl mx-auto">Fully operational, high-performance modules designed natively for the Indian demographic.</p>
         </div>

         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GlassCard className="p-8 border-white/5 hover:border-white/20 transition-all">
               <WifiOff className="w-10 h-10 text-red-400 mb-6" />
               <h3 className="text-xl font-bold mb-3">Offline-First Emergency</h3>
               <p className="text-sm text-white/50 leading-relaxed">Core triage protocols (Stroke, Heart Attack) are compiled locally on the device, ensuring life-saving first-aid instructions load instantly even when cell towers fail.</p>
            </GlassCard>
            
            <GlassCard className="p-8 border-white/5 hover:border-white/20 transition-all">
               <Globe className="w-10 h-10 text-blue-400 mb-6" />
               <h3 className="text-xl font-bold mb-3">Multilingual Roots</h3>
               <p className="text-sm text-white/50 leading-relaxed">Built from day one with a zero-dependency dictionary engine supporting English, Hindi, and Kannada natively, making premium healthcare universally accessible.</p>
            </GlassCard>

            <GlassCard className="p-8 border-white/5 hover:border-white/20 transition-all">
               <Database className="w-10 h-10 text-purple-400 mb-6" />
               <h3 className="text-xl font-bold mb-3">Encrypted Payload Vault</h3>
               <p className="text-sm text-white/50 leading-relaxed">Patients retain total sovereignty. Complex medical OCR extraction runs fully client-side, locking longitudinal history inside an AES-256 local encrypted vault.</p>
            </GlassCard>
            
            <GlassCard className="p-8 border-white/5 hover:border-white/20 transition-all">
               <ActivitySquare className="w-10 h-10 text-green-400 mb-6" />
               <h3 className="text-xl font-bold mb-3">Omnichannel Telemedicine</h3>
               <p className="text-sm text-white/50 leading-relaxed">Seamless routing from AI-drafted wellness contexts to immediate 1-on-1 virtual or physical specialist appointments, driven by intelligent API orchestration.</p>
            </GlassCard>

            <GlassCard className="p-8 border-white/5 hover:border-white/20 transition-all">
               <HeartPulse className="w-10 h-10 text-pink-400 mb-6" />
               <h3 className="text-xl font-bold mb-3">Precision Nutrition</h3>
               <p className="text-sm text-white/50 leading-relaxed">Dynamic dietary matrices that automatically re-compile the user's lifestyle protocols upon detecting explicit biomarker anomalies in uploaded lab reports.</p>
            </GlassCard>

            <GlassCard className="p-8 border-white/5 hover:border-white/20 transition-all bg-white/5 flex flex-col items-center justify-center text-center cursor-pointer group">
               <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                 <ArrowRight className="w-8 h-8 text-white" />
               </div>
               <h3 className="text-lg font-bold">Explore Dashboard</h3>
               <p className="text-xs text-white/40">Enter the unified demo environment.</p>
            </GlassCard>
         </div>
      </section>

      {/* Section 4: Scale Opportunity & Investor Framing */}
      <section className="w-full bg-gradient-to-b from-black to-blue-950/20 border-t border-white/5 py-32">
         <div className="w-full max-w-[1400px] mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold font-heading mb-8">The Platform Roadmap</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16 text-left">
               <div className="border-l border-white/20 pl-6">
                  <div className="text-xs font-bold text-blue-400 tracking-widest uppercase mb-2">Q3 2026</div>
                  <h4 className="text-lg font-bold mb-2">ABHA Integration</h4>
                  <p className="text-sm text-white/50">Native federation with the Ayushman Bharat Health Account framework for centralized registry sync.</p>
               </div>
               <div className="border-l border-white/20 pl-6">
                  <div className="text-xs font-bold text-purple-400 tracking-widest uppercase mb-2">Q4 2026</div>
                  <h4 className="text-lg font-bold mb-2">IoT Telemetry</h4>
                  <p className="text-sm text-white/50">Direct API linkage to localized Indian wearables (Noise, boAt) for real-time cardiac & sleep analysis.</p>
               </div>
               <div className="border-l border-white/20 pl-6 opacity-50">
                  <div className="text-xs font-bold text-white/40 tracking-widest uppercase mb-2">Q1 2027</div>
                  <h4 className="text-lg font-bold mb-2">B2B Hospital APIs</h4>
                  <p className="text-sm text-white/50">White-labeling the Ayush Triaging Engine for Apollo and Fortis intake kiosks.</p>
               </div>
            </div>
         </div>
      </section>

    </div>
  );
}
