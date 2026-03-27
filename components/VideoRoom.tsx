"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAppointments, useReports } from "@/lib/store";
import { Video, Mic, MicOff, PhoneOff, Maximize, ShieldCheck, FileText, CheckCircle2, Lock, Loader2, VideoOff } from "lucide-react";
import { GlassCard } from "./ui/glass-card";

export function VideoRoom({ appointmentId }: { appointmentId: string }) {
  const router = useRouter();
  const { appointments, updateAppointmentStatus, doctors } = useAppointments();
  const { reports } = useReports();
  
  const [callState, setCallState] = useState<"connecting" | "waiting" | "active" | "ended">("connecting");
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  const appointment = appointments.find(a => a.id === appointmentId);
  const doctor = doctors.find(d => d.name === appointment?.doctorName);
  
  // Find a report to simulate the doctor reviewing it
  const activeReport = reports.find(r => r.approvalStatus === "Further Review Needed" || r.approvalStatus === "Pending Doctor Verification") || reports[0];

  useEffect(() => {
    if (!appointment) return;

    // Simulate connection phases
    const t1 = setTimeout(() => setCallState("waiting"), 2000);
    const t2 = setTimeout(() => {
      setCallState("active");
      updateAppointmentStatus(appointmentId, "video_active");
    }, 6000);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [appointment, appointmentId, updateAppointmentStatus]);

  const endCall = () => {
    setCallState("ended");
    updateAppointmentStatus(appointmentId, "completed");
    setTimeout(() => {
      router.push("/dashboard");
    }, 3000);
  };

  if (!appointment || !doctor) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center">
         <Loader2 className="w-8 h-8 animate-spin text-purple-400 mb-4" />
         <p className="text-white/50">Validating session...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-black flex flex-col overflow-hidden fixed inset-0 z-50">
      
      {/* Top Navigation / Status Bar */}
      <div className="h-16 border-b border-white/10 bg-black/60 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-10 w-full absolute top-0">
         <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-400" />
            <span className="font-bold tracking-widest uppercase text-xs text-white/80">Ayush Secure DPDP Tunnel</span>
         </div>
         <div className="flex bg-black/50 border border-white/10 rounded-full px-4 py-1.5 items-center gap-2 text-xs font-mono text-white/50">
            <Lock className="w-3 h-3 text-purple-400" /> Session ID: {appointmentId}
         </div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 flex w-full pt-16">
        
        {/* Left Side: Video Canvas */}
        <div className="flex-1 relative bg-neutral-950 flex flex-col items-center justify-center overflow-hidden">
           
           <AnimatePresence mode="wait">
             
             {/* Phase 1: Connecting Server */}
             {callState === "connecting" && (
               <motion.div 
                 key="connecting"
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="flex flex-col items-center text-center max-w-sm"
               >
                 <div className="relative mb-8">
                   <div className="absolute inset-0 border-4 border-t-purple-500 border-white/5 rounded-full animate-spin" />
                   <img src={doctor.avatar} className="w-24 h-24 rounded-full object-cover p-1 opacity-50 blur-sm" />
                 </div>
                 <h2 className="text-2xl font-bold font-heading mb-2">Establishing Tunnel</h2>
                 <p className="text-white/40 mb-6 font-mono text-xs">Negotiating cryptographic keys...</p>
               </motion.div>
             )}

             {/* Phase 2: Waiting Room */}
             {callState === "waiting" && (
                <motion.div 
                  key="waiting"
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-6">
                    <img src={doctor.avatar} className="w-32 h-32 rounded-full object-cover border-2 border-white/20 shadow-2xl relative z-10" />
                    <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping shadow-[0_0_50px_rgba(59,130,246,0.3)]" />
                  </div>
                  
                  <GlassCard glowColor="rgba(59, 130, 246, 0.1)" className="p-6 max-w-md">
                     <h2 className="text-2xl font-bold font-heading text-white mb-2">{doctor.name} is ready.</h2>
                     <p className="text-white/60 text-sm mb-4 leading-relaxed">
                       Please wait in the virtual lobby. Your clinician is currently reviewing your uploaded diagnostic reports in the Data Vault before admitting you.
                     </p>
                     
                     <div className="w-full bg-black/40 border border-white/5 rounded-lg p-3 flex gap-3 text-left items-center mt-6">
                        <FileText className="w-5 h-5 text-blue-400 shrink-0" />
                        <div>
                          <div className="text-xs text-white/40">Reviewing Active File</div>
                          <div className="text-sm font-bold text-white/90 truncate max-w-[200px]">{activeReport?.title || "Health Profile"}</div>
                        </div>
                     </div>
                  </GlassCard>
                </motion.div>
             )}

             {/* Phase 3: Active Video Call */}
             {callState === "active" && (
                <motion.div 
                  key="active"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                   {/* Huge Doctor Video Layer (Mock image) */}
                   <img src={doctor.avatar} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
                   
                   {/* Patient PiP Video Layer */}
                   <div className="absolute top-6 right-6 w-48 aspect-video bg-black rounded-2xl border border-white/20 overflow-hidden shadow-2xl">
                      {isVideoOn ? (
                         <div className="w-full h-full bg-neutral-800 flex items-center justify-center opacity-80 backdrop-blur-sm relative">
                            {/* Represents Patient WebCam Preview */}
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544168190-79c15427015f?auto=format&fit=crop&q=80')] bg-cover bg-center" />
                         </div>
                      ) : (
                         <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900">
                            <VideoOff className="w-6 h-6 text-white/40 mb-2" />
                            <span className="text-xs font-bold text-white/30 uppercase">Camera Off</span>
                         </div>
                      )}
                      {isMuted && (
                         <div className="absolute top-2 right-2 bg-red-600 rounded-full p-1 border border-black/50 shadow-md">
                            <MicOff className="w-3 h-3 text-white" />
                         </div>
                      )}
                      <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 rounded text-[10px] font-bold text-white/80">You</div>
                   </div>

                   {/* Doctor Nameplate */}
                   <div className="absolute bottom-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                      <div>
                        <div className="font-bold text-white text-sm">{doctor.name}</div>
                        <div className="text-xs text-white/50">{doctor.specialty}</div>
                      </div>
                   </div>

                </motion.div>
             )}

             {/* Phase 4: Ended */}
             {callState === "ended" && (
                <motion.div 
                  key="ended"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold font-heading mb-3">Consultation Complete</h2>
                  <p className="text-white/50 text-sm max-w-sm mb-6">The session has been securely closed. The doctor will update the Medical Vault with any necessary follow-ups.</p>
                  <div className="text-xs text-purple-400 font-bold tracking-widest uppercase flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Redirecting to Dashboard
                  </div>
               </motion.div>
             )}
             
           </AnimatePresence>

           {/* Call Controls Floating Bar */}
           {callState === "active" && (
             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/70 backdrop-blur-xl px-8 py-4 rounded-full border border-white/10 shadow-2xl">
                <button 
                  onClick={() => setIsMuted(!isMuted)} 
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                >
                  {isMuted ? <MicOff className="w-5 h-5"/> : <Mic className="w-5 h-5"/>}
                </button>
                <button 
                  onClick={() => setIsVideoOn(!isVideoOn)} 
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${!isVideoOn ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>
                <button 
                  onClick={endCall}
                  className="w-16 h-12 rounded-full flex items-center justify-center bg-red-600 hover:bg-red-500 transition-colors shadow-[0_0_20px_rgba(220,38,38,0.4)] ml-2"
                >
                  <PhoneOff className="w-5 h-5 text-white" />
                </button>
             </div>
           )}

        </div>

        {/* Right Side: Medical Context Panel */}
        {callState === "active" && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            className="w-80 border-l border-white/10 bg-black/80 backdrop-blur-xl flex flex-col shrink-0"
          >
             <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-400" />
                <span className="text-xs uppercase tracking-widest font-bold text-white/50">Active Patient Context</span>
             </div>
             
             <div className="flex-1 overflow-y-auto p-6 scrollbar-none">
                {activeReport ? (
                   <>
                     <h3 className="font-bold text-lg mb-2">{activeReport.title}</h3>
                     <div className="text-xs text-white/40 mb-6 font-mono">{activeReport.date}</div>
                     
                     <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-xl mb-6">
                        <div className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-2">AI Extracted Summary</div>
                        <p className="text-sm text-white/80 leading-relaxed">{activeReport.summary}</p>
                     </div>

                     <h4 className="font-bold text-sm mb-4 border-b border-white/10 pb-2">Flagged Biomarkers</h4>
                     <div className="space-y-3">
                        {activeReport.biomarkers.filter(b => b.status !== "normal").map((bio, i) => (
                           <div key={i} className="flex justify-between items-end bg-white/5 p-3 rounded-xl border border-white/5">
                              <div>
                                <div className="text-sm font-medium text-white/90 truncate max-w-[140px]">{bio.name}</div>
                                <div className={`text-[10px] uppercase font-bold mt-1 ${bio.status === 'critical' ? 'text-red-500' : 'text-orange-400'}`}>{bio.status}</div>
                              </div>
                              <div className="text-right">
                                <span className="font-mono font-bold text-lg leading-none">{bio.value}</span>
                                <span className="text-xs text-white/30 ml-1">{bio.unit}</span>
                              </div>
                           </div>
                        ))}
                        {activeReport.biomarkers.filter(b => b.status !== "normal").length === 0 && (
                           <div className="text-sm text-white/40">No critical anomalies flagged in this baseline.</div>
                        )}
                     </div>
                   </>
                ) : (
                   <div className="text-center text-white/40 mt-12">
                     No active medical context assigned to this session.
                   </div>
                )}
             </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
