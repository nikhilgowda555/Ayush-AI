"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Ambulance, CalendarClock, FileText, ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight, Activity, Clock, Sparkles, ShieldCheck, UserPlus, Stethoscope, ChevronRight, Plus, MapPin, Utensils, Droplets } from "lucide-react";
import { useReports, useAppStore, useAppointments, useNutrition } from "@/lib/store";
import { useTranslation } from "@/lib/i18n";
import Link from "next/link";

export function HealthDashboard() {
  const { t } = useTranslation();
  const { reports } = useReports();
  const { user } = useAppStore();
  const { appointments, doctors } = useAppointments();
  const { nutritionPlan } = useNutrition();
  
  const upcomingAppointments = appointments.filter(a => a.status === "upcoming");
  const upcomingDoctor = upcomingAppointments.length > 0 ? doctors.find(d => d.id === upcomingAppointments[0].doctorId) : null;
  
  const pendingCount = reports.filter(r => r.approvalStatus === "Pending Doctor Verification").length;
  const verifiedCount = reports.filter(r => r.approvalStatus === "Verified by Doctor").length;
  const followUpCount = reports.filter(r => r.approvalStatus === "Further Review Needed").length;

  // Flatten and Chronologically Sort all Audit Trails for the Timeline
  const timelineEvents = reports.flatMap(r => 
    (r.auditTrail || []).map(log => ({
      ...log,
      reportTitle: r.title,
      reportId: r.id
    }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Extract all flagged biomarkers for the Insights Snapshot
  const flaggedInsights = reports
    .filter(r => r.approvalStatus === "Verified by Doctor" || r.approvalStatus === "Auto-verified")
    .flatMap(r => 
      r.biomarkers
        .filter(b => b.status !== "normal")
        .map(b => ({
          ...b,
          reportTitle: r.title,
          date: r.date,
          isVerified: r.approvalStatus === "Verified by Doctor" || r.approvalStatus === "Auto-verified"
        }))
    );

  return (
    <section id="dashboard" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />
      <div className="max-w-[1500px] mx-auto px-6 relative z-10">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-white/10 pb-8 mt-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 mb-4 text-xs font-bold tracking-widest uppercase">
              <ShieldCheck className="w-4 h-4" /> {t.dashboard.sessionActive}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-2">{t.dashboard.welcome}, {user?.name || "Patient"}</h2>
            <p className="text-lg text-white/50 max-w-xl">
              {t.dashboard.subWelcome} {reports.length} {t.dashboard.subWelcome2}
            </p>
          </div>
          
          <div className="mt-8 md:mt-0">
             {pendingCount > 0 ? (
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-4 flex items-center gap-4 shadow-[0_0_30px_rgba(249,115,22,0.1)]">
                   <div className="w-12 h-12 bg-orange-500/20 text-orange-400 rounded-xl flex items-center justify-center animate-pulse">
                     <AlertTriangle className="w-6 h-6" />
                   </div>
                   <div>
                     <div className="text-sm font-bold text-orange-400 uppercase tracking-widest">{t.dashboard.nextStep}</div>
                     <div className="text-white/80 text-sm">{t.dashboard.awaitingDocs} {pendingCount} {t.dashboard.scans}.</div>
                   </div>
                </div>
             ) : followUpCount > 0 ? (
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4 flex items-center gap-4 shadow-[0_0_30px_rgba(234,179,8,0.1)]">
                   <div className="w-12 h-12 bg-yellow-500/20 text-yellow-400 rounded-xl flex items-center justify-center animate-pulse">
                     <Stethoscope className="w-6 h-6" />
                   </div>
                   <div>
                     <div className="text-sm font-bold text-yellow-400 uppercase tracking-widest">{t.dashboard.followUp}</div>
                     <div className="text-white/80 text-sm">{t.dashboard.clinicianAction} {followUpCount} {t.dashboard.files}.</div>
                   </div>
                </div>
             ) : (
                <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-4 flex items-center gap-4 shadow-[0_0_30px_rgba(34,197,94,0.1)]">
                   <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-xl flex items-center justify-center">
                     <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <div>
                     <div className="text-sm font-bold text-green-400 uppercase tracking-widest">{t.dashboard.allClear}</div>
                     <div className="text-white/80 text-sm">{t.dashboard.vaultVerified}</div>
                   </div>
                </div>
             )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Health Insights Snapshot */}
            <div className="space-y-4">
               <div className="flex items-center justify-between border-b border-white/10 pb-2">
                 <h3 className="text-xl font-bold font-heading flex items-center gap-2 text-white/90">
                   <Sparkles className="w-5 h-5 text-purple-400" /> {t.dashboard.aiInsights}
                 </h3>
                 <span className="text-[10px] uppercase bg-black/50 px-2 py-1 rounded border border-white/10 text-white/40 tracking-widest">{t.safety.consultDoctor}</span>
               </div>
               
               {flaggedInsights.length === 0 ? (
                 <GlassCard glowColor="rgba(34, 197, 94, 0.1)" className="p-8 text-center flex flex-col items-center">
                    <CheckCircle2 className="w-12 h-12 text-green-400/50 mb-4" />
                    <h4 className="text-lg font-bold text-white/90 mb-1">{t.dashboard.noCritical}</h4>
                    <p className="text-white/50 text-sm">{t.dashboard.noCriticalDesc}</p>
                 </GlassCard>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {flaggedInsights.slice(0, 4).map((insight, i) => (
                      <GlassCard 
                        key={i} 
                        delay={0.1 * i}
                        glowColor={insight.status === 'critical' ? 'rgba(239, 68, 68, 0.15)' : insight.status === 'high' ? 'rgba(249, 115, 22, 0.1)' : 'rgba(234, 179, 8, 0.1)'}
                        className={`p-5 border ${insight.status === 'critical' ? 'border-red-500/30 bg-red-900/10' : 'border-white/10 hover:bg-white/5'} transition-colors relative overflow-hidden group`}
                      >
                         <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full translate-x-12 -translate-y-12" />
                         
                         <div className="flex justify-between items-start mb-4">
                           <div className="font-bold text-white/90 truncate pr-4 text-sm">{insight.name}</div>
                           {insight.status === 'critical' ? (
                             <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-bold uppercase shadow-[0_0_10px_rgba(220,38,38,0.5)] animate-pulse shrink-0">{t.dashboard.criticalAlert}</span>
                           ) : (
                             <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase shrink-0 ${insight.status === 'high' ? 'bg-orange-500/20 text-orange-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{insight.status}</span>
                           )}
                         </div>
                         
                         <div className="flex items-end gap-2 mb-4">
                           <div className="text-3xl font-bold font-mono tracking-tighter">{insight.value}</div>
                           <div className="text-sm text-white/40 font-mono mb-1">{insight.unit}</div>
                         </div>
                         
                         <div className="w-full bg-black/40 p-2.5 rounded-lg border border-white/5 mt-auto">
                            <div className="flex items-center gap-1.5 text-xs text-white/30 truncate">
                              {insight.isVerified ? <CheckCircle2 className="w-3 h-3 text-green-400" /> : <ShieldAlert className="w-3 h-3 text-orange-400" />} 
                              <span>{t.dashboard.extractedFrom} {insight.reportTitle} • <span className="font-mono">{insight.date}</span></span>
                            </div>
                         </div>
                      </GlassCard>
                    ))}
                 </div>
               )}
            </div>

            {/* Recent Medical Vault Cache */}
            <div className="space-y-4 pt-6">
               <div className="flex items-center justify-between border-b border-white/10 pb-2">
                 <h3 className="text-xl font-bold font-heading flex items-center gap-2 text-white/90">
                   <FileText className="w-5 h-5 text-blue-400" /> {t.dashboard.linkedDocs}
                 </h3>
                 <Link href="/vault" className="text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                   {t.dashboard.openVault} <ArrowRight className="w-4 h-4" />
                 </Link>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {reports.slice(0, 4).map((report, i) => (
                   <Link href="/vault" key={report.id} className="block outline-none group">
                     <GlassCard 
                       delay={0.2 + (i * 0.1)} 
                       glowColor="rgba(59, 130, 246, 0.1)" 
                       className="p-5 h-full border-white/10 group-hover:bg-white/5 group-hover:border-blue-500/30 transition-all duration-300"
                     >
                        <div className="flex justify-between items-start mb-3">
                           <h4 className="font-bold text-sm text-white group-hover:text-blue-300 transition-colors line-clamp-1 pr-2">{report.title}</h4>
                           <span className="text-xs font-mono text-white/30 shrink-0">{report.date}</span>
                        </div>
                        <p className="text-xs text-white/50 line-clamp-2 mb-4 h-8">{report.summary}</p>
                        
                        <div className="flex justify-between items-center mt-auto border-t border-white/5 pt-3">
                           <div className="text-[10px] uppercase font-bold tracking-widest text-white/30">{report.biomarkers.length} {t.dashboard.markers}</div>
                           {report.approvalStatus === "Pending Doctor Verification" ? (
                             <span className="text-orange-400 text-[10px] font-bold uppercase flex items-center gap-1"><Clock className="w-3 h-3" /> {t.dashboard.evaluating}</span>
                           ) : report.approvalStatus === "Verified by Doctor" ? (
                             <span className="text-green-400 text-[10px] font-bold uppercase flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> {t.dashboard.signedOff}</span>
                           ) : report.approvalStatus === "Further Review Needed" ? (
                             <span className="text-yellow-400 text-[10px] font-bold uppercase flex items-center gap-1"><Stethoscope className="w-3 h-3" /> {t.dashboard.requiresAction}</span>
                           ) : (
                             <span className="text-blue-400 text-[10px] font-bold uppercase flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> {t.dashboard.validated}</span>
                           )}
                        </div>
                     </GlassCard>
                   </Link>
                 ))}
                 
                 <Link href="/vault" className="block outline-none group">
                    <div className="h-full min-h-[140px] rounded-2xl border-2 border-dashed border-white/10 bg-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all flex flex-col items-center justify-center text-white/40 hover:text-blue-400 gap-2 p-4 cursor-pointer">
                       <Plus className="w-6 h-6" />
                       <span className="text-sm font-bold">{t.dashboard.addReport}</span>
                    </div>
                 </Link>
               </div>
            </div>

            {/* Quick Care Actions */}
            <div className="space-y-4 pt-6">
               <h3 className="text-xl font-bold font-heading flex items-center gap-2 text-white/90 border-b border-white/10 pb-2">
                 <Activity className="w-5 h-5 text-red-400" /> {t.dashboard.activeCare}
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {upcomingAppointments.length > 0 ? (
                    upcomingAppointments[0].type === "in-person" ? (
                      <div className="block outline-none group cursor-default">
                        <GlassCard glowColor="rgba(249, 115, 22, 0.3)" className="h-full p-6 border-orange-500/30 hover:border-orange-500/60 transition-colors flex items-center gap-4 bg-gradient-to-r from-orange-900/20 to-transparent">
                           <div className="w-12 h-12 bg-orange-500 text-white rounded-2xl flex flex-shrink-0 items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.5)] bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')] bg-cover bg-center overflow-hidden border-2 border-orange-400">
                             <div className="absolute w-full h-full bg-black/40 flex items-center justify-center">
                               <MapPin className="w-5 h-5 drop-shadow-md" />
                             </div>
                           </div>
                           <div className="flex-1">
                             <div className="font-bold text-white/90">{t.dashboard.clinicVisit} {upcomingAppointments[0].doctorName}</div>
                             <div className="text-xs text-orange-400 mt-1 font-bold">{upcomingAppointments[0].date} {t.dashboard.at} {upcomingAppointments[0].time}</div>
                             <div className="text-xs text-white/40 mt-1 truncate max-w-[200px]">{upcomingDoctor?.hospital || "Medical Center"} • 5.2 km {t.dashboard.awayStatus}</div>
                           </div>
                        </GlassCard>
                      </div>
                    ) : (
                      <Link href={`/room/${upcomingAppointments[0].id}`} className="block outline-none group">
                        <GlassCard glowColor="rgba(168, 85, 247, 0.3)" className="h-full p-6 border-purple-500/30 group-hover:border-purple-500/60 transition-colors flex items-center gap-4 bg-gradient-to-r from-purple-900/20 to-transparent">
                           <div className="w-12 h-12 bg-purple-600 text-white rounded-2xl flex flex-shrink-0 items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                             <CalendarClock className="w-6 h-6" />
                           </div>
                           <div>
                             <div className="font-bold text-white/90 group-hover:text-purple-300 transition-colors">{t.dashboard.joinCall} {upcomingAppointments[0].doctorName}</div>
                             <div className="text-xs text-purple-400 mt-1 font-bold">{upcomingAppointments[0].date} {t.dashboard.at} {upcomingAppointments[0].time}</div>
                           </div>
                           <ChevronRight className="w-4 h-4 text-white/20 ml-auto group-hover:text-white/60 transition-colors" />
                        </GlassCard>
                      </Link>
                    )
                  ) : (
                    <Link href="/telemedicine" className="block outline-none group">
                      <GlassCard glowColor="rgba(59, 130, 246, 0.2)" className="h-full p-6 border-blue-500/20 group-hover:border-blue-500/50 hover:bg-blue-900/10 transition-colors flex items-center gap-4">
                         <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex flex-shrink-0 items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                           <CalendarClock className="w-6 h-6" />
                         </div>
                         <div>
                           <div className="font-bold text-white/90 group-hover:text-blue-300 transition-colors">{t.dashboard.bookTelemed}</div>
                           <div className="text-xs text-white/50 mt-1">{t.dashboard.noConsults}</div>
                         </div>
                         <ChevronRight className="w-4 h-4 text-white/20 ml-auto group-hover:text-white/60 transition-colors" />
                      </GlassCard>
                    </Link>
                  )}

                  <Link href="/emergency" className="block outline-none group">
                    <GlassCard glowColor="rgba(239, 68, 68, 0.3)" className="h-full p-6 border-red-500/30 group-hover:border-red-500/60 transition-colors flex items-center gap-4 bg-gradient-to-r from-red-950/20 to-transparent">
                       <div className="w-12 h-12 bg-red-600 text-white rounded-2xl flex flex-shrink-0 items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                         <Ambulance className="w-6 h-6" />
                       </div>
                       <div className="flex-1">
                         <div className="font-bold text-white/90 group-hover:text-red-300 transition-colors flex items-center gap-2">
                           {t.dashboard.sosProtocol}
                           <span className="relative flex h-2 w-2 mt-0.5">
                             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                             <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                           </span>
                         </div>
                         <div className="text-xs text-white/50 mt-1">{t.dashboard.offlineGuidance}</div>
                       </div>
                       <ChevronRight className="w-4 h-4 text-white/20 ml-auto group-hover:text-white/60 transition-colors" />
                    </GlassCard>
                  </Link>
               </div>
            </div>

            {/* AI Health Coach Integration */}
            {nutritionPlan?.status === "active" && (
               <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <h2 className="text-xl font-bold font-heading mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-green-400" /> {t.dashboard.activeProtocol}
                  </h2>
                  <GlassCard glowColor="rgba(34, 197, 94, 0.15)" className="p-0 overflow-hidden border-green-500/20">
                     <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
                        <Link href="/nutrition" className="p-6 hover:bg-white/5 transition-colors group">
                           <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                              <Utensils className="w-5 h-5" />
                           </div>
                           <div className="text-sm text-white/50 uppercase tracking-widest font-bold mb-1">{t.dashboard.todayMeals}</div>
                           <div className="font-bold text-white/90">{nutritionPlan.meals[0]?.name}</div>
                           <div className="text-xs text-green-400 mt-1">+{nutritionPlan.meals.length - 1} {t.dashboard.moreScheduled}</div>
                        </Link>
                        <div className="p-6">
                           <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
                              <Droplets className="w-5 h-5" />
                           </div>
                           <div className="text-sm text-white/50 uppercase tracking-widest font-bold mb-1">{t.dashboard.hydrationTarget}</div>
                           <div className="font-bold text-white/90">{nutritionPlan.hydration}L {t.dashboard.dailyVol}</div>
                           <div className="h-1.5 w-full bg-white/10 rounded-full mt-3 overflow-hidden">
                              <div className="h-full bg-blue-500 rounded-full w-1/4" />
                           </div>
                        </div>
                        <div className="p-6">
                           <div className="w-10 h-10 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center mb-4">
                              <Activity className="w-5 h-5" />
                           </div>
                           <div className="text-sm text-white/50 uppercase tracking-widest font-bold mb-1">{t.dashboard.aiObjective}</div>
                           <div className="font-bold text-white/90 text-sm leading-snug">{nutritionPlan.activityText}</div>
                        </div>
                     </div>
                  </GlassCard>
               </div>
            )}

          </div>

          {/* Right Sidebar: Longitudinal Timeline */}
          <div className="lg:col-span-4 h-full">
            <GlassCard delay={0.3} className="h-full min-h-[600px] border-white/10 bg-black/60 p-6 flex flex-col sticky top-24">
               <h3 className="text-xl font-bold font-heading mb-6 flex items-center gap-2 text-white/90">
                 <Clock className="w-5 h-5 text-gray-400" /> {t.dashboard.longTimeline}
               </h3>
               
               <div className="flex-1 overflow-y-auto pr-4 scrollbar-none relative">
                 {timelineEvents.length === 0 ? (
                   <div className="flex flex-col items-center justify-center h-full text-center text-white/40">
                     <span className="text-4xl mb-4">🩺</span>
                     <p className="max-w-[200px] text-sm leading-relaxed">{t.dashboard.emptyTimeline}</p>
                   </div>
                 ) : (
                   <div className="space-y-6">
                     <div className="absolute left-[11px] top-4 bottom-4 w-px bg-gradient-to-b from-blue-500/50 via-white/10 to-transparent" />
                     
                     <AnimatePresence>
                       {timelineEvents.map((event, idx) => (
                         <motion.div 
                           key={`${event.reportId}-${idx}`}
                           initial={{ opacity: 0, x: 20 }}
                           animate={{ opacity: 1, x: 0 }}
                           transition={{ delay: idx * 0.1 }}
                           className="relative pl-8 group"
                         >
                           <div className={`absolute left-0 w-6 h-6 rounded-full border-4 border-black outline outline-1 outline-white/10 flex items-center justify-center z-10 
                              ${event.action.includes('Approved') || event.action.includes('Verified') ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]' :
                                event.action.includes('Reject') || event.action.includes('Not Approved') ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]' :
                                event.action.includes('Follow-up') ? 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]' :
                                'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]'}`} 
                           />
                           
                           <div className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors">
                              <div className="flex justify-between items-start mb-1">
                                <span className="text-xs font-mono text-white/40">{new Date(event.date).toLocaleDateString()}</span>
                                <span className="text-[10px] text-white/30 uppercase tracking-widest bg-black/50 px-2 py-0.5 rounded-full">{event.actor}</span>
                              </div>
                              <p className="text-sm font-bold text-white/90 mb-2 leading-tight">{event.action}</p>
                              
                              <Link href="/vault" className="text-xs text-blue-400/80 hover:text-blue-300 transition-colors flex items-center gap-1 group-hover:underline decoration-blue-500/30 underline-offset-4">
                                {t.dashboard.linkedDoc} {event.reportTitle} <ChevronRight className="w-3 h-3" />
                              </Link>
                           </div>
                         </motion.div>
                       ))}
                     </AnimatePresence>
                   </div>
                 )}
               </div>
            </GlassCard>
          </div>

        </div>

         {/* DPDP Footer Disclaimer */}
         <div className="mt-12 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 text-center md:text-left gap-4">
            <p className="max-w-2xl">
              {t.safety.disclaimer}
            </p>
           <div className="flex items-center gap-2 justify-center">
             <ShieldCheck className="w-4 h-4 opacity-50" /> 
             <span className="uppercase tracking-widest font-bold">End-to-End Encrypted DPDP</span>
           </div>
        </div>

      </div>
    </section>
  );
}
