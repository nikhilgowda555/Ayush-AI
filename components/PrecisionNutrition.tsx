"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Utensils, Droplets, Target, ActivitySquare, Send, Paperclip, User, Microchip, Loader2, Image as ImageIcon, Save, CheckCircle2, ShieldAlert, HeartPulse, Moon } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNutritionChat, Message, useAuth, useReports, useNutrition, NutritionPlan, useAppStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/lib/i18n";

// Localized Indian Data Sets
const STANDARD_MEALS = [
  { meal: "Breakfast", name: "Ragi Idli with Sambar & Coconut Chutney", cal: "320 kcal", protein: "12g", reason: "High fiber start to stabilize morning glucose." },
  { meal: "Lunch", name: "2 Roti + Dal Tadka + Bhindi Sabzi", cal: "450 kcal", protein: "18g", reason: "Balanced macro-split for sustained afternoon energy." },
  { meal: "Snack", name: "Roasted Makhana (Fox Nuts) & Green Tea", cal: "110 kcal", protein: "4g", reason: "Antioxidant-rich, low-calorie crunch." },
  { meal: "Dinner", name: "Paneer Tikka Salad Bowl", cal: "380 kcal", protein: "24g", reason: "High protein, low carb for optimal overnight repair." }
];

const METABOLIC_MEALS = [
  { meal: "Breakfast", name: "Millet Dosa with Mint Chutney", cal: "280 kcal", protein: "10g", reason: "Low Glycemic Index to combat elevated HbA1c." },
  { meal: "Lunch", name: "Quinoa Dal Khichdi with Curd", cal: "390 kcal", protein: "16g", reason: "Complex carbs replacing white rice for insulin management." },
  { meal: "Snack", name: "Sprouted Moong Chaat", cal: "140 kcal", protein: "8g", reason: "Nutrient-dense protein hit without insulin spikes." },
  { meal: "Dinner", name: "Palak Paneer with 1 Bran Roti", cal: "350 kcal", protein: "22g", reason: "Iron & Protein rich, zero refined wheat." }
];

