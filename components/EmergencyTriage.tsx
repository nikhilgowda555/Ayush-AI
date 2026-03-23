"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Ambulance, Activity, HeartPulse, Brain, Zap, AlertTriangle, PhoneCall, Clock } from "lucide-react";

export function EmergencyTriage() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-red-900/10 via-black to-black pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Ambulance Booking Hero */}
        <div className="mb-16">
          <GlassCard glowColor="rgba(239, 68, 68, 0.4)" className="border-red-500/30 bg-red-500/5 relative overflow-hidden p-8 md:p-12">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/30 bg-red-500/20 text-red-100 mb-6">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span className="text-xs font-bold tracking-wider uppercase text-red-400">Critical Response Protocol</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-black font-heading tracking-tighter mb-4 text-white">
                  SOS Ambulance. <br/><span className="text-red-500">Dispatching in 60s.</span>
                </h2>
                <p className="text-lg text-white/50 mb-8 max-w-xl">
                  AI automatically detects your location and routes the nearest ALS (Advanced Life Support) ambulance directly to you while notifying the ER.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-5 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                    <Ambulance className="w-6 h-6 animate-pulse" /> Dispatch Now
                  </button>
                  <button className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white px-8 py-5 rounded-full font-bold text-lg transition-colors border border-white/10">
                    <PhoneCall className="w-6 h-6" /> Talk to Operator
                  </button>
                </div>
              </div>
              
              <div className="w-full md:w-1/3">
                <div className="bg-black/60 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-white/50 uppercase tracking-widest">Nearest Unit</span>
                    <span className="flex items-center gap-1.5 text-xs font-bold bg-green-500/20 text-green-400 px-2.5 py-1 rounded-full"><Clock className="w-3 h-3" /> 4 MIN AWAY</span>
                  </div>
                  <div className="h-48 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center mb-4 relative overflow-hidden">
                    {/* Simulated Map */}
                    <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale" />
                    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center relative z-10 shadow-[0_0_20px_rgba(239,68,68,0.8)] border-4 border-black">
                      <HospitalIcon />
                    </div>
                  </div>
                  <div className="text-sm text-white/70 font-medium">Unit 402 - Advanced Life Support</div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* First Aid Triage Cards */}
        <div className="mb-8">
          <h3 className="text-3xl font-bold font-heading mb-2">First Aid Triage</h3>
          <p className="text-white/50 mb-8">Immediate, life-saving protocols while you wait for the ambulance.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Heart Attack */}
            <GlassCard delay={0.1} glowColor="rgba(239, 68, 68, 0.15)" className="border-l-4 border-l-red-500">
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center mb-6">
                <HeartPulse className="w-6 h-6 text-red-500" />
              </div>
              <h4 className="text-xl font-bold mb-4">Heart Attack (Myocardial Infarction)</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0">1</span> Have the person sit down, rest, and try to keep calm.</li>
                <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0">2</span> Loosen any tight clothing.</li>
                <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-xs font-bold flex-shrink-0">3</span> Ask if they take chest pain medication (like nitroglycerin) and help them take it.</li>
                <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0">4</span> If trained, be prepared to begin CPR if they become unconscious.</li>
              </ul>
            </GlassCard>

            {/* Stroke */}
            <GlassCard delay={0.2} glowColor="rgba(59, 130, 246, 0.15)" className="border-l-4 border-l-blue-500">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
                <Brain className="w-6 h-6 text-blue-500" />
              </div>
              <h4 className="text-xl font-bold mb-4">Stroke (F.A.S.T. Assessment)</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex gap-3"><span className="font-bold text-blue-400 w-4">F</span> <strong>Face Drooping:</strong> Ask person to smile. Is one side drooping?</li>
                <li className="flex gap-3"><span className="font-bold text-blue-400 w-4">A</span> <strong>Arm Weakness:</strong> Ask to raise both arms. Does one drift downward?</li>
                <li className="flex gap-3"><span className="font-bold text-blue-400 w-4">S</span> <strong>Speech Difficulty:</strong> Ask to repeat a phrase. Is speech slurred?</li>
                <li className="flex gap-3"><span className="font-bold text-blue-400 w-4">T</span> <strong className="text-white">Time to call SOS immediately!</strong> Note the exact time symptoms started.</li>
              </ul>
            </GlassCard>

            {/* Epilepsy */}
            <GlassCard delay={0.3} glowColor="rgba(168, 85, 247, 0.15)" className="border-l-4 border-l-purple-500">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <h4 className="text-xl font-bold mb-4">Seizure / Epilepsy</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0">1</span> Gently ease the person to the floor and loosen ties/collars.</li>
                <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0">2</span> Turn them gently onto one side. This helps them breathe.</li>
                <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-bold flex-shrink-0">3</span> Clear the area around them of hard or sharp objects.</li>
                <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0">4</span> <strong>NEVER put anything in their mouth or try to hold them down.</strong></li>
              </ul>
            </GlassCard>

          </div>
        </div>

      </div>
    </section>
  );
}

function HospitalIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2V22M2 12H22" stroke="white" strokeWidth="4" strokeLinecap="round"/>
    </svg>
  );
}
