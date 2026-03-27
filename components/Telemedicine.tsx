"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Video, Phone, Calendar as CalendarIcon, MapPin, Loader2, CheckCircle2, GraduationCap, Globe, ArrowRight, Navigation } from "lucide-react";
import { useState } from "react";
import { useAuth, useAppointments } from "@/lib/store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/lib/i18n";

export function Telemedicine() {
  const { t } = useTranslation();
  const { requireAuth } = useAuth();
  const { doctors, bookAppointment } = useAppointments();
  const router = useRouter();

  const [activeDoctorId, setActiveDoctorId] = useState<string>(doctors[0].id);
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [activeTimeIdx, setActiveTimeIdx] = useState(0);
  const [consultType, setConsultType] = useState<"video" | "in-person">("video");
  
  const [bookingStatus, setBookingStatus] = useState<"idle" | "booking" | "success">("idle");
  const [lastBookedId, setLastBookedId] = useState<string | null>(null);

  const activeDoctor = doctors.find(d => d.id === activeDoctorId) || doctors[0];
  const activeDayInfo = activeDoctor.availableSlots[activeDayIdx] || activeDoctor.availableSlots[0];

  const handleBook = () => requireAuth(() => {
    if (bookingStatus !== "idle") return;
    setBookingStatus("booking");
    
    setTimeout(() => {
      const newApptId = "appt_" + Date.now();
      bookAppointment({
        id: newApptId,
        doctorId: activeDoctor.id,
        doctorName: activeDoctor.name,
        date: activeDayInfo.date,
        time: activeDayInfo.times[activeTimeIdx] || "09:00 AM",
        status: "upcoming",
        type: consultType
      });
      
      setLastBookedId(newApptId);
      setBookingStatus("success");
    }, 2000);
  });

  return (
    <section id="telemedicine" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 mb-6 text-xs font-bold tracking-widest uppercase">
             <CalendarIcon className="w-4 h-4" /> {t.telemedicine.badge}
           </div>
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-5xl font-bold font-heading mb-6"
           >
             {t.telemedicine.title1} <br/>{t.telemedicine.title2}
           </motion.h2>
           <p className="text-lg text-white/50 max-w-2xl mx-auto">
             {t.telemedicine.subtitle}
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Doctor Discovery */}
          <div className="lg:col-span-5 space-y-4">
             <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white/90">
               <MapPin className="w-5 h-5 text-purple-400" /> {t.telemedicine.network}
             </h3>
             
             <div className="space-y-4 max-h-[700px] overflow-y-auto scrollbar-none pb-8 pr-2">
                {doctors.map((doc) => (
                   <motion.div key={doc.id} onClick={() => { setActiveDoctorId(doc.id); setActiveDayIdx(0); setActiveTimeIdx(0); }}>
                      <GlassCard 
                        glowColor={activeDoctorId === doc.id ? "rgba(168, 85, 247, 0.3)" : "transparent"} 
                        className={`p-5 cursor-pointer flex gap-4 transition-all duration-300 ${activeDoctorId === doc.id ? "bg-purple-900/20 border-purple-500/50 scale-[1.02]" : "hover:bg-white/5 border-white/10"}`}
                      >
                         <img src={doc.avatar} alt={doc.name} className="w-20 h-20 rounded-xl object-cover border border-white/10 shadow-lg shrink-0" />
                         <div className="flex-1">
                           <h4 className="font-bold text-lg text-white group-hover:text-purple-300 transition-colors">{doc.name}</h4>
                           <div className="text-sm text-purple-400 font-medium mb-2">{doc.specialty} • {doc.hospital}</div>
                           
                           <div className="flex gap-4 text-xs text-white/40">
                              <div className="flex items-center gap-1"><Globe className="w-3 h-3" /> {doc.languages.join(", ")}</div>
                              <div className="flex items-center gap-1 font-bold text-white/60">₹{doc.fee.toLocaleString()}{t.telemedicine.sessionPrice}</div>
                           </div>
                         </div>
                      </GlassCard>
                   </motion.div>
                ))}
             </div>
          </div>

          {/* Right Column: Scheduling & Checkout */}
          <div className="lg:col-span-7">
            <GlassCard delay={0.2} glowColor={bookingStatus === "success" ? "rgba(34, 197, 94, 0.2)" : "rgba(168, 85, 247, 0.15)"} className="h-full min-h-[600px] relative overflow-hidden flex flex-col p-0">
               
               <AnimatePresence mode="wait">
                  {bookingStatus === "success" ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-16 px-8 flex flex-col items-center justify-center text-center h-full my-auto"
                    >
                       <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                         <CheckCircle2 className="w-12 h-12 text-green-400" />
                       </div>
                       <h3 className="text-3xl font-bold font-heading mb-3">{t.telemedicine.secured}</h3>
                       <p className="text-white/60 mb-8 max-w-sm text-lg leading-relaxed">
                         {consultType === "video" 
                           ? `${t.telemedicine.securedDescVideo} `
                           : `${t.telemedicine.securedDescClinic} `}
                         <strong className="text-white">{activeDoctor.name}</strong> {t.telemedicine.confirmed}
                       </p>
                       
                       <div className="bg-black/40 border border-white/10 rounded-2xl p-6 w-full max-w-md mb-8 text-left">
                          <div className="text-xs text-white/40 uppercase tracking-widest font-bold mb-4 border-b border-white/10 pb-2">{t.telemedicine.apptDetails}</div>
                          <div className="flex justify-between items-center mb-3 text-sm">
                             <span className="text-white/50">{t.telemedicine.date}</span>
                             <span className="font-bold text-white/90">{activeDayInfo.date}</span>
                          </div>
                          <div className="flex justify-between items-center mb-3 text-sm">
                             <span className="text-white/50">{t.telemedicine.time}</span>
                             <span className="font-bold text-white/90">{activeDayInfo.times[activeTimeIdx] || "09:00 AM"}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                             <span className="text-white/50">{consultType === "video" ? t.telemedicine.tunnel : t.telemedicine.location}</span>
                             {consultType === "video" ? (
                               <span className="font-bold text-purple-400 flex items-center gap-1.5"><Video className="w-4 h-4"/> {t.telemedicine.videoE2e}</span>
                             ) : (
                               <span className="font-bold text-orange-400 flex items-center gap-1.5 text-right"><MapPin className="w-4 h-4 shrink-0"/> {activeDoctor.hospital}</span>
                             )}
                          </div>
                       </div>

                       <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                          <Link href="/dashboard" className="flex-1 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-white/60 hover:text-white font-bold transition-all text-sm flex items-center justify-center">
                            {t.telemedicine.returnDash}
                          </Link>
                          {lastBookedId && consultType === "video" && (
                            <Link href={`/room/${lastBookedId}`} className="flex-1 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold transition-all text-sm shadow-[0_0_20px_rgba(168,85,247,0.3)] flex items-center justify-center gap-2">
                              {t.telemedicine.joinSim} <ArrowRight className="w-4 h-4" />
                            </Link>
                          )}
                       </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="booking"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-8 flex flex-col h-full"
                    >
                       {/* Omnichannel Toggle Switch */}
                       <div className="flex bg-black/50 p-1 mb-8 rounded-lg border border-white/10 w-fit shrink-0">
                         <button onClick={() => setConsultType("video")} className={`px-4 py-2.5 rounded-md font-bold text-sm transition-all flex items-center gap-2 min-w-[140px] justify-center ${consultType === "video" ? "bg-purple-600 shadow-lg text-white" : "text-white/40 hover:text-white/80 hover:bg-white/5"}`}>
                           <Video className="w-4 h-4" /> {t.telemedicine.videoConsult}
                         </button>
                         <button onClick={() => setConsultType("in-person")} className={`px-4 py-2.5 rounded-md font-bold text-sm transition-all flex items-center gap-2 min-w-[140px] justify-center ${consultType === "in-person" ? "bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.4)] text-white" : "text-white/40 hover:text-white/80 hover:bg-white/5"}`}>
                           <MapPin className="w-4 h-4" /> {t.telemedicine.clinicVisit}
                         </button>
                       </div>

                       <div className="flex justify-between items-start mb-10 pb-6 border-b border-white/10">
                         <div className="flex gap-4 items-center">
                            <img src={activeDoctor.avatar} className="w-16 h-16 rounded-full object-cover border-2 shadow-[0_0_15px_rgba(0,0,0,0.5)] z-10" 
                                 style={{ borderColor: consultType === "video" ? "rgba(168,85,247,0.5)" : "rgba(249,115,22,0.5)" }} />
                            <div>
                              <h4 className="font-bold text-2xl font-heading truncate pr-4">{activeDoctor.name}</h4>
                              <p className={`font-medium text-sm flex items-center gap-2 ${consultType === "video" ? "text-purple-400" : "text-orange-400"}`}>
                                {activeDoctor.specialty} {consultType === "in-person" && <span className="text-white/30 truncate">• {activeDoctor.hospital}</span>}
                              </p>
                            </div>
                         </div>
                         <div className="text-right shrink-0">
                            <div className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">{t.telemedicine.fee}</div>
                            <div className="text-2xl font-bold font-mono">₹{activeDoctor.fee}</div>
                         </div>
                       </div>
                       
                       <div className="flex-1">
                          <h4 className="font-bold text-lg font-heading flex items-center gap-2 mb-6 text-white/90">
                            <CalendarIcon className="w-5 h-5 opacity-70" /> {t.telemedicine.matrix}
                          </h4>
                          
                          <div className="space-y-8">
                             {/* Date Selector */}
                             <div>
                               <div className="text-sm text-white/50 mb-3 font-medium">{t.telemedicine.availDates}</div>
                               <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                                 {activeDoctor.availableSlots.map((slot, i) => (
                                   <button 
                                     key={i} 
                                     onClick={() => { setActiveDayIdx(i); setActiveTimeIdx(0); }}
                                     className={`flex-shrink-0 px-6 py-4 rounded-xl border transition-all text-left ${i === activeDayIdx ? (consultType === "video" ? 'bg-purple-600/20 border-purple-500/50 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.2)]' : 'bg-orange-500/20 border-orange-500/50 text-orange-300 shadow-[0_0_20px_rgba(249,115,22,0.2)]') : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white/80'}`}
                                   >
                                     <div className="text-lg font-bold font-heading whitespace-nowrap">{slot.date}</div>
                                     <div className="text-xs mt-1 opacity-60">{slot.times.length} {t.telemedicine.slotsLeft}</div>
                                   </button>
                                 ))}
                               </div>
                             </div>
                             
                             {/* Time Selector */}
                             <div>
                               <div className="text-sm text-white/50 mb-3 font-medium">{t.telemedicine.availTimes} {activeDayInfo.date}</div>
                               <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                 {activeDayInfo.times.map((time, i) => (
                                   <button 
                                     key={i}
                                     onClick={() => setActiveTimeIdx(i)}
                                     className={`py-3 rounded-xl text-sm font-bold border transition-colors ${i === activeTimeIdx ? (consultType === "video" ? 'bg-purple-600 text-white border-purple-500' : 'bg-orange-500 text-white border-orange-500') : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'}`}
                                   >
                                     {time}
                                   </button>
                                 ))}
                               </div>
                             </div>
                          </div>
                          
                          {/* Selected Summary Alert */}
                          <div className={`mt-8 border rounded-xl p-4 flex gap-4 ${consultType === "video" ? "bg-blue-500/10 border-blue-500/20 text-blue-200" : "bg-orange-500/10 border-orange-500/20 text-orange-100"}`}>
                             {consultType === "video" ? (
                               <GraduationCap className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                             ) : (
                               <Navigation className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                             )}
                             <p className="text-sm leading-relaxed">
                               {consultType === "video" ? t.telemedicine.schedVirtual : t.telemedicine.schedPhysical} <strong className={consultType === "video" ? "text-blue-400" : "text-orange-400"}>{activeDoctor.name}</strong> {t.telemedicine.for} <strong className={consultType === "video" ? "text-blue-400" : "text-orange-400"}>{activeDayInfo.date} {t.dashboard.at} {activeDayInfo.times[activeTimeIdx] || "09:00 AM"}</strong>. 
                               {consultType === "in-person" && t.telemedicine.arriveEarly}
                             </p>
                          </div>
                       </div>

                       <div className="mt-8 pt-6 border-t border-white/10 shrink-0">
                         <button 
                           onClick={handleBook}
                           disabled={bookingStatus === "booking"}
                           className={`w-full py-5 rounded-2xl font-bold font-heading flex flex-col items-center justify-center gap-1 transition-all shadow-lg ${bookingStatus === "booking" ? "bg-white/20 text-white/80 cursor-not-allowed" : (consultType === "video" ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white hover:scale-[1.01]" : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white hover:scale-[1.01]")}`}
                         >
                           {bookingStatus === "booking" ? (
                             <div className="flex items-center gap-3 text-lg"><Loader2 className="w-6 h-6 animate-spin"/> {t.telemedicine.securing}</div>
                           ) : (
                             <>
                               <div className="text-xl flex items-center gap-2">{consultType === "video" ? t.telemedicine.confirmVirtual : t.telemedicine.confirmClinic} <ArrowRight className="w-5 h-5"/></div>
                               <div className="text-xs font-normal text-white/50 tracking-widest uppercase">{t.telemedicine.payAtCheckout}{activeDoctor.fee}{t.telemedicine.atCheckout}</div>
                             </>
                           )}
                         </button>
                       </div>

                    </motion.div>
                  )}
               </AnimatePresence>

            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
}
