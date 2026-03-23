"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Utensils, Droplets, Target, ActivitySquare } from "lucide-react";

export function PrecisionNutrition() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 via-black to-blue-900/10 pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 mb-6 focus:-outline-none">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold tracking-wider uppercase">Personalized For You</span>
            </div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold font-heading mb-4"
            >
              Precision Nutrition
            </motion.h2>
            <p className="text-lg text-white/50 max-w-2xl">
              AI-generated meal plans dynamically adjusted to your metabolic rate, lifestyle goals, and existing bloodwork logic. 
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          <GlassCard glowColor="rgba(34, 197, 94, 0.1)" className="lg:col-span-2 relative">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Utensils className="text-green-400" /> Today's Macro Split</h3>
            
            <div className="space-y-6">
              {[
                { label: "Protein", current: 120, target: 160, unit: "g", color: "bg-blue-500" },
                { label: "Carbs", current: 200, target: 250, unit: "g", color: "bg-green-500" },
                { label: "Fats", current: 45, target: 65, unit: "g", color: "bg-orange-500" }
              ].map((macro) => (
                <div key={macro.label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/70 font-medium">{macro.label}</span>
                    <span className="text-white/40">{macro.current} / {macro.target}{macro.unit}</span>
                  </div>
                  <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${macro.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${(macro.current / macro.target) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-green-500/5 border border-green-500/20 rounded-xl flex items-start gap-4">
              <div className="p-2 bg-green-500/20 rounded-full text-green-400">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-green-400 mb-1">AI Recommendation</h4>
                <p className="text-sm text-white/60">Noticeable deficit in Omega-3 index. Strongly consider adding salmon or flaxseeds to dinner tonight.</p>
              </div>
            </div>
          </GlassCard>

          <div className="flex flex-col gap-6">
            <GlassCard glowColor="transparent" className="flex-1 flex flex-col justify-center items-center text-center">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4">
                <Droplets className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold font-heading tracking-tighter mb-1">2.4<span className="text-xl text-white/30">L</span></div>
              <div className="text-white/50 text-sm">Hydration Goal: 3.5L</div>
            </GlassCard>
            
            <GlassCard glowColor="transparent" className="flex-1 flex flex-col justify-center items-center text-center">
              <div className="w-16 h-16 rounded-full bg-orange-500/10 text-orange-400 flex items-center justify-center mb-4">
                <ActivitySquare className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold font-heading tracking-tighter mb-1">1,450</div>
              <div className="text-white/50 text-sm">Calories Consumed</div>
            </GlassCard>
          </div>

        </div>

        <GlassCard glowColor="transparent" className="p-0 overflow-hidden border-white/10">
          <div className="p-6 border-b border-white/10 bg-white/5">
            <h3 className="font-bold text-lg">AI Meal Planner (Generated for today)</h3>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { meal: "Breakfast", name: "Oatmeal with Almonds & Blueberries", cal: "320 kcal" },
              { meal: "Lunch", name: "Grilled Chicken Quinoa Bowl", cal: "550 kcal" },
              { meal: "Dinner", name: "Baked Salmon with Steamed Asparagus", cal: "480 kcal" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-6 hover:bg-white/5 transition-colors">
                <div>
                  <div className="text-xs text-white/40 uppercase tracking-widest mb-1">{item.meal}</div>
                  <div className="font-medium text-white/80">{item.name}</div>
                </div>
                <div className="text-sm font-bold bg-white/10 px-3 py-1.5 rounded-full text-white/70">
                  {item.cal}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

      </div>
    </section>
  );
}
