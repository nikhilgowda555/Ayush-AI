"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Stethoscope, ShieldCheck, Activity, Database, HeartPulse, Globe, ArrowRight, Video, Lock, Target } from "lucide-react";

export function InvestorStory() {
  return (
    <div className="w-full bg-black text-white relative py-32 z-10 border-t border-white/10">
       <div className="max-w-[1400px] mx-auto px-6">
          
          {/* Section 1: The Problem (India Healthcare Gap) */}
          <div className="mb-40 grid md:grid-cols-2 gap-16 items-center">
             <motion.div
               initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
             >
                <div className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">The India Healthcare Gap</div>
                <h2 className="text-5xl lg:text-7xl font-bold font-heading mb-6 tracking-tighter">1 Doctor.<br/><span className="text-white/40">1,400 Patients.</span></h2>
                <p className="text-xl text-white/60 leading-relaxed mb-8">
                  The infrastructure is breaking. Rural and tier-2 access is fractured. We are building the unified digital highway that connects over a billion people to verified clinical intelligence instantly. And we are doing it securely, natively, and in their own language.
                </p>
                <div className="h-1 w-24 bg-blue-500 rounded-full" />
             </motion.div>
             <motion.div
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                className="relative"
             >
                <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[100px]" />
                <GlassCard glowColor="rgba(59, 130, 246, 0.1)" className="p-8 border-white/5 relative z-10">
                   <div className="space-y-6">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center shrink-0">
                           <Activity className="w-6 h-6" />
                         </div>
                         <div>
                            <div className="font-bold text-lg">Massive Triaging Bottlenecks</div>
                            <div className="text-sm text-white/50">ERs are flooded with non-critical cases while high-risk patients wait.</div>
                         </div>
                      </div>
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center shrink-0">
                           <Globe className="w-6 h-6" />
                         </div>
                         <div>
                            <div className="font-bold text-lg">Language & Geography</div>
                            <div className="text-sm text-white/50">Care is inaccessible for 70% of the population outside tier-1 English hubs.</div>
                         </div>
                      </div>
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center shrink-0">
                           <Database className="w-6 h-6" />
                         </div>
                         <div>
                            <div className="font-bold text-lg">Fragmented Data Records</div>
                            <div className="text-sm text-white/50">Patients carry paper files; doctors have zero historical clinical context.</div>
                         </div>
                      </div>
                   </div>
                </GlassCard>
             </motion.div>
          </div>

          {/* Section 2: The Solution (Doctor-in-the-Loop Architecture) */}
          <div className="mb-40 text-center">
             <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto mb-16">
                 <div className="text-green-500 font-bold uppercase tracking-widest text-sm mb-4">The Solution Engine</div>
                 <h2 className="text-5xl lg:text-7xl font-bold font-heading mb-6 tracking-tighter">Doctor-in-the-Loop.<br/>Not AI Autopilot.</h2>
                 <p className="text-xl text-white/60 leading-relaxed">
                   We use advanced language models to structure noisy data and triaging parameters, but the final authority always rests with a licensed clinical practitioner. AI is the scalpel; the doctor is the surgeon.
                 </p>
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
               className="grid md:grid-cols-3 gap-6 relative"
             >
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 hidden md:block" />
                
                <GlassCard glowColor="rgba(255, 255, 255, 0.05)" className="p-8 text-left bg-black/50 border-white/5">
                   <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
                     <Target className="w-7 h-7 text-blue-500" />
                   </div>
                   <h3 className="text-2xl font-bold mb-3">1. NLP Structuring</h3>
                   <p className="text-white/50 text-sm">Patient symptoms and untidy OCR records are parsed into clean clinical arrays (JSON) instantly by our engine.</p>
                </GlassCard>
                <GlassCard glowColor="rgba(168, 85, 247, 0.1)" className="p-8 text-left bg-black/50 border-purple-500/20 relative">
                   <div className="absolute -top-3 -right-3 w-6 h-6 bg-purple-500 rounded-full animate-ping" />
                   <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6">
                     <Activity className="w-7 h-7 text-purple-500" />
                   </div>
                   <h3 className="text-2xl font-bold mb-3">2. Algorithmic Triaging</h3>
                   <p className="text-white/50 text-sm">The system drafts differential protocols and pinpoints critical biomarkers without prescribing medication natively.</p>
                </GlassCard>
                <GlassCard glowColor="rgba(34, 197, 94, 0.1)" className="p-8 text-left bg-black/50 border-green-500/20">
                   <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center mb-6">
                     <ShieldCheck className="w-7 h-7 text-green-500" />
                   </div>
                   <h3 className="text-2xl font-bold mb-3">3. Verification Sandbox</h3>
                   <p className="text-white/50 text-sm">Human doctors review the triaged array, authorize the active protocol, and interface directly with the patient in a secure room.</p>
                </GlassCard>
             </motion.div>
          </div>

          {/* Section 3: Product Walkthrough Highlights (API-First Strategy) */}
          <div className="mb-40">
             <div className="text-center mb-16">
                 <div className="text-purple-500 font-bold uppercase tracking-widest text-sm mb-4">Built Modular. Scaled Globally.</div>
                 <h2 className="text-5xl font-bold font-heading mb-6 tracking-tighter">The MVP Ecosystem</h2>
             </div>
             
             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Clinical Data Vault", icon: Lock, desc: "DPDP-compliant patient storage. Zero-knowledge encrypted timeline connecting past and future reports." },
                  { title: "Omnichannel Telemedicine", icon: Video, desc: "Seamless virtual consultation tunneling to verified specialists, alongside in-person physical clinic pathways." },
                  { title: "Offline Emergency Triage", icon: HeartPulse, desc: "Device-localized triaging maps for strokes and heart attacks, ensuring immediate action when cell towers fail." },
                  { title: "Precision Nutrition", icon: Activity, desc: "Lifestyle intelligence that adapts daily macro plans continuously against verified lab biomarker matrices." }
                ].map((item, i) => (
                   <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                      <GlassCard className="p-6 h-full border-white/5 hover:border-white/20 transition-all cursor-pointer group">
                         <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <item.icon className="w-6 h-6 text-white" />
                         </div>
                         <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                         <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                      </GlassCard>
                   </motion.div>
                ))}
             </div>
          </div>

          {/* Section 4: The Strategic Roadmap */}
          <div className="mb-40">
             <div className="text-center mb-16">
                 <div className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">Vision 2026</div>
                 <h2 className="text-5xl font-bold font-heading mb-6 tracking-tighter">The Expansion Roadmap</h2>
             </div>
             <div className="flex flex-col md:flex-row gap-8">
                <GlassCard glowColor="rgba(59, 130, 246, 0.1)" className="flex-1 p-8 bg-black/50 border-white/5">
                   <h3 className="text-2xl font-bold mb-4 text-white">1. Core Integration</h3>
                   <ul className="space-y-4 text-white/50 text-sm">
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5" /> <strong>ABHA Network Sync:</strong> Direct two-way integration with the Ayushman Bharat Digital Mission.</li>
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5" /> <strong>IoT Wearables:</strong> Live biomarker streaming from partner smartwatches.</li>
                   </ul>
                </GlassCard>
                <GlassCard glowColor="rgba(168, 85, 247, 0.1)" className="flex-1 p-8 bg-black/50 border-white/5">
                   <h3 className="text-2xl font-bold mb-4 text-white">2. Intelligence Scaling</h3>
                   <ul className="space-y-4 text-white/50 text-sm">
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5" /> <strong>Ayurveda Protocols:</strong> Clinically verified integration of traditional holistic pathways.</li>
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5" /> <strong>Rural Kiosks:</strong> Physical tele-kiosks deployed in tier-3 villages for assisted triaging.</li>
                   </ul>
                </GlassCard>
                <GlassCard glowColor="rgba(34, 197, 94, 0.1)" className="flex-1 p-8 bg-black/50 border-white/5">
                   <h3 className="text-2xl font-bold mb-4 text-white">3. Network Effects</h3>
                   <ul className="space-y-4 text-white/50 text-sm">
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5" /> <strong>B2B API Licensing:</strong> Allowing external clinics to leverage our NLP extraction arrays.</li>
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5" /> <strong>Insurance Hooks:</strong> Automated claim structuring based on verifiable Vault history.</li>
                   </ul>
                </GlassCard>
             </div>
          </div>

          {/* Section 5: The Final Pitch / CTA */}
          <div className="relative py-24 rounded-3xl overflow-hidden border border-white/10 text-center">
             <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-purple-900/20 to-black" />
             <div className="absolute inset-0 bg-[url('/noise.png')] mix-blend-overlay opacity-20" />
             <div className="relative z-10 max-w-2xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 tracking-tighter">Build the future of healthcare with us.</h2>
                <p className="text-lg text-white/60 mb-10">
                  We are actively partnering with visionary hospitals, clinicians, and strategic investors to deploy the Ayush AI engine globally.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                   <button className="px-8 py-4 rounded-full bg-white text-black font-bold tracking-wide shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all flex items-center gap-2 hover:bg-white/90">
                     Request Investment Deck <ArrowRight className="w-4 h-4" />
                   </button>
                   <button className="px-8 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold transition-all flex items-center gap-2 backdrop-blur-md">
                     Join the Waitlist
                   </button>
                </div>
             </div>
          </div>

       </div>
    </div>
  );
}
