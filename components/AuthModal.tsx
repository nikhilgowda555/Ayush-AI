"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Phone, Mail, Loader2, LockKeyhole, UserPlus, Fingerprint, CalendarDays, KeyRound, Building2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth, useAppStore } from "@/lib/store";

type AuthStep = "options" | "details" | "otp-mobile" | "otp-govt" | "verifying";

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, setAuthenticated, pendingAction, clearPendingAction } = useAuth();
  const { setUser } = useAppStore(); // Need to update global user mock if available
  
  const [step, setStep] = useState<AuthStep>("options");
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    mobile: "",
    govtIdType: "Aadhaar",
    govtId: "",
    email: "",
    dob: "",
    gender: "Other",
  });
  
  const [mobileOtp, setMobileOtp] = useState("");
  const [govtOtp, setGovtOtp] = useState("");

  // Reset state when modal opens
  useEffect(() => {
    if (authModalOpen) {
      setStep("options");
      setMobileOtp("");
      setGovtOtp("");
      setFormData({
        username: "",
        fullName: "",
        mobile: "",
        govtIdType: "Aadhaar",
        govtId: "",
        email: "",
        dob: "",
        gender: "Other",
      });
    }
  }, [authModalOpen]);

  // Handle keyboard escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAuthModalOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [setAuthModalOpen]);

  if (!authModalOpen) return null;

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.username || !formData.mobile || !formData.govtId) return;
    setStep("otp-mobile");
  };

  const handleMobileVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileOtp.length < 4) return;
    setStep("otp-govt");
  };

  const handleGovtVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (govtOtp.length < 4) return;
    
    setStep("verifying");
    
    // Simulate secure OTP verification latency and set user data
    setTimeout(() => {
       setUser({ name: formData.fullName || "Verified User", id: "user_123" });
       setAuthenticated(true);
       setAuthModalOpen(false);
       
       if (pendingAction) {
          pendingAction();
          clearPendingAction();
       }
    }, 2000);
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAuthModalOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-black/90 border border-white/10 p-8 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col max-h-[90vh]"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none" />
             
             <button 
                onClick={() => setAuthModalOpen(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10"
             >
                <X className="w-5 h-5" />
             </button>

             <div className="mb-6 flex-shrink-0">
               <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center border border-white/10 mb-4">
                 <ShieldCheck className="w-6 h-6 text-blue-400" />
               </div>
               <h2 className="text-2xl font-bold font-heading mb-2">Secure Verification</h2>
               <p className="text-sm text-white/50 leading-relaxed">
                 To protect your medical privacy and verify your identity, please complete the Ayush Health ID onboarding process.
               </p>
             </div>

             <div className="flex-1 overflow-y-auto pr-2 scrollbar-none pb-4">
               {step === "options" && (
                  <div className="space-y-3">
                    <button 
                      onClick={() => setStep("details")}
                      className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                        <UserPlus className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-left">
                         <div className="font-bold text-sm">Create / Link Health Profile</div>
                         <div className="text-xs text-white/40">ABHA & Aadhaar KYC Supported</div>
                      </div>
                    </button>
                    
                    <div className="mt-6 text-center text-xs text-white/30 flex items-center justify-center gap-2">
                       <LockKeyhole className="w-3 h-3" /> Encrypted by DPDP Standards
                    </div>
                  </div>
               )}

               {step === "details" && (
                  <form onSubmit={handleDetailsSubmit} className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-4">
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-white/70 block mb-1">Full Name <span className="text-red-400">*</span></label>
                        <input required type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors" placeholder="As per Govt ID" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-white/70 block mb-1">Username <span className="text-red-400">*</span></label>
                        <input required type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors" placeholder="Choose a unique ID" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-white/70 block mb-1">Mobile Number <span className="text-red-400">*</span></label>
                        <div className="flex">
                           <span className="bg-white/5 border border-white/10 border-r-0 rounded-l-lg p-3 text-sm text-white/50 flex items-center">+91</span>
                           <input required type="tel" maxLength={10} value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value.replace(/\D/g, '')})} className="w-full bg-black/50 border border-white/10 rounded-r-lg p-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors" placeholder="10-digit mobile" />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-bold text-white/70 block mb-1">Email ID <span className="text-white/30 font-normal">(Optional)</span></label>
                        <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors" placeholder="your@email.com" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-white/70 block mb-1">Date of Birth <span className="text-red-400">*</span></label>
                        <input required type="date" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors text-white/70 [color-scheme:dark]" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-white/70 block mb-1">Gender <span className="text-red-400">*</span></label>
                        <select required value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors appearance-none text-white/70">
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 mt-2">
                       <label className="text-xs font-bold text-white/70 block mb-3 flex items-center gap-2">
                         <Building2 className="w-4 h-4 text-blue-400" /> Govt ID Verification <span className="text-red-400">*</span>
                       </label>
                       <div className="flex gap-4 mb-3">
                         <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-white/80 transition-colors text-white/60">
                           <input type="radio" checked={formData.govtIdType === 'Aadhaar'} onChange={() => setFormData({...formData, govtIdType: 'Aadhaar'})} className="accent-blue-500" /> Aadhaar 
                         </label>
                         <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-white/80 transition-colors text-white/60">
                           <input type="radio" checked={formData.govtIdType === 'ABHA'} onChange={() => setFormData({...formData, govtIdType: 'ABHA'})} className="accent-blue-500" /> ABHA ID
                         </label>
                       </div>
                       <input required type="text" maxLength={14} value={formData.govtId} onChange={e => setFormData({...formData, govtId: e.target.value.replace(/[^A-Za-z0-9]/g, '')})} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors font-mono tracking-widest placeholder:tracking-normal" placeholder={`Enter ${formData.govtIdType} Number`} />
                    </div>

                    <button 
                      type="submit"
                      disabled={!formData.fullName || !formData.username || !formData.mobile || !formData.govtId}
                      className="w-full mt-4 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                    >
                      <span className="relative z-10">Proceed to Verify</span>
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
                    </button>
                    <button 
                      type="button"
                      onClick={() => setStep("options")}
                      className="w-full mt-2 py-2 text-sm text-white/40 hover:text-white transition-colors"
                    >
                      Back to options
                    </button>
                  </form>
               )}

               {step === "otp-mobile" && (
                  <form onSubmit={handleMobileVerify} className="animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="flex items-center gap-3 mb-6 p-4 bg-white/5 border border-white/10 rounded-xl">
                       <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                       <div>
                         <div className="text-sm font-bold text-white/90">Primary Mobile OTP</div>
                         <div className="text-xs text-white/40">Sent to +91 {formData.mobile}</div>
                       </div>
                    </div>
                    <input 
                      type="text" 
                      maxLength={4}
                      value={mobileOtp}
                      onChange={(e) => setMobileOtp(e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full bg-black/50 border border-white/20 rounded-xl p-4 text-center text-2xl font-mono tracking-[1em] focus:outline-none focus:border-blue-500/50 transition-colors placeholder:text-white/10"
                      placeholder="••••"
                      autoFocus
                    />
                    <button 
                      type="submit"
                      disabled={mobileOtp.length !== 4}
                      className="w-full mt-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Verify Mobile
                    </button>
                    <button type="button" onClick={() => setStep("details")} className="w-full mt-4 py-2 text-sm text-white/40 hover:text-white transition-colors">Edit Details</button>
                  </form>
               )}

               {step === "otp-govt" && (
                  <form onSubmit={handleGovtVerify} className="animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="flex items-center gap-3 mb-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                       <Fingerprint className="w-5 h-5 text-blue-400 flex-shrink-0" />
                       <div>
                         <div className="text-sm font-bold text-white/90">{formData.govtIdType} Verification</div>
                         <div className="text-xs text-blue-400/80">OTP sent to {formData.govtIdType}-linked mobile number</div>
                       </div>
                    </div>
                    <input 
                      type="text" 
                      maxLength={6}
                      value={govtOtp}
                      onChange={(e) => setGovtOtp(e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full bg-black/50 border border-white/20 rounded-xl p-4 text-center text-2xl font-mono tracking-[0.8em] focus:outline-none focus:border-blue-500/50 transition-colors placeholder:text-white/10"
                      placeholder="••••••"
                      autoFocus
                    />
                    <button 
                      type="submit"
                      disabled={govtOtp.length !== 6}
                      className="w-full mt-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Complete KYC & Login
                    </button>
                    <button type="button" onClick={() => setStep("otp-mobile")} className="w-full mt-4 py-2 text-sm text-white/40 hover:text-white transition-colors">Back</button>
                  </form>
               )}

               {step === "verifying" && (
                  <div className="flex flex-col items-center justify-center py-12 animate-in zoom-in-95 duration-300">
                     <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-6" />
                     <h3 className="font-bold text-lg mb-2">Creating Protected Tunnel...</h3>
                     <p className="text-sm text-white/40 text-center max-w-xs">{formData.govtIdType} Verified. Binding Ayush Health ID dynamically via DPDP encryption schemas...</p>
                  </div>
               )}
             </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
