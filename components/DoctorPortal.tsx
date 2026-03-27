"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Stethoscope, CheckCircle2, XCircle, AlertTriangle, FileText, UserPlus, FileSignature, ShieldAlert, FileSearch, HelpCircle, History, MessageSquareText, Clock } from "lucide-react";
import { useState } from "react";
import { useReports, useAppStore } from "@/lib/store";

export function DoctorPortal() {
  const { reports, updateReportStatus } = useReports();
  const { chatQueries, verifyChatQuery } = useAppStore();
  
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [activeQueryId, setActiveQueryId] = useState<string | null>(null);
  
  const [doctorNote, setDoctorNote] = useState("");
  
  const pendingReports = reports.filter(r => r.approvalStatus === "Pending Doctor Verification");
  const pendingQueries = chatQueries.filter(q => q.type === "medical" && q.status === "Pending Review");
  const activeReport = reports.find(r => r.id === activeReportId);
  const activeQuery = chatQueries.find(q => q.id === activeQueryId);

  const totalPending = pendingReports.length + pendingQueries.length;

  const handleReportSignOff = (status: "Verified by Doctor" | "Not Approved" | "Further Review Needed") => {
    if (!activeReport) return;
    updateReportStatus(activeReport.id, status, doctorNote);
    setActiveReportId(null);
    setDoctorNote("");
  };

  const handleQuerySignOff = (status: "Verified" | "Rejected" | "Further Review Needed") => {
    if (!activeQuery) return;
    verifyChatQuery(activeQuery.id, status, doctorNote);
    setActiveQueryId(null);
    setDoctorNote("");
  };

  return (
    <div className="pt-32 pb-24 text-white max-w-[1500px] mx-auto px-6 relative z-10">
      
      {/* Clinician Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 mb-4 text-xs font-bold tracking-widest uppercase">
            <Stethoscope className="w-3 h-3" /> Secure Clinician Gateway
          </div>
          <h1 className="text-4xl font-bold font-heading">Dr. Sarah Jenkins</h1>
          <p className="text-white/50 text-sm mt-1">Chief Consulting Physician • License #MCI-88934</p>
        </div>
        
        <div className="flex items-center gap-4 mt-6 md:mt-0">
          <div className="text-right">
             <div className="text-xs text-white/40 uppercase tracking-widest">Pending Review Queue</div>
             <div className="text-3xl font-bold text-orange-400">{totalPending}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[700px]">
        {/* Left Column: Queue */}
        <div className="lg:col-span-4 flex flex-col gap-4 overflow-y-auto pr-2 scrollbar-none h-full">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white/80 sticky top-0 bg-black/80 backdrop-blur-md z-10 py-2">
            <AlertTriangle className="w-5 h-5 text-orange-400" /> Action Required
          </h2>
          
          {totalPending === 0 && (
            <div className="p-8 text-center text-white/40 border border-dashed border-white/10 rounded-2xl flex flex-col items-center">
               <CheckCircle2 className="w-10 h-10 text-green-500/30 mb-3" />
               <p>Inbox zero. All tasks verified.</p>
            </div>
          )}

          <AnimatePresence>
            {pendingReports.length > 0 && <div className="text-xs text-white/40 uppercase tracking-widest mt-4">Lab Reports</div>}
            {pendingReports.map(report => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, height: 0 }}
                onClick={() => { setActiveReportId(report.id); setActiveQueryId(null); setDoctorNote(""); }}
              >
                <GlassCard glowColor={activeReportId === report.id ? "rgba(168, 85, 247, 0.2)" : "transparent"} className={`p-5 cursor-pointer flex flex-col gap-3 group transition-all ${activeReportId === report.id ? "bg-purple-900/10 border-purple-500/50" : "hover:bg-white/5 border-white/10"}`}>
                   <div className="flex justify-between items-start">
                     <h3 className="font-bold text-sm tracking-wide text-white group-hover:text-purple-300 transition-colors flex items-center gap-2"><FileText className="w-4 h-4"/> {report.title}</h3>
                     <span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded uppercase font-bold animate-pulse">Needs Review</span>
                   </div>
                   <div className="text-xs text-white/40 line-clamp-2">Target Patient: Anonymous ID {report.id.substring(4, 9)}</div>
                </GlassCard>
              </motion.div>
            ))}

            {pendingQueries.length > 0 && <div className="text-xs text-white/40 uppercase tracking-widest mt-6">Medical Chat Consults</div>}
            {pendingQueries.map(query => (
              <motion.div
                key={query.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, height: 0 }}
                onClick={() => { setActiveQueryId(query.id); setActiveReportId(null); setDoctorNote(""); }}
              >
                <GlassCard glowColor={activeQueryId === query.id ? "rgba(59, 130, 246, 0.2)" : "transparent"} className={`p-5 cursor-pointer flex flex-col gap-3 group transition-all ${activeQueryId === query.id ? "bg-blue-900/10 border-blue-500/50" : "hover:bg-white/5 border-white/10"}`}>
                   <div className="flex justify-between items-start">
                     <h3 className="font-bold text-sm tracking-wide text-white group-hover:text-blue-300 transition-colors flex items-center gap-2"><MessageSquareText className="w-4 h-4"/> Patient Query</h3>
                     <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded uppercase font-bold">Pending Answer</span>
                   </div>
                   <div className="text-xs text-white/40 line-clamp-2">"{query.userMessage}"</div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Right Column: Active Case Workspace */}
        <div className="lg:col-span-8 h-full bg-black/40 border border-white/10 rounded-3xl overflow-hidden flex flex-col">
          {activeReport ? (
            /* LAB REPORT WORKSPACE */
            <>
               <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center backdrop-blur-3xl">
                  <div>
                    <h2 className="text-xl font-bold font-heading">{activeReport.title}</h2>
                    <p className="text-xs text-white/50 mt-1 flex items-center gap-2">
                       <UserPlus className="w-3 h-3 text-purple-400" /> Patient UID: {activeReport.id} • AI Draft Generated: {activeReport.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded text-xs font-bold uppercase tracking-widest">
                     <ShieldAlert className="w-3 h-3" /> AI Analysis Draft
                  </div>
               </div>
               
               <div className="p-6 overflow-y-auto flex-1 scrollbar-none space-y-8">
                  <div className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-5">
                     <div className="text-xs text-purple-400 uppercase tracking-widest font-bold mb-2 break-normal">Initial AI Hypothesis (Subject to correction)</div>
                     <p className="text-white/80 text-sm leading-relaxed">{activeReport.summary}</p>
                  </div>

                  <div>
                     <h3 className="text-sm uppercase tracking-widest font-bold text-white/50 mb-4 border-b border-white/10 pb-2">Extracted Biomarker Matrix</h3>
                     <div className="border border-white/10 rounded-xl overflow-hidden">
                       <table className="w-full text-left text-sm whitespace-nowrap">
                          <thead className="bg-black/50 text-white/40 font-medium">
                            <tr>
                              <th className="p-3 border-b border-white/5">Biomarker</th>
                              <th className="p-3 border-b border-white/5">Detected Value</th>
                              <th className="p-3 border-b border-white/5">Ref. Range</th>
                              <th className="p-3 border-b border-white/5 text-right">Flag</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {activeReport.biomarkers.map((bio, idx) => (
                              <tr key={idx} className={bio.status === 'critical' ? 'bg-red-500/10' : bio.status === 'high' ? 'bg-orange-500/5' : ''}>
                                <td className="p-3 font-medium text-white/90">{bio.name}</td>
                                <td className={`p-3 font-mono font-bold ${bio.status === 'normal' ? 'text-white' : bio.status === 'high' ? 'text-orange-400' : bio.status === 'low' ? 'text-yellow-400' : 'text-red-500'}`}>{bio.value} <span className="text-xs text-white/30 font-normal">{bio.unit}</span></td>
                                <td className="p-3 font-mono text-white/40">{bio.range}</td>
                                <td className="p-3 text-right">
                                  {bio.status !== "normal" && (
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${bio.status === 'critical' ? 'bg-red-500 text-white' : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'}`}>
                                      {bio.status}
                                    </span>
                                  )}
                                  {bio.status === "normal" && <span className="text-[10px] text-white/20 uppercase font-bold">WNL</span>}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                       </table>
                     </div>
                  </div>

                  {activeReport.auditTrail && activeReport.auditTrail.length > 0 && (
                    <div className="mt-8 pt-4 border-t border-white/10">
                      <h3 className="text-sm uppercase tracking-widest font-bold text-white/50 mb-4 flex items-center gap-2">
                        <History className="w-4 h-4" /> Activity Timeline
                      </h3>
                      <div className="space-y-4 border-l-2 border-white/5 pl-4 ml-2">
                        {activeReport.auditTrail.map((log, idx) => (
                          <div key={idx} className="relative">
                            <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-500 border-2 border-black" />
                            <p className="text-xs text-white/40 mb-1">{new Date(log.date).toLocaleString()} • {log.actor}</p>
                            <p className="text-sm text-white/80">{log.action}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
               </div>

               <div className="border-t border-white/10 bg-black/60 backdrop-blur-md flex flex-col">
                 <div className="p-4 border-b border-white/5">
                   <label className="text-xs text-white/50 font-bold uppercase tracking-widest block mb-2">Clinician Notes / Addendum</label>
                   <textarea 
                     value={doctorNote}
                     onChange={(e) => setDoctorNote(e.target.value)}
                     placeholder="Add official medical remarks, request specific follow-ups, or explain rejection reason..." 
                     className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-colors min-h-[80px]"
                   />
                 </div>

                 <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                   <div className="text-xs text-white/30 hidden md:block">
                     By signing off, you accept medical responsibility for this extracted draft.
                   </div>
                   <div className="flex gap-3 flex-wrap justify-end w-full md:w-auto">
                      <button onClick={() => handleReportSignOff("Not Approved")} className="px-5 py-2.5 rounded-lg border border-red-500/50 text-red-400 hover:bg-red-500/10 font-bold transition-colors flex items-center gap-2 text-sm"><XCircle className="w-4 h-4" /> Not Approved</button>
                      <button onClick={() => handleReportSignOff("Further Review Needed")} className="px-5 py-2.5 rounded-lg border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 font-bold transition-colors flex items-center gap-2 text-sm"><HelpCircle className="w-4 h-4" /> Request Adjustments</button>
                      <button onClick={() => handleReportSignOff("Verified by Doctor")} className="px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold transition-colors shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center gap-2 text-sm"><FileSignature className="w-4 h-4" /> Sign & Approve</button>
                   </div>
                 </div>
               </div>
            </>
          ) : activeQuery ? (
            /* CHAT QUERY WORKSPACE */
            <>
               <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center backdrop-blur-3xl">
                  <div>
                    <h2 className="text-xl font-bold font-heading">Medical Chat Verification</h2>
                    <p className="text-xs text-white/50 mt-1 flex items-center gap-2">
                       <UserPlus className="w-3 h-3 text-blue-400" /> Patient UID: pat_{activeQuery.id.substring(4, 9)} • <Clock className="w-3 h-3 text-white/30 ml-2" /> {new Date(activeQuery.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
               </div>
               
               <div className="p-6 overflow-y-auto flex-1 scrollbar-none space-y-6">
                  
                  {/* User Input */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 border-l-4 border-l-white/20">
                     <div className="text-xs text-white/40 uppercase tracking-widest font-bold mb-2">Patient Prompt / Symptom Input</div>
                     <p className="text-white text-lg font-medium leading-relaxed">"{activeQuery.userMessage}"</p>
                  </div>

                  {/* AI Output Draft */}
                  <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-5 border-l-4 border-l-blue-500">
                     <div className="text-xs text-blue-400 uppercase tracking-widest font-bold mb-3 break-normal flex items-center gap-2">
                       <ShieldAlert className="w-4 h-4" /> AI Diagnostics Engine Draft (Awaiting Approval)
                     </div>
                     <p className="text-white/80 text-sm leading-relaxed whitespace-pre-line">{activeQuery.aiDraft}</p>

                     {/* Structured output if available */}
                     {activeQuery.structuredData && (
                        <div className="mt-5 grid grid-cols-2 gap-3">
                           {activeQuery.structuredData.riskLevel && (
                              <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                                 <div className="text-xs text-orange-400 uppercase tracking-widest">Risk Level Flagged</div>
                                 <div className="font-bold">{activeQuery.structuredData.riskLevel}</div>
                              </div>
                           )}
                           {activeQuery.structuredData.confidence && (
                              <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                                 <div className="text-xs text-blue-400 uppercase tracking-widest">Neural Confidence</div>
                                 <div className="font-bold">{activeQuery.structuredData.confidence}</div>
                              </div>
                           )}
                           {activeQuery.structuredData.nextSteps && (
                              <div className="col-span-2 bg-black/40 p-4 rounded-xl border border-white/5 mt-2">
                                 <div className="text-xs text-green-400 uppercase tracking-widest mb-2">Algorithm Next Steps Draft</div>
                                 <ul className="space-y-2">
                                 {activeQuery.structuredData.nextSteps.map((step: string, i: number) => (
                                    <li key={i} className="flex gap-2 text-sm text-white/80"><span className="text-blue-400">•</span> {step}</li>
                                 ))}
                                 </ul>
                              </div>
                           )}
                        </div>
                     )}
                  </div>
               </div>

               {/* Action Toolbar */}
               <div className="border-t border-white/10 bg-black/60 backdrop-blur-md flex flex-col">
                 <div className="p-4 border-b border-white/5">
                   <label className="text-xs text-blue-400 font-bold uppercase tracking-widest block mb-2">Attending Clinician Reply</label>
                   <textarea 
                     value={doctorNote}
                     onChange={(e) => setDoctorNote(e.target.value)}
                     placeholder="Type your authentic response. E.g 'The AI is correct, however given your history of asthma...'" 
                     className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors min-h-[80px]"
                   />
                 </div>

                 <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                   <div className="text-xs text-white/30 hidden md:block">
                     By signing off, you accept medical responsibility for this diagnosis.
                   </div>
                   <div className="flex gap-3 flex-wrap justify-end w-full md:w-auto">
                      <button onClick={() => handleQuerySignOff("Rejected")} className="px-5 py-2.5 rounded-lg border border-red-500/50 text-red-400 hover:bg-red-500/10 font-bold transition-colors flex items-center gap-2 text-sm"><XCircle className="w-4 h-4" /> Reject Answer</button>
                      <button onClick={() => handleQuerySignOff("Verified")} className="px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold transition-colors shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center gap-2 text-sm"><FileSignature className="w-4 h-4" /> Verify & Send Reply</button>
                   </div>
                 </div>
               </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-white/20">
               <FileSearch className="w-16 h-16 mb-4 text-white/10" />
               <p>Select a pending case or consult query to begin review.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
