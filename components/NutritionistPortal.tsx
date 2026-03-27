"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { CheckCircle2, XCircle, AlertTriangle, FileSignature, HelpCircle, Leaf, UserPlus, Clock } from "lucide-react";
import { useState } from "react";
import { useAppStore } from "@/lib/store";

export function NutritionistPortal() {
  const { chatQueries, verifyChatQuery } = useAppStore();
  const [activeQueryId, setActiveQueryId] = useState<string | null>(null);
  const [nutritionistNote, setNutritionistNote] = useState("");
  
  // Filter only pending nutrition queries
  const pendingQueries = chatQueries.filter(q => q.type === "nutrition" && q.status === "Pending Review");
  const activeQuery = chatQueries.find(q => q.id === activeQueryId);

  const handleSignOff = (status: "Verified" | "Rejected" | "Further Review Needed") => {
    if (!activeQuery) return;
    verifyChatQuery(activeQuery.id, status, nutritionistNote);
    setActiveQueryId(null);
    setNutritionistNote("");
  };

  return (
    <div className="pt-32 pb-24 text-white max-w-[1500px] mx-auto px-6 relative z-10">
      
      {/* Nutritionist Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 mb-4 text-xs font-bold tracking-widest uppercase">
            <Leaf className="w-3 h-3" /> Secure Nutritionist Gateway
          </div>
          <h1 className="text-4xl font-bold font-heading">Dr. Anjali Desai</h1>
          <p className="text-white/50 text-sm mt-1">Chief Clinical Nutritionist • License #NIN-4421</p>
        </div>
        
        <div className="flex items-center gap-4 mt-6 md:mt-0">
          <div className="text-right">
             <div className="text-xs text-white/40 uppercase tracking-widest">Pending Consults</div>
             <div className="text-3xl font-bold text-orange-400">{pendingQueries.length}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[700px]">
        {/* Left Column: Queue */}
        <div className="lg:col-span-4 flex flex-col gap-4 overflow-y-auto pr-2 scrollbar-none h-full">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white/80 sticky top-0 bg-black/80 backdrop-blur-md z-10 py-2">
            <AlertTriangle className="w-5 h-5 text-orange-400" /> Action Required
          </h2>
          
          {pendingQueries.length === 0 && (
            <div className="p-8 text-center text-white/40 border border-dashed border-white/10 rounded-2xl flex flex-col items-center">
               <CheckCircle2 className="w-10 h-10 text-green-500/30 mb-3" />
               <p>Inbox zero. All dietary plans verified.</p>
            </div>
          )}

          <AnimatePresence>
            {pendingQueries.map(query => (
              <motion.div
                key={query.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, height: 0 }}
                onClick={() => setActiveQueryId(query.id)}
              >
                <GlassCard glowColor={activeQueryId === query.id ? "rgba(34, 197, 94, 0.2)" : "transparent"} className={`p-5 cursor-pointer flex flex-col gap-3 group transition-all ${activeQueryId === query.id ? "bg-green-900/10 border-green-500/50" : "hover:bg-white/5 border-white/10"}`}>
                   <div className="flex justify-between items-start">
                     <h3 className="font-bold text-sm tracking-wide text-white group-hover:text-green-300 transition-colors line-clamp-1">Dietary Request</h3>
                     <span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded uppercase font-bold shadow-[0_0_10px_rgba(239,68,68,0.3)]">Review</span>
                   </div>
                   <div className="text-xs text-white/40 line-clamp-2">"{query.userMessage}"</div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Right Column: Active Case Workspace */}
        <div className="lg:col-span-8 h-full bg-black/40 border border-white/10 rounded-3xl overflow-hidden flex flex-col">
          {activeQuery ? (
            <>
               <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center backdrop-blur-3xl">
                  <div>
                    <h2 className="text-xl font-bold font-heading">Patient Dietary Query</h2>
                    <p className="text-xs text-white/50 mt-1 flex items-center gap-2">
                       <UserPlus className="w-3 h-3 text-green-400" /> Patient UID: pat_{activeQuery.id.substring(4, 9)} • <Clock className="w-3 h-3 text-white/30 ml-2" /> {new Date(activeQuery.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
               </div>
               
               <div className="p-6 overflow-y-auto flex-1 scrollbar-none space-y-6">
                  
                  {/* User Input */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                     <div className="text-xs text-white/40 uppercase tracking-widest font-bold mb-2">Patient Prompt / Input</div>
                     <p className="text-white text-lg font-medium">"{activeQuery.userMessage}"</p>
                  </div>

                  {/* AI Output Draft */}
                  <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-5">
                     <div className="text-xs text-green-400 uppercase tracking-widest font-bold mb-2 break-normal flex items-center gap-2">
                       <Leaf className="w-4 h-4" /> AI Generated Nutritional Guidance (Pending Approval)
                     </div>
                     <p className="text-white/80 text-sm leading-relaxed whitespace-pre-line">{activeQuery.aiDraft}</p>

                     {activeQuery.structuredData && activeQuery.structuredData.macros && (
                        <div className="mt-4 grid grid-cols-4 gap-3">
                           <div className="bg-black/40 p-3 rounded-xl border border-white/5 text-center">
                              <div className="text-xs text-orange-400 uppercase tracking-widest">Calories</div>
                              <div className="font-bold text-lg">{activeQuery.structuredData.macros.calories}</div>
                           </div>
                           <div className="bg-black/40 p-3 rounded-xl border border-white/5 text-center">
                              <div className="text-xs text-blue-400 uppercase tracking-widest">Protein</div>
                              <div className="font-bold text-lg">{activeQuery.structuredData.macros.protein}</div>
                           </div>
                           <div className="bg-black/40 p-3 rounded-xl border border-white/5 text-center">
                              <div className="text-xs text-yellow-400 uppercase tracking-widest">Carbs</div>
                              <div className="font-bold text-lg">{activeQuery.structuredData.macros.carbs}</div>
                           </div>
                           <div className="bg-black/40 p-3 rounded-xl border border-white/5 text-center">
                              <div className="text-xs text-red-400 uppercase tracking-widest">Fat</div>
                              <div className="font-bold text-lg">{activeQuery.structuredData.macros.fat}</div>
                           </div>
                        </div>
                     )}
                  </div>
               </div>

               {/* Action Toolbar */}
               <div className="border-t border-white/10 bg-black/60 backdrop-blur-md flex flex-col">
                 
                 <div className="p-4 border-b border-white/5">
                   <label className="text-xs text-green-400 font-bold uppercase tracking-widest block mb-2">Clinical Nutritionist Notes</label>
                   <textarea 
                     value={nutritionistNote}
                     onChange={(e) => setNutritionistNote(e.target.value)}
                     placeholder="Add strict macro adjustments, potential allergen flags, or verify the safety of this plan..." 
                     className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-green-500/50 transition-colors min-h-[80px]"
                   />
                 </div>

                 <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                   <div className="text-xs text-white/30 hidden md:block">
                     By signing off, you accept professional responsibility for this dietary guidance.
                   </div>
                   <div className="flex gap-3 flex-wrap justify-end w-full md:w-auto">
                      <button 
                        onClick={() => handleSignOff("Rejected")}
                        className="px-5 py-2.5 rounded-lg border border-red-500/50 text-red-400 hover:bg-red-500/10 font-bold transition-colors flex items-center gap-2 text-sm"
                      >
                        <XCircle className="w-4 h-4" /> Reject Draft
                      </button>
                      <button 
                        onClick={() => handleSignOff("Further Review Needed")}
                        className="px-5 py-2.5 rounded-lg border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 font-bold transition-colors flex items-center gap-2 text-sm"
                      >
                        <HelpCircle className="w-4 h-4" /> Request Adjustments
                      </button>
                      <button 
                        onClick={() => handleSignOff("Verified")}
                        className="px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold transition-colors shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center gap-2 text-sm"
                      >
                        <FileSignature className="w-4 h-4" /> Verify & Send to Patient
                      </button>
                   </div>
                 </div>
               </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-white/20">
               <Leaf className="w-16 h-16 text-white/5 mb-4" />
               <p>Select a pending nutrition query securely sign off on it.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
