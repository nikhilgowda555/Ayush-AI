"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Ambulance, HeartPulse, Brain, Zap, PhoneCall, Clock, CheckCircle2, AlertTriangle, Loader2, WifiOff, ArrowRight, ShieldAlert, Activity } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export function EmergencyTriage() {
  const { t } = useTranslation();
  const [dispatchStatus, setDispatchStatus] = useState<"idle" | "locating" | "dispatching" | "en-route">("idle");
  const [isOffline, setIsOffline] = useState(false);
  
  const localizedScenarios = [
    { id: "cardiac", title: t.scenarios.cardiac.title, icon: HeartPulse, color: "red", desc: t.scenarios.cardiac.desc, urgency: "CRITICAL" as const, steps: [{ num: 1, action: t.scenarios.cardiac.s1, text: t.scenarios.cardiac.t1 }, { num: 2, action: t.scenarios.cardiac.s2, text: t.scenarios.cardiac.t2 }, { num: 3, action: t.scenarios.cardiac.s3, text: t.scenarios.cardiac.t3, critical: true }, { num: 4, action: t.scenarios.cardiac.s4, text: t.scenarios.cardiac.t4 }], warnings: [t.scenarios.cardiac.w1, t.scenarios.cardiac.w2] },
    { id: "stroke", title: t.scenarios.stroke.title, icon: Brain, color: "blue", desc: t.scenarios.stroke.desc, urgency: "CRITICAL" as const, steps: [{ num: 1, action: t.scenarios.stroke.s1, text: t.scenarios.stroke.t1 }, { num: 2, action: t.scenarios.stroke.s2, text: t.scenarios.stroke.t2 }, { num: 3, action: t.scenarios.stroke.s3, text: t.scenarios.stroke.t3 }, { num: 4, action: t.scenarios.stroke.s4, text: t.scenarios.stroke.t4, critical: true }], warnings: [t.scenarios.stroke.w1, t.scenarios.stroke.w2] },
    { id: "choking", title: t.scenarios.choking.title, icon: AlertTriangle, color: "orange", desc: t.scenarios.choking.desc, urgency: "CRITICAL" as const, steps: [{ num: 1, action: t.scenarios.choking.s1, text: t.scenarios.choking.t1 }, { num: 2, action: t.scenarios.choking.s2, text: t.scenarios.choking.t2 }, { num: 3, action: t.scenarios.choking.s3, text: t.scenarios.choking.t3, critical: true }, { num: 4, action: t.scenarios.choking.s4, text: t.scenarios.choking.t4 }], warnings: [t.scenarios.choking.w1] },
    { id: "seizure", title: t.scenarios.seizure.title, icon: Zap, color: "purple", desc: t.scenarios.seizure.desc, urgency: "HIGH" as const, steps: [{ num: 1, action: t.scenarios.seizure.s1, text: t.scenarios.seizure.t1 }, { num: 2, action: t.scenarios.seizure.s2, text: t.scenarios.seizure.t2 }, { num: 3, action: t.scenarios.seizure.s3, text: t.scenarios.seizure.t3, critical: true }, { num: 4, action: t.scenarios.seizure.s4, text: t.scenarios.seizure.t4 }], warnings: [t.scenarios.seizure.w1, t.scenarios.seizure.w2] }
  ];
  
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("cardiac");

  // Native Offline Listener
  useEffect(() => {
    // Check initial state
    setIsOffline(!window.navigator.onLine);

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleDispatch = () => {
    if (dispatchStatus !== "idle" || isOffline) return;
    
    setDispatchStatus("locating");
    
    setTimeout(() => {
      setDispatchStatus("dispatching");
      
      setTimeout(() => {
         // Re-check internet to ensure we didn't drop mid-fetch
         if (!window.navigator.onLine) {
            setDispatchStatus("idle");
            return;
         }
         setDispatchStatus("en-route");
      }, 2000);
    }, 1500);
  };

  const activeScenario = localizedScenarios.find(s => s.id === selectedScenarioId) || localizedScenarios[0];
  const ActiveIcon = activeScenario.icon;

  return (
    <section className="py-32 relative overflow-hidden min-h-screen">
      <div className={`absolute inset-0 bg-gradient-to-t transition-colors duration-1000 from-red-900/10 via-black to-black pointer-events-none ${isOffline ? "opacity-20 grayscale" : "opacity-100"}`} />
      
      <div className="max-w-[1400px] mx-auto px-6 relative z-10 flex flex-col pt-4">
        
        {/* Network & Safety Disclaimers */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
           {isOffline ? (
              <div className="flex-1 bg-neutral-900 border border-neutral-700/50 rounded-xl p-4 flex gap-3 text-neutral-300 text-sm shadow-xl">
                 <WifiOff className="w-5 h-5 text-neutral-500 flex-shrink-0" />
                 <div>
                    <strong className="text-white">{t.emergency.offlineWarning}</strong> {t.emergency.offlineDesc}
                 </div>
              </div>
           ) : (
              <div className="flex-1 bg-red-900/20 border border-red-500/30 rounded-xl p-4 flex gap-3 text-red-200 text-sm shadow-xl">
                 <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0" />
                 <div>
                    <strong>{t.emergency.disclaimerTitle}</strong> {t.emergency.disclaimerDesc}
                 </div>
              </div>
           )}
        </div>

        {/* SOS Ambulance Hero Display */}
        <div className="mb-12">
          <GlassCard glowColor={isOffline ? "rgba(255, 255, 255, 0.05)" : dispatchStatus === "en-route" ? "rgba(34, 197, 94, 0.4)" : "rgba(239, 68, 68, 0.4)"} className={`relative overflow-hidden p-8 md:p-12 transition-all duration-500 ${isOffline ? "border-neutral-800 bg-neutral-900/50" : dispatchStatus === "en-route" ? "border-green-500/50 bg-green-500/5" : "border-red-500/30 bg-red-500/5"}`}>
            {!isOffline && <div className={`absolute top-0 right-0 w-64 h-64 blur-[100px] rounded-full pointer-events-none transition-colors duration-500 ${dispatchStatus === "en-route" ? "bg-green-500/20" : "bg-red-500/20"}`} />}
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
              <div className="flex-1">
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-6 transition-colors duration-500 ${isOffline ? "border-neutral-700 bg-neutral-800 text-neutral-400" : dispatchStatus === "en-route" ? "border-green-500/50 bg-green-500/20 text-green-100" : "border-red-500/30 bg-red-500/20 text-red-100"}`}>
                  <span className={`w-2 h-2 rounded-full ${isOffline ? "bg-neutral-500" : dispatchStatus === "en-route" ? "bg-green-500 animate-ping" : "bg-red-500 animate-ping"}`} />
                  <span className={`text-xs font-bold tracking-wider uppercase ${isOffline ? "text-neutral-400" : dispatchStatus === "en-route" ? "text-green-400" : "text-red-400"}`}>
                     {isOffline ? t.emergency.systemOffline : t.emergency.criticalProtocol}
                  </span>
                </div>
                
                <h2 className={`text-5xl md:text-6xl font-black font-heading tracking-tighter mb-4 ${isOffline ? "text-white/50" : "text-white"}`}>
                  {t.emergency.callBtn}. <br/>
                  <span className={isOffline ? "text-neutral-500" : dispatchStatus === "en-route" ? "text-green-400" : "text-red-500"}>
                    {isOffline && t.emergency.connectionLost}
                    {!isOffline && dispatchStatus === "idle" && t.emergency.dispatching60s}
                    {!isOffline && dispatchStatus === "locating" && t.emergency.locating}
                    {!isOffline && dispatchStatus === "dispatching" && t.emergency.dispatching}
                    {!isOffline && dispatchStatus === "en-route" && t.emergency.enRoute}
                  </span>
                </h2>
                
                <p className={`text-lg mb-8 max-w-xl ${isOffline ? "text-white/30" : "text-white/50"}`}>
                  {isOffline ? t.emergency.gpsDescOffline : dispatchStatus === "en-route" ? t.emergency.gpsDescEnRoute : t.emergency.gpsDescOnline}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  {isOffline ? (
                     <button disabled className="flex items-center justify-center gap-3 bg-neutral-800 text-neutral-500 px-8 py-5 rounded-full font-bold text-lg cursor-not-allowed border border-neutral-700">
                       <WifiOff className="w-6 h-6" /> {t.emergency.localCalls}
                     </button>
                  ) : (
                    <>
                      {dispatchStatus === "idle" && (
                        <button onClick={handleDispatch} className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-5 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                          <Ambulance className="w-6 h-6 animate-pulse" /> {t.emergency.dispatchNow}
                        </button>
                      )}
                      {dispatchStatus === "locating" && (
                        <button disabled className="flex items-center justify-center gap-3 bg-red-600/50 text-white/80 px-8 py-5 rounded-full font-bold text-lg cursor-not-allowed">
                          <Loader2 className="w-6 h-6 animate-spin" /> {t.emergency.locatingGps}
                        </button>
                      )}
                      {dispatchStatus === "dispatching" && (
                        <button disabled className="flex items-center justify-center gap-3 bg-orange-600/80 text-white px-8 py-5 rounded-full font-bold text-lg cursor-not-allowed">
                          <Loader2 className="w-6 h-6 animate-spin" /> {t.emergency.unitAssigning}
                        </button>
                      )}
                      {dispatchStatus === "en-route" && (
                        <div className="flex items-center justify-center gap-3 bg-green-600 text-white px-8 py-5 rounded-full font-bold text-lg shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                          <CheckCircle2 className="w-6 h-6" /> {t.emergency.unitArriving}
                        </div>
                      )}
                    </>
                  )}
                  
                  <Link href="/telemedicine" className={`flex items-center justify-center gap-3 px-8 py-5 rounded-full font-bold text-lg transition-colors border ${isOffline ? "bg-transparent border-neutral-800 text-neutral-600 cursor-not-allowed pointer-events-none" : "bg-white/5 hover:bg-white/10 text-white border-white/10"}`}>
                    <PhoneCall className="w-6 h-6" /> {t.emergency.operator}
                  </Link>
                </div>
              </div>
              
              <div className="w-full md:w-1/3">
                <div className={`border rounded-3xl p-6 backdrop-blur-md transition-colors ${isOffline ? "bg-neutral-900/60 border-neutral-800" : "bg-black/60 border-white/10"}`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-white/50 uppercase tracking-widest">{t.emergency.nearestUnit}</span>
                    <span className={`flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${isOffline ? "bg-neutral-800 text-neutral-500" : dispatchStatus === "en-route" ? "bg-green-500/20 text-green-400" : "bg-white/10 text-white/60"}`}>
                      <Clock className="w-3 h-3" /> {isOffline ? t.emergency.disconnected : dispatchStatus === "en-route" ? t.emergency.away : t.emergency.scanning}
                    </span>
                  </div>
                  <div className={`h-48 rounded-xl border flex items-center justify-center mb-4 relative overflow-hidden transition-all duration-1000 ${isOffline ? "bg-neutral-900 border-neutral-800" : dispatchStatus === "en-route" ? "bg-green-900/20 border-green-500/30" : "bg-white/5 border-white/10"}`}>
                    <div className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${isOffline ? "opacity-10 grayscale" : dispatchStatus === "en-route" ? "opacity-60" : "opacity-30 grayscale"}`} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')" }} />
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 border-4 border-black transition-all ${isOffline ? "bg-neutral-700 shadow-none border-neutral-900 text-neutral-500" : dispatchStatus === "en-route" ? "bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.8)]" : dispatchStatus !== "idle" ? "bg-orange-500 animate-pulse" : "bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.8)]"}`}>
                      {isOffline ? <WifiOff className="w-5 h-5" /> : <Ambulance className="w-6 h-6" />}
                    </div>
                  </div>
                  <div className={`text-sm font-medium ${isOffline ? "text-neutral-500" : "text-white/70"}`}>
                     {isOffline ? t.emergency.radarDisabled : dispatchStatus === "en-route" ? t.emergency.navigating : t.emergency.waitingDispatch}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Dynamic First-Aid Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
           
           {/* Left Panel: Scenario Picker */}
           <div className="lg:col-span-4">
              <h3 className="text-2xl font-bold font-heading mb-2 flex items-center gap-2">
                <Activity className="w-6 h-6 text-orange-400" /> {t.emergency.title}
              </h3>
              <p className="text-white/50 mb-6 text-sm">{t.emergency.subtitle}</p>
              
              <div className="space-y-3">
                 {localizedScenarios.map((scenario) => {
                    const Icon = scenario.icon;
                    const isActive = selectedScenarioId === scenario.id;
                    const baseColorClass = 
                       scenario.color === "red" ? (isActive ? "bg-red-500/20 border-red-500" : "hover:bg-red-500/10 hover:border-red-500/50") :
                       scenario.color === "blue" ? (isActive ? "bg-blue-500/20 border-blue-500" : "hover:bg-blue-500/10 hover:border-blue-500/50") :
                       scenario.color === "orange" ? (isActive ? "bg-orange-500/20 border-orange-500" : "hover:bg-orange-500/10 hover:border-orange-500/50") :
                       (isActive ? "bg-purple-500/20 border-purple-500" : "hover:bg-purple-500/10 hover:border-purple-500/50");
                    
                    const textColorClass = 
                       scenario.color === "red" ? "text-red-400" :
                       scenario.color === "blue" ? "text-blue-400" :
                       scenario.color === "orange" ? "text-orange-400" : "text-purple-400";
                    
                    return (
                       <button 
                          key={scenario.id}
                          onClick={() => setSelectedScenarioId(scenario.id)}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-4 ${isActive ? "shadow-lg border-opacity-100" : "border-white/10 border-opacity-50"} ${baseColorClass}`}
                       >
                          <div className={`w-12 h-12 rounded-full flex shrink-0 items-center justify-center bg-black/50 border border-white/10 ${textColorClass}`}>
                             <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                             <div className="font-bold text-white mb-0.5">{scenario.title}</div>
                             <div className="text-xs text-white/50">{scenario.desc}</div>
                          </div>
                          <ChevronRight className={`w-5 h-5 transition-transform ${isActive ? `rotate-0 ${textColorClass}` : "rotate-0 text-white/20"} shrink-0`} />
                       </button>
                    );
                 })}
              </div>
           </div>

           {/* Right Panel: Step-by-Step Triage */}
           <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                 <motion.div 
                    key={activeScenario.id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                 >
                    <GlassCard 
                       glowColor={
                          activeScenario.color === "red" ? "rgba(239, 68, 68, 0.15)" : 
                          activeScenario.color === "blue" ? "rgba(59, 130, 246, 0.15)" :
                          activeScenario.color === "orange" ? "rgba(249, 115, 22, 0.15)" : "rgba(168, 85, 247, 0.15)"
                       }
                       className="p-8 border-white/10"
                    >
                       <div className="flex justify-between items-start mb-8 pb-6 border-b border-white/10">
                          <div>
                             <div className="flex items-center gap-3 mb-2">
                                <ActiveIcon className={`w-8 h-8 ${activeScenario.color === 'red' ? 'text-red-400' : activeScenario.color === 'blue' ? 'text-blue-400' : activeScenario.color === 'orange' ? 'text-orange-400' : 'text-purple-400'}`} />
                                <h3 className="text-3xl font-bold font-heading">{activeScenario.title}</h3>
                             </div>
                             <div className="text-white/50 font-mono text-sm uppercase tracking-widest">{activeScenario.desc}</div>
                          </div>
                          <div className={`px-3 py-1 rounded-md text-xs font-bold tracking-widest uppercase border ${activeScenario.urgency === 'CRITICAL' ? 'bg-red-500/20 text-red-500 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse' : 'bg-orange-500/20 text-orange-400 border-orange-500/30'}`}>
                             {activeScenario.urgency}
                          </div>
                       </div>
                                              <div className="space-y-6">
                           <h4 className="font-bold text-white/80 uppercase tracking-widest text-xs mb-2">{t.emergency.immediateSteps}</h4>
                          
                          {activeScenario.steps.map((step, i) => (
                             <div key={i} className="flex gap-4 items-start group">
                                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-sm border font-mono transition-colors ${step.critical ? 'bg-orange-500 text-white border-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.5)]' : 'bg-white/5 border-white/10 text-white/50 group-hover:bg-white/10 group-hover:text-white'}`}>
                                   {step.num}
                                </div>
                                <div className="flex-1 mt-1">
                                   <div className={`font-bold mb-1 ${step.critical ? 'text-orange-400' : 'text-white/90'}`}>{step.action}</div>
                                   <div className="text-white/60 text-sm leading-relaxed">{step.text}</div>
                                </div>
                             </div>
                          ))}
                       </div>

                        <div className="mt-8 pt-6 border-t border-white/10">
                           <h4 className="font-bold text-white/80 uppercase tracking-widest text-xs mb-4">{t.emergency.criticalWarnings}</h4>
                          <div className="space-y-2">
                             {activeScenario.warnings.map((warning, i) => (
                                <div key={i} className="bg-red-950/30 border border-red-500/20 p-3 rounded-lg flex items-start gap-3 text-red-200">
                                   <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                   <span className="text-sm font-medium">{warning}</span>
                                </div>
                             ))}
                          </div>
                       </div>

                    </GlassCard>
                 </motion.div>
              </AnimatePresence>
           </div>
        </div>

      </div>
    </section>
  );
}
// Required Lucide ChevronRight Import missing from earlier refactor
function ChevronRight(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
}