export function PrecisionNutrition() {
  const { t } = useTranslation();
  const { requireAuth } = useAuth();
  const { reports } = useReports();
  const { nutritionPlan, saveNutritionPlan } = useNutrition();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const { messages, addMessage } = useNutritionChat();
  const { chatQueries, addChatQuery } = useAppStore();
  const isPending = chatQueries.some(q => q.type === "nutrition" && q.status === "Pending Review");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending, isUploading]);

  // Read Vault Data to dynamically adjust Diet
  const hasMetabolicFlag = reports.some(r => r.title.toLowerCase().includes("diabet") || r.title.toLowerCase().includes("hba1c"));
  const activeMeals = hasMetabolicFlag ? METABOLIC_MEALS : STANDARD_MEALS;
  const isPlanSaved = nutritionPlan?.status === "active";

  const handleSavePlan = () => requireAuth(() => {
    if (isSaving || isPlanSaved) return;
    setIsSaving(true);
    
    setTimeout(() => {
      const newPlan: NutritionPlan = {
        id: "plan_" + Date.now(),
        createdAt: new Date().toISOString(),
        status: "active",
        hydration: 3.5,
        activityText: "10,000 Steps + 15m Sunlight",
        meals: activeMeals
      };
      
      saveNutritionPlan(newPlan);
      setIsSaving(false);
    }, 1500);
  });

  const handleSendText = () => requireAuth(() => {
    if (!query.trim() || isPending || isUploading) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: query };
    addMessage(userMsg);
    setQuery("");

    addChatQuery({
      id: Date.now().toString(),
      type: "nutrition",
      userMessage: query,
      aiDraft: `I've analyzed your query. Given your recent bloodwork markers, integrating this will safely net +12g Protein and +4g Fiber without spiking your glycemic load.`,
      status: "Pending Review",
      timestamp: new Date().toISOString(),
      structuredData: {
        macros: { calories: "180", protein: "12g", carbs: "8g", fat: "4g" }
      }
    });
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => requireAuth(() => {
    const file = e.target.files?.[0];
    if (!file) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: `Uploaded: ${file.name}`, isImage: true };
    addMessage(userMsg);

    addChatQuery({
      id: Date.now().toString(),
      type: "nutrition",
      userMessage: `Scanned Plate: ${file.name}`,
      aiDraft: "I've scanned the image. Looks like Masala Dosa with Chutney.\n\nEstimated Macros:\n• Calories: 420 kcal\n• Protein: 12g\n• Carbs: 65g\n• Fats: 14g\n\nI have automatically logged this to your daily intake!",
      status: "Pending Review",
      timestamp: new Date().toISOString(),
      structuredData: {
        macros: { calories: "420", protein: "12g", carbs: "65g", fat: "14g" }
      }
    });

    if (fileInputRef.current) fileInputRef.current.value = "";
  });

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 via-black to-blue-900/10 pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10 flex flex-col gap-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 mb-6 focus:-outline-none">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold tracking-wider uppercase">{t.nutrition.badge}</span>
            </div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold font-heading mb-4"
            >
              {t.nutrition.title}
            </motion.h2>
            <p className="text-lg text-white/50 max-w-2xl text-balance">
              {t.nutrition.subtitle}
            </p>
          </div>
          
          <div className="flex shrink-0">
             <button 
               onClick={handleSavePlan}
               disabled={isSaving || isPlanSaved}
               className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold transition-all ${isPlanSaved ? "bg-white/5 text-green-400 border border-green-500/30 cursor-default" : "bg-green-600 hover:bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]"}`}
             >
               {isSaving ? <><Loader2 className="w-5 h-5 animate-spin" /> {t.nutrition.engraving}</> : 
                isPlanSaved ? <><CheckCircle2 className="w-5 h-5" /> {t.nutrition.active}</> : 
                <><Save className="w-5 h-5" /> {t.nutrition.enact}</>}
             </button>
          </div>
        </div>

        {/* Global Safety Context Banner */}
        {hasMetabolicFlag && (
           <motion.div initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-5 flex gap-4 text-orange-200">
              <ShieldAlert className="w-6 h-6 text-orange-400 shrink-0" />
              <div>
                 <strong className="text-orange-400 font-bold mb-1 block">{t.nutrition.contextAlert}</strong>
                 <p className="text-sm">{t.nutrition.contextDesc} <span className="text-orange-100 font-bold opacity-75 ml-1">{t.nutrition.aiDraft}</span></p>
              </div>
           </motion.div>
        )}

        {/* Top Grid: Stats & Macros */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard glowColor="rgba(34, 197, 94, 0.1)" className="lg:col-span-2 relative">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Utensils className="text-green-400" /> {t.nutrition.targetMacros}</h3>
            
            <div className="space-y-6">
              {[
                { label: "Protein", current: 40, target: 120, unit: "g", color: "bg-blue-500" },
                { label: "Carbs (Complex)", current: 80, target: 150, unit: "g", color: "bg-green-500" },
                { label: "Healthy Fats", current: 20, target: 45, unit: "g", color: "bg-orange-500" }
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

            <div className="mt-8 p-4 bg-green-500/5 border border-green-500/20 rounded-xl flex items-start flex-col sm:flex-row gap-4">
              <div className="p-3 bg-green-500/20 rounded-full text-green-400 shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-green-400 mb-1 leading-none pt-1">{t.nutrition.lifestyleObj}</h4>
                <p className="text-sm text-white/60 leading-relaxed mt-2">{t.nutrition.lifestyleDesc}</p>
              </div>
            </div>
          </GlassCard>

          <div className="flex flex-col gap-6">
            <GlassCard glowColor="transparent" className="flex-1 flex flex-col justify-center items-center text-center hover:border-blue-500/30 transition-colors">
              <div className="w-14 h-14 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3">
                <Droplets className="w-7 h-7" />
              </div>
              <div className="text-4xl font-bold font-heading tracking-tighter mb-1">0.8<span className="text-xl text-white/30">L</span></div>
              <div className="text-white/50 text-xs font-bold uppercase tracking-widest mt-1">{t.nutrition.target} 3.5L</div>
            </GlassCard>
            
            <GlassCard glowColor="transparent" className="flex-1 flex flex-col justify-center items-center text-center hover:border-orange-500/30 transition-colors">
              <div className="w-14 h-14 rounded-full bg-orange-500/10 text-orange-400 flex items-center justify-center mb-3">
                <Moon className="w-7 h-7" />
              </div>
              <div className="text-4xl font-bold font-heading tracking-tighter mb-1">6h 12m</div>
              <div className="text-white/50 text-xs font-bold uppercase tracking-widest mt-1">{t.nutrition.sleepLogged}</div>
            </GlassCard>
          </div>
        </div>

        {/* Bottom Grid: Chatbox & Meals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* AI Dietitian Chatbox */}
          <GlassCard glowColor="rgba(59, 130, 246, 0.1)" className="p-0 flex flex-col h-[550px] border border-white/10 overflow-hidden">
            <div className="p-5 border-b border-white/10 bg-white/5 flex items-center gap-4">
              <div className="p-2.5 bg-blue-500/20 rounded-full text-blue-400">
                <Microchip className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-blue-400 tracking-widest uppercase mb-0.5">{t.nutrition.liveAgent}</div>
                <h3 className="font-bold text-white/90">{t.nutrition.aiDietitian}</h3>
              </div>
            </div>
            
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-none">
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    <div className="flex-shrink-0 mt-1">
                      {msg.role === 'user' ? (
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70"><User className="w-4 h-4" /></div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400"><Microchip className="w-4 h-4" /></div>
                      )}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${msg.role === 'user' ? 'bg-white/10 border border-white/5 text-white/90' : 'bg-blue-500/10 border border-blue-500/20 text-blue-100'}`}>
                      {msg.isImage && <ImageIcon className="w-5 h-5 mb-2 text-white/50" />}
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
                
                {isPending && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[85%]">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                        <ShieldAlert className="w-4 h-4 animate-pulse" />
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-orange-500/5 border border-orange-500/10 text-xs text-orange-400">
                       <div className="font-bold uppercase tracking-widest mb-1">Expert Review in Progress</div>
                       Awaiting Clinical Nutritionist verification to ensure dietary safety.
                    </div>
                  </motion.div>
                )}
                <div ref={endOfMessagesRef} />
              </AnimatePresence>
            </div>
            
            {/* Chat Input */}
            <div className="p-4 bg-black/40 border-t border-white/10">
              <div className="relative flex items-center bg-white/5 border border-white/10 rounded-xl px-2 py-1.5 focus-within:border-blue-500/50 transition-colors">
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload}
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isPending || isUploading}
                  className="p-2.5 text-white/40 hover:text-white transition-colors cursor-pointer"
                  title="Upload Food Plate Photo"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendText()}
                  placeholder={t.nutrition.placeholder}
                  className="flex-1 bg-transparent border-none outline-none text-sm px-3 py-2.5 text-white placeholder:text-white/30"
                  disabled={isPending || isUploading}
                />
                <button 
                  onClick={handleSendText}
                  disabled={query.length === 0 || isPending || isUploading}
                  className={`p-2.5 rounded-lg transition-all ${query.length > 0 ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" : "text-white/30"}`}
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </GlassCard>

          {/* AI Meal Planner Generation */}
          <GlassCard glowColor="transparent" className="p-0 overflow-hidden border-white/10 h-[550px] flex flex-col">
            <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
              <div>
                 <h3 className="font-bold text-lg">{t.nutrition.intelMatrix}</h3>
                 <p className="text-xs text-white/50 bg-white/5 inline-block px-2 py-1 rounded-md mt-2">{t.nutrition.localized}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0">
                 <Utensils className="w-5 h-5" />
              </div>
            </div>
            
            <div className="divide-y divide-white/5 flex-1 overflow-y-auto scrollbar-none pb-4">
              {activeMeals.map((item, i) => (
                <div key={i} className="flex justify-between items-center p-6 hover:bg-white/5 transition-colors group">
                  <div className="flex-1 pr-4">
                    <div className="text-xs text-green-400 uppercase tracking-widest font-bold mb-1.5">{item.meal}</div>
                    <div className="font-bold text-white/90 text-lg mb-1">{item.name}</div>
                    <div className="text-sm text-white/40 leading-relaxed font-medium line-clamp-2">{item.reason}</div>
                  </div>
                  <div className="text-right shrink-0">
                     <div className="text-lg font-bold font-mono text-white/80">{item.cal}</div>
                     <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mt-1">{item.protein} {t.nutrition.pro}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t border-white/10 bg-black/40 text-center">
               <p className="text-xs text-white/40 italic">{t.nutrition.disclaimer}</p>
            </div>
          </GlassCard>

        </div>
      </div>
    </section>
  );
}
