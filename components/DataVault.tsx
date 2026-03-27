"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { FileText, Lock, Plus, UploadCloud, Loader2, CheckCircle2, AlertTriangle, FileSearch, ArrowLeft, ShieldAlert, Sparkles, Stethoscope, Clock, ShieldCheck, UserCheck, Share2, Activity, MapPin, Video, UserX, Database } from "lucide-react";
import { useState, useRef } from "react";
import { useReports, Report, useAuth, useAppointments, useNutrition } from "@/lib/store";
import { useTranslation } from "@/lib/i18n";

export function DataVault() {
  const { requireAuth } = useAuth();
  const { t } = useTranslation();
  
  // Global Data Sources
  const { reports, addReport } = useReports();
  const { appointments } = useAppointments();
  const { nutritionPlan } = useNutrition();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // View State
  const [activeTab, setActiveTab] = useState<"history" | "records" | "consent">("history");

  // Records Tab State
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "analyzing" | "success">("idle");
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Consent Tab State (Local Mock)
  const [consents, setConsents] = useState({
    storage: "granted",
    ai: "granted",
    telemedicine: "pending",
    research: "revoked"
  });

  const toggleConsent = (key: keyof typeof consents) => {
     setConsents(prev => ({
        ...prev,
        [key]: prev[key] === "granted" ? "revoked" : prev[key] === "revoked" ? "pending" : "granted"
     }));
  };

  // Build Unified History Array (Sorted Chronologically)
  // Note: Since mock dates are strings like "Tomorrow, Oct 25", sorting is simulated statically. 
  // For production, parse ISO timestamps securely. Let's just bundle and reverse to simulate a timeline.
  const historyNodes = [
     ...(nutritionPlan ? [{
        id: nutritionPlan.id,
        category: "nutrition" as const,
        title: "AI Wellness Protocol Active",
        timestamp: "Just Now",
        status: nutritionPlan.status,
        icon: Sparkles,
        color: "green"
     }] : []),
     ...appointments.map(a => ({
        id: a.id,
        category: "appointment" as const,
        title: `${a.type === "video" ? "Virtual" : "Clinic"} Consultation with ${a.doctorName}`,
        timestamp: a.date,
        status: a.status,
        icon: a.type === "video" ? Video : MapPin,
        color: a.type === "video" ? "purple" : "orange"
     })),
     ...reports.map((r, i) => ({
        id: r.id,
        category: "report" as const,
        title: r.title,
        timestamp: r.date,
        status: r.approvalStatus,
        icon: FileText,
        color: "blue"
     }))
  ];

  const activeReport = reports.find(r => r.id === activeReportId);

  // Upload Simulation Logic
  const simulateUploadPipeline = (reportPayload: Report) => {
    if (uploadStatus !== "idle") return;
    setUploadStatus("uploading");
    setActiveReportId(null);
    
    setTimeout(() => {
      setUploadStatus("analyzing");
      setTimeout(() => {
        setUploadStatus("success");
        addReport(reportPayload);
        setTimeout(() => {
          setUploadStatus("idle");
          setActiveReportId(reportPayload.id);
        }, 2000);
      }, 3000);
    }, 1500);
  };

  const processFile = (file: File) => {
    const newReport: Report = {
      id: "rpt_" + Date.now(),
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }),
      title: `${file.name.replace(/\.[^/.]+$/, "")} (Custom Upload)`,
      doctor: "Pending Human Review",
      approvalStatus: "Pending Doctor Verification",
      summary: "AI has extracted the text from your uploaded document. Some values appear to be slightly out of bounds, but please wait for a certified doctor to review this draft.",
      biomarkers: [
        { name: "Cholesterol (Total)", value: "210", unit: "mg/dL", range: "125 - 200", status: "high" },
        { name: "HDL Cholesterol", value: "45", unit: "mg/dL", range: "> 40", status: "normal" }
      ]
    };
    requireAuth(() => simulateUploadPipeline(newReport));
  };

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const generateSample1 = () => requireAuth(() => {
    simulateUploadPipeline({
      id: "rpt_" + Date.now().toString(),
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }),
      title: "Complete Blood Count & LFT (Apollo Diagnostics)",
      doctor: "Pending Human Review",
      approvalStatus: "Pending Doctor Verification",
      summary: "Your red blood cell count and hemoglobin look healthy. However, your SGPT (ALT) enzyme is slightly elevated, suggesting mild liver stress.",
      biomarkers: [
        { name: "Hemoglobin", value: "14.5", unit: "g/dL", range: "13.0 - 17.0", status: "normal" },
        { name: "Total Leukocyte Count (WBC)", value: "6,500", unit: "cumm", range: "4000 - 11000", status: "normal" },
        { name: "SGPT (ALT)", value: "62", unit: "U/L", range: "0 - 45", status: "high" },
        { name: "Platelet Count", value: "2.1", unit: "Lakhs/cumm", range: "1.5 - 4.5", status: "normal" }
      ]
    });
  });

  const generateSample2 = () => requireAuth(() => {
    simulateUploadPipeline({
      id: "rpt_" + (Date.now() + 1).toString(),
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }),
      title: "HbA1c & Vitamin D Profile (Dr. Lal PathLabs)",
      doctor: "Pending Human Review",
      approvalStatus: "Pending Doctor Verification",
      summary: "Your average blood sugar (HbA1c) is severely elevated, placing you in the diabetic range. Additionally, your Vitamin D levels are deficient. Please consult a doctor immediately.",
      biomarkers: [
        { name: "HbA1c (Glycosylated Hb)", value: "8.2", unit: "%", range: "4.0 - 5.6", status: "critical" },
        { name: "Fasting Blood Sugar", value: "155", unit: "mg/dL", range: "70 - 100", status: "high" },
        { name: "25-OH Vitamin D (Total)", value: "12.4", unit: "ng/mL", range: "30.0 - 100.0", status: "low" }
      ]
    });
  });

  return (
    <section id="vault" className="py-24 relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,rgba(0,0,0,0)_100%)] pointer-events-none" />
      
      <div className="max-w-[1500px] mx-auto px-6 relative z-10">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 mb-6">
            <Lock className="w-4 h-4" />
            <span className="text-sm font-bold tracking-wide uppercase">{t.vault.badge}</span>
          </div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold font-heading mb-4">
             {t.vault.title}
          </motion.h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            {t.vault.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Vault Navigator - Left Column */}
          <div className="lg:col-span-3 space-y-2">
             <div className="text-xs font-bold text-white/30 tracking-widest uppercase mb-4 px-2">{t.vault.dirs}</div>
             
             {[
               { id: "history", icon: Clock, label: t.vault.tabHistory, desc: t.vault.descHistory },
               { id: "records", icon: Database, label: t.vault.tabRecords, desc: t.vault.descRecords },
               { id: "consent", icon: ShieldCheck, label: t.vault.tabConsent, desc: t.vault.descConsent }
             ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id as any); setActiveReportId(null); }}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-4 ${activeTab === tab.id ? "bg-blue-600/20 border-blue-500 text-blue-400 shadow-lg glow" : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20"}`}
                >
                   <div className="p-2 bg-black/50 rounded-lg shrink-0"><tab.icon className="w-5 h-5" /></div>
                   <div>
                      <div className="font-bold">{tab.label}</div>
                      <div className={`text-xs ${activeTab === tab.id ? "text-blue-200" : "text-white/40"}`}>{tab.desc}</div>
                   </div>
                </button>
             ))}

             <div className="mt-8 pt-8 border-t border-white/10 px-2">
                <div className="bg-blue-900/10 border border-blue-500/20 rounded-xl p-4 flex gap-4 text-blue-200 text-sm opacity-80">
                   <Lock className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                   <div><strong className="text-blue-400 block mb-1">{t.vault.aes}</strong> {t.vault.aesDesc}</div>
                </div>
             </div>
          </div>

          {/* Dynamic Workspace - Right Column */}
          <div className="lg:col-span-9">
             <AnimatePresence mode="wait">
                
                {/* --- TAB 1: UNIFIED HISTORY --- */}
                {activeTab === "history" && (
                   <motion.div key="history" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}}>
                      <GlassCard glowColor="rgba(59, 130, 246, 0.1)" className="p-8 border-white/10 min-h-[600px]">
                         <h3 className="text-2xl font-bold font-heading mb-8 flex items-center gap-3"><Clock className="text-blue-400 w-6 h-6" /> {t.vault.integratedTimeline}</h3>
                         
                         <div className="relative pl-8 border-l-2 border-white/10 space-y-12">
                            {historyNodes.map((node, i) => {
                               const Icon = node.icon;
                               const bgColor = 
                                 node.color === "green" ? "bg-green-500/20 text-green-400 border-green-500/30" :
                                 node.color === "blue" ? "bg-blue-500/20 text-blue-400 border-blue-500/30" :
                                 node.color === "purple" ? "bg-purple-500/20 text-purple-400 border-purple-500/30" :
                                 "bg-orange-500/20 text-orange-400 border-orange-500/30";
                                 
                               return (
                               <div key={`${node.id}-${i}`} className="relative">
                                  {/* Timeline Node Peg */}
                                  <div className={`absolute -left-[45px] top-1 w-6 h-6 rounded-full border-4 border-black bg-neutral-800 flex items-center justify-center shrink-0`}>
                                     <div className={`w-2 h-2 rounded-full ${node.color === 'green' ? 'bg-green-400' : node.color === 'blue' ? 'bg-blue-400' : node.color === 'purple' ? 'bg-purple-400' : 'bg-orange-400'}`} />
                                  </div>
                                  
                                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors cursor-default">
                                     <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                           <div className={`p-2 rounded-lg border flex items-center justify-center ${bgColor}`}>
                                              <Icon className="w-4 h-4" />
                                           </div>
                                           <div>
                                             <div className="font-bold text-lg text-white/90">{node.title}</div>
                                             <div className="text-xs text-white/40 uppercase tracking-widest font-bold mt-1">{node.category} {t.vault.event}</div>
                                           </div>
                                        </div>
                                        <div className="text-sm font-bold bg-black/50 px-3 py-1.5 rounded-full border border-white/5 text-white/60">
                                           {node.timestamp}
                                        </div>
                                     </div>
                                     
                                     <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-4">
                                        <div className="text-xs text-white/50 uppercase tracking-widest font-bold">{t.vault.status}</div>
                                        <div className={`text-xs font-bold uppercase tracking-widest px-2 py-1 rounded inline-flex items-center gap-1.5 ${
                                           node.status.includes("Pending") ? "text-yellow-400 bg-yellow-400/10" :
                                           node.status.includes("upcoming") ? "text-orange-400 bg-orange-400/10" :
                                           node.status.includes("Verified") || node.status.includes("completed") || node.status.includes("active") ? "text-green-400 bg-green-400/10" :
                                           "text-white/40 bg-white/10"
                                        }`}>
                                           {node.status}
                                        </div>
                                     </div>
                                  </div>
                               </div>
                            )})}
                            {historyNodes.length === 0 && (
                               <div className="text-white/40 italic">{t.vault.noEvents}</div>
                            )}
                         </div>
                      </GlassCard>
                   </motion.div>
                )}

                {/* --- TAB 2: MEDICAL RECORDS --- */}
                {activeTab === "records" && (
                   <motion.div key="records" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full min-h-[600px]">
                      
                      {/* Left Sub-Column (Upload List) */}
                      <div className="md:col-span-5 flex flex-col gap-4">
                         <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-lg text-white/90">{t.vault.ocrCache}</h3>
                            <button 
                               onClick={() => setActiveReportId(null)}
                               disabled={uploadStatus !== "idle"}
                               className={`px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-xs font-bold transition-all flex items-center gap-1 ${uploadStatus !== "idle" ? "opacity-30 cursor-not-allowed" : "shadow-[0_0_15px_rgba(37,99,235,0.4)]"}`}
                            >
                               <Plus className="w-3 h-3"/> {t.vault.newUpload}
                            </button>
                         </div>
                         <div className="flex-1 overflow-y-auto space-y-3 scrollbar-none pb-8 pr-2">
                           <AnimatePresence>
                             {reports.map((report) => (
                               <motion.div key={report.id} onClick={() => { if(uploadStatus === "idle") setActiveReportId(report.id); }}>
                                 <GlassCard glowColor="transparent" className={`p-4 cursor-pointer flex flex-col gap-3 group transition-all ${activeReportId === report.id ? "bg-blue-900/20 border-blue-500/50" : "bg-black/40 border-white/5 hover:bg-white/5"} ${uploadStatus !== "idle" ? "opacity-50 pointer-events-none" : ""}`}>
                                   <div className="font-bold text-sm leading-snug line-clamp-2 group-hover:text-blue-300 transition-colors">{report.title}</div>
                                   <div className="flex justify-between items-center mt-1">
                                      <div className="text-xs text-white/30">{report.date}</div>
                                      <div className={`text-[10px] font-bold uppercase ${report.approvalStatus === "Pending Doctor Verification" ? "text-yellow-500" : "text-green-400"}`}>
                                         {report.approvalStatus === "Pending Doctor Verification" ? t.vault.pending : t.vault.verified}
                                      </div>
                                   </div>
                                 </GlassCard>
                               </motion.div>
                             ))}
                           </AnimatePresence>
                           {reports.length === 0 && (
                              <div className="p-6 text-center text-white/30 border border-dashed border-white/10 rounded-xl text-sm">
                                 {t.vault.noReports}
                              </div>
                           )}
                         </div>
                      </div>

                      {/* Right Sub-Column (Uploader or Viewer) */}
                      <div className="md:col-span-7 h-[600px] flex flex-col">
                         <GlassCard glowColor="transparent" className="flex-1 w-full relative overflow-hidden flex flex-col p-0">
                            
                            {/* EXTACTED REPORT VIEWER */}
                            {activeReport && uploadStatus === "idle" && (
                              <div className="flex flex-col flex-1 h-full w-full overflow-hidden">
                                 <div className="p-6 border-b border-white/10 bg-black/60 flex justify-between items-center shrink-0">
                                    <h4 className="font-bold truncate pr-4">{activeReport.title}</h4>
                                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/40 rounded text-[10px] uppercase font-bold tracking-widest shrink-0">{t.vault.aiDraft}</span>
                                 </div>
                                  <div className="flex-1 overflow-y-auto p-6 scrollbar-none space-y-6">
                                     {activeReport.approvalStatus === "Pending Doctor Verification" ? (
                                        <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-orange-500/5 border border-orange-500/20 rounded-2xl">
                                           <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center mb-6">
                                              <Lock className="w-8 h-8 text-orange-400" />
                                           </div>
                                           <h3 className="text-xl font-bold text-orange-400 mb-2">{t.vault.verifyingTitle || "Under Clinical Review"}</h3>
                                           <p className="text-white/50 text-sm max-w-sm mb-6">
                                              {t.vault.verifyingDesc || "The AI structural extraction is complete. It is currently locked while awaiting human doctor verification to ensure strict medical safety standards."}
                                           </p>
                                        </div>
                                     ) : (
                                        <>
                                           {activeReport.doctorNote && (
                                              <div className="bg-green-500/10 border border-green-500/30 p-5 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.1)]">
                                                 <div className="flex items-center gap-2 mb-3">
                                                    <Stethoscope className="w-5 h-5 text-green-400" />
                                                    <h5 className="font-bold text-green-400 uppercase tracking-widest text-xs">{t.vault.clinicalNote || "Clinical Assessment"}</h5>
                                                 </div>
                                                 <p className="text-sm text-green-100/90 leading-relaxed font-medium">"{activeReport.doctorNote}"</p>
                                              </div>
                                           )}
                                           <div>
                                              <h5 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-2">{t.vault.autoArray}</h5>
                                              <div className="w-full overflow-x-auto pb-2">
                                                 <table className="w-full text-left text-sm whitespace-nowrap min-w-[500px]">
                                                    <thead>
                                                       <tr className="text-white/40 border-b border-white/10 uppercase text-[10px] tracking-widest">
                                                          <th className="py-3 px-2">{t.vault.biomarker}</th>
                                                          <th className="px-2">{t.vault.result}</th>
                                                          <th className="px-2">{t.vault.range}</th>
                                                       </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-white/5">
                                                       {activeReport.biomarkers.map((bio, idx) => (
                                                          <tr key={idx}>
                                                             <td className="py-3 px-2 text-white/80">{bio.name}</td>
                                                             <td className={`font-mono font-bold px-2 ${bio.status === 'normal' ? 'text-white' : bio.status === 'high' || bio.status === 'critical' ? 'text-red-400' : 'text-orange-400'}`}>{bio.value} <span className="text-[10px] text-white/30 font-medium">{bio.unit}</span></td>
                                                             <td className="font-mono text-xs text-white/30 px-2">{bio.range}</td>
                                                          </tr>
                                                       ))}
                                                    </tbody>
                                                 </table>
                                              </div>
                                           </div>
                                           <div className="bg-white/5 border border-white/10 p-5 rounded-xl text-sm text-white/70 leading-relaxed max-w-full break-words">
                                              <div className="text-white/40 font-bold uppercase text-[10px] tracking-wider mb-2">{t.vault.synthesis}</div>
                                              {activeReport.summary}
                                           </div>
                                        </>
                                     )}
                                  </div>
                              </div>
                            )}

                            {/* UPLOADER */}
                            {!activeReport && (
                               <div className="flex flex-col items-center justify-center flex-1 h-full w-full p-8 text-center animate-in fade-in duration-500 bg-gradient-to-t from-blue-900/10 to-transparent">
                                 {uploadStatus === "idle" && (
                                    <>
                                       <div className="w-20 h-20 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-6">
                                         <UploadCloud className="w-8 h-8" />
                                       </div>
                                       <h3 className="text-2xl font-bold font-heading mb-3">{t.vault.initScanner}</h3>
                                       <p className="text-white/40 text-sm mb-8 px-4">{t.vault.uploadDesc}</p>
                                       
                                       <input type="file" accept=".pdf,image/*" className="hidden" ref={fileInputRef} onChange={handleCustomUpload} />
                                       
                                       <button onClick={() => fileInputRef.current?.click()} className="w-full max-w-[250px] py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-sm shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all mb-6">
                                          {t.vault.browse}
                                       </button>
                                       
                                       <div className="flex gap-4">
                                          <button onClick={generateSample1} className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-white/60 hover:text-white transition-colors">{t.vault.demo1}</button>
                                          <button onClick={generateSample2} className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-white/60 hover:text-white transition-colors">{t.vault.demo2}</button>
                                       </div>
                                    </>
                                 )}
                                 {uploadStatus === "uploading" && (
                                    <>
                                      <Loader2 className="w-12 h-12 text-blue-400 animate-spin mb-4" />
                                      <h3 className="font-bold mb-2">{t.vault.encrypting}</h3>
                                      <p className="text-white/40 text-sm">{t.vault.encryptingDesc}</p>
                                    </>
                                 )}
                                 {uploadStatus === "analyzing" && (
                                    <>
                                      <div className="relative mb-6">
                                        <FileText className="w-16 h-16 text-purple-400 opacity-20" />
                                        <div className="absolute inset-0 border-t-2 border-purple-400 animate-[spin_2s_linear_infinite] rounded-full" />
                                        <Sparkles className="w-6 h-6 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                                      </div>
                                      <h3 className="font-bold text-purple-400 mb-2">{t.vault.visionActive}</h3>
                                      <p className="text-white/40 text-sm">{t.vault.visionDesc}</p>
                                    </>
                                 )}
                                 {uploadStatus === "success" && (
                                    <>
                                      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                                         <CheckCircle2 className="w-10 h-10 text-green-400" />
                                      </div>
                                      <h3 className="text-green-400 font-bold">{t.vault.success}</h3>
                                    </>
                                 )}
                               </div>
                            )}

                         </GlassCard>
                      </div>

                   </motion.div>
                )}

                {/* --- TAB 3: PRIVACY & CONSENT --- */}
                {activeTab === "consent" && (
                   <motion.div key="consent" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}}>
                      <GlassCard glowColor="rgba(234, 179, 8, 0.1)" className="p-8 border-white/10 min-h-[600px] bg-gradient-to-bl from-yellow-900/10 to-transparent">
                         <div className="flex justify-between items-end mb-10 pb-6 border-b border-white/10">
                            <div>
                               <h3 className="text-2xl font-bold font-heading flex items-center gap-3 mb-2"><ShieldCheck className="text-yellow-500 w-6 h-6" /> {t.vault.authCenter}</h3>
                               <p className="text-white/50 text-sm max-w-lg">{t.vault.authDesc}</p>
                            </div>
                         </div>
                         
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* Vault Storage */}
                            <div className="bg-black/50 border border-white/10 rounded-2xl p-6 transition-all hover:border-white/20">
                               <div className="flex justify-between items-start mb-4">
                                  <div className="w-10 h-10 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center"><Database className="w-5 h-5"/></div>
                                  <div className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded ${consents.storage === 'granted' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-500'}`}>{consents.storage}</div>
                               </div>
                               <h4 className="font-bold text-white/90 mb-1">{t.vault.storage}</h4>
                               <p className="text-xs text-white/40 mb-6 leading-relaxed">{t.vault.storageDesc}</p>
                               <button onClick={() => toggleConsent("storage")} className="w-full py-2.5 rounded-lg border border-white/10 text-white/70 text-sm font-bold hover:bg-white/5 transition-colors">{t.vault.toggleAuth}</button>
                            </div>

                            {/* AI Processing */}
                            <div className="bg-black/50 border border-white/10 rounded-2xl p-6 transition-all hover:border-white/20">
                               <div className="flex justify-between items-start mb-4">
                                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center"><Sparkles className="w-5 h-5"/></div>
                                  <div className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded ${consents.ai === 'granted' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-500'}`}>{consents.ai}</div>
                               </div>
                               <h4 className="font-bold text-white/90 mb-1">{t.vault.aiEngine}</h4>
                               <p className="text-xs text-white/40 mb-6 leading-relaxed">{t.vault.aiDesc}</p>
                               <button onClick={() => toggleConsent("ai")} className="w-full py-2.5 rounded-lg border border-white/10 text-white/70 text-sm font-bold hover:bg-white/5 transition-colors">{t.vault.toggleAuth}</button>
                            </div>

                            {/* Doctor Telemedicine Access */}
                            <div className="bg-black/50 border border-white/10 rounded-2xl p-6 transition-all hover:border-white/20">
                               <div className="flex justify-between items-start mb-4">
                                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center"><UserCheck className="w-5 h-5"/></div>
                                  <div className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded ${consents.telemedicine === 'granted' ? 'bg-green-500/20 text-green-400' : consents.telemedicine === 'pending' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-red-500/20 text-red-500'}`}>{consents.telemedicine}</div>
                               </div>
                               <h4 className="font-bold text-white/90 mb-1">{t.vault.teleAccess}</h4>
                               <p className="text-xs text-white/40 mb-6 leading-relaxed">{t.vault.teleDesc}</p>
                               <button onClick={() => toggleConsent("telemedicine")} className="w-full py-2.5 rounded-lg border border-white/10 text-white/70 text-sm font-bold hover:bg-white/5 transition-colors">{t.vault.toggleAuth}</button>
                            </div>

                            {/* Research Analytics */}
                            <div className="bg-black/50 border border-white/10 rounded-2xl p-6 transition-all hover:border-white/20">
                               <div className="flex justify-between items-start mb-4">
                                  <div className="w-10 h-10 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center"><Share2 className="w-5 h-5"/></div>
                                  <div className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded ${consents.research === 'granted' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-500'}`}>{consents.research}</div>
                               </div>
                               <h4 className="font-bold text-white/90 mb-1">{t.vault.researchShare}</h4>
                               <p className="text-xs text-white/40 mb-6 leading-relaxed">{t.vault.researchDesc}</p>
                               <button onClick={() => toggleConsent("research")} className="w-full py-2.5 rounded-lg border border-white/10 text-white/70 text-sm font-bold hover:bg-white/5 transition-colors">{t.vault.toggleAuth}</button>
                            </div>
                         </div>
                      </GlassCard>
                   </motion.div>
                )}
             </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
