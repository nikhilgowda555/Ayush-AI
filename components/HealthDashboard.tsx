"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Activity, Heart, Moon, Flame } from "lucide-react";

export function HealthDashboard() {
  return (
    <section id="dashboard" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">Health Intelligence</h2>
            <p className="text-lg text-white/50 max-w-xl">
              Real-time synchronization with your wearables. Predictive health scores based on your lifestyle, vitals, and genetic markers.
            </p>
          </div>
          <div className="mt-6 md:mt-0 text-right">
            <div className="text-sm text-white/40 uppercase tracking-widest mb-1">Overall Score</div>
            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 font-heading">
              94<span className="text-3xl text-white/20">/100</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard delay={0.1} glowColor="rgba(239, 68, 68, 0.1)">
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-red-500/10 rounded-xl">
                <Heart className="w-6 h-6 text-red-500" />
              </div>
              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">+2% Normal</span>
            </div>
            <div className="text-white/40 text-sm mb-1">Heart Rate (Avg)</div>
            <div className="text-3xl font-bold font-heading">68 <span className="text-lg text-white/30 font-normal">bpm</span></div>
            
            {/* Fake Activity Graph */}
            <div className="mt-6 h-12 flex items-end gap-1.5 opacity-60">
              {[40, 50, 45, 60, 80, 65, 55, 45, 40].map((h, i) => (
                <div key={i} className="flex-1 bg-red-500/40 rounded-t-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
          </GlassCard>

          <GlassCard delay={0.2} glowColor="rgba(59, 130, 246, 0.1)">
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Moon className="w-6 h-6 text-blue-500" />
              </div>
              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">+1h Quality</span>
            </div>
            <div className="text-white/40 text-sm mb-1">Deep Sleep</div>
            <div className="text-3xl font-bold font-heading">7h 24m</div>
            <div className="mt-6 h-12 flex items-end gap-1.5 opacity-60">
              {[70, 80, 85, 75, 90, 85, 70].map((h, i) => (
                <div key={i} className="flex-1 bg-blue-500/40 rounded-t-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
          </GlassCard>

          <GlassCard delay={0.3} glowColor="rgba(249, 115, 22, 0.1)">
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-orange-500/10 rounded-xl">
                <Flame className="w-6 h-6 text-orange-500" />
              </div>
              <span className="text-xs text-orange-400 bg-orange-400/10 px-2 py-1 rounded-full">On track</span>
            </div>
            <div className="text-white/40 text-sm mb-1">Active Energy</div>
            <div className="text-3xl font-bold font-heading">640 <span className="text-lg text-white/30 font-normal">kcal</span></div>
            <div className="mt-6 h-12 flex items-end gap-1.5 opacity-60">
              {[30, 40, 60, 50, 80, 40, 30].map((h, i) => (
                <div key={i} className="flex-1 bg-orange-500/40 rounded-t-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
          </GlassCard>

          <GlassCard delay={0.4} glowColor="rgba(168, 85, 247, 0.1)" className="bg-gradient-to-br from-purple-900/20 to-black">
            <div className="h-full flex flex-col justify-between">
              <div>
                <div className="text-white/40 text-sm mb-4">AI Lifestyle Suggestions</div>
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 flex-shrink-0" />
                    <p className="text-sm text-white/80">Your HRV suggests high stress. Consider a 10 min meditation today.</p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                    <p className="text-sm text-white/80">Hydration is down 15%. Drink 2 more glasses of water.</p>
                  </div>
                </div>
              </div>
              <button className="w-full mt-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors border border-white/10">
                View Detailed Analysis
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
