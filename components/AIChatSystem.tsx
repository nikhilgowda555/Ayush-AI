"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Paperclip, Microchip, User, Activity, CheckCircle2, AlertTriangle } from "lucide-react";
import { useChat, Message, useAuth, useAppStore } from "@/lib/store";

export function AIChatSystem() {
  const { requireAuth } = useAuth();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  
  // Global State
  const { messages, addMessage } = useChat();
  const { chatQueries, addChatQuery } = useAppStore();
  
  const isPending = chatQueries.some(q => q.type === "medical" && q.status === "Pending Review");
  const inputRef = useRef<HTMLInputElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isPending]);

  const handleSend = () => requireAuth(() => {
    if (!query.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: query };
    addMessage(userMsg);
    setQuery("");
    setShowSuggestions(false);

    // Doctor Queue System - Push to Dashboard instead of answering instantly
    addChatQuery({
      id: Date.now().toString(),
      type: "medical",
      userMessage: query,
      aiDraft: "Based on the symptoms described, I'm analyzing potential clinical pathways. The algorithm indicates signs of potential fatigue or mild viral infection, but this requires confirmation.",
      status: "Pending Review",
      timestamp: new Date().toISOString(),
      structuredData: {
        riskLevel: "Low to Moderate",
        confidence: "84%",
        nextSteps: ["Rest and hydration", "Monitor temperature", "Consult GP if symptoms persist > 48hrs"]
      }
    });

  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    requireAuth(() => {
      const file = e.target.files?.[0];
      if (!file) return;
      
      addMessage({ id: Date.now().toString(), role: "user", content: `Uploaded: ${file.name}` });
      setShowSuggestions(false);
      
      addChatQuery({
        id: Date.now().toString(),
        type: "medical",
        userMessage: `Scanned Document: ${file.name}`,
        aiDraft: "I've scanned the document you just securely attached. Since this is an advanced diagnostic panel, please use the Data Vault to get the optimal tabular OCR structure and Doctor-in-the-Loop review.",
        status: "Pending Review",
        timestamp: new Date().toISOString(),
        structuredData: {
          riskLevel: "System Info",
          confidence: "100%",
          nextSteps: ["Open Data Vault from Navbar", "Click Add New Record", "Upload PDF or Image"]
        }
      });
      
      if (inputRef.current) inputRef.current.value = ""; // Clear main text input if anything was typed
      if (e.target) e.target.value = ""; // Clear file input
    });
  };

  return (
    <motion.div 
      className="relative w-full max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      
      {/* Messages Display Area */}
      <AnimatePresence>
        {!showSuggestions && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 max-h-[60vh] overflow-y-auto pr-2 scrollbar-none flex flex-col gap-4 text-left"
          >
            {messages.map((msg) => (
              <motion.div 
                key={msg.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 p-5 rounded-2xl ${msg.role === 'user' ? 'bg-white/5 border border-white/10 ml-auto max-w-[80%]' : msg.role === 'doctor-validation' ? 'bg-green-500/10 border border-green-500/20 max-w-[90%]' : 'bg-blue-500/10 border border-blue-500/20 max-w-[90%]'}`}
              >
                <div className="flex-shrink-0 mt-1">
                  {msg.role === 'user' ? (
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"><User className="w-4 h-4" /></div>
                  ) : msg.role === 'doctor-validation' ? (
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400"><CheckCircle2 className="w-5 h-5" /></div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400"><Activity className="w-4 h-4" /></div>
                  )}
                </div>
                <div className="flex-1">
                  <div className={`text-sm mb-1 font-bold ${msg.role === 'user' ? 'text-white/50' : msg.role === 'doctor-validation' ? 'text-green-400' : 'text-blue-400'}`}>
                    {msg.role === 'user' ? 'You' : msg.role === 'doctor-validation' ? 'Verified by Real Doctor' : 'Ayush AI Diagnostic Engine'}
                  </div>
                  <div className="text-white/90 leading-relaxed text-lg">{msg.content}</div>
                  
                  {msg.structuredData && (
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                        <div className="text-xs text-white/40 uppercase tracking-widest mb-1">Risk Level</div>
                        <div className="font-bold text-yellow-500">{msg.structuredData.riskLevel}</div>
                      </div>
                      <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                        <div className="text-xs text-white/40 uppercase tracking-widest mb-1">AI Confidence</div>
                        <div className="font-bold text-blue-400">{msg.structuredData.confidence}</div>
                      </div>
                      <div className="col-span-2 bg-black/40 p-4 rounded-xl border border-white/5 mt-2">
                        <div className="text-xs text-white/40 uppercase tracking-widest mb-2">Recommended Next Steps</div>
                        <ul className="space-y-2">
                          {msg.structuredData.nextSteps.map((step: string, i: number) => (
                            <li key={i} className="flex gap-2 text-sm text-white/80"><span className="text-blue-400">•</span> {step}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            
            {isPending && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 p-5 rounded-2xl bg-orange-500/5 border border-orange-500/20 max-w-[90%]">
                <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                  <AlertTriangle className="w-4 h-4 animate-pulse" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-sm font-bold text-orange-400 uppercase tracking-widest">Medical Safety Lock Activted</div>
                  <div className="text-white/70 mt-1">The AI analysis draft has been securely routed to the Doctor Dashboard.<br/>Awaiting human clinician sign-off before rendering clinical guidance.</div>
                  <div className="flex gap-1.5 mt-3">
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={endOfMessagesRef} />
          </motion.div>
        )}
      </AnimatePresence>

      <div 
        className={`relative z-20 flex items-center bg-black/40 backdrop-blur-2xl border transition-all duration-500 rounded-[2rem] p-2 shadow-2xl ${
          isFocused ? "border-purple-500/50 shadow-[0_0_50px_-12px_rgba(168,85,247,0.5)] bg-black/60" : "border-white/10"
        }`}
      >
        <div className="pl-6 text-blue-400">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Describe your symptoms or upload a medical report..."
          className="flex-1 bg-transparent border-none outline-none text-white text-lg md:text-xl px-4 py-5 font-normal placeholder:text-white/30"
          disabled={isPending}
        />
        
        <div className="flex items-center gap-2 pr-2">
          <input type="file" className="hidden" id="chat-file-upload" onChange={handleFileUpload} />
          <button 
             onClick={() => document.getElementById("chat-file-upload")?.click()}
             className="p-4 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors flex items-center justify-center"
          >
            <Paperclip className="w-5 h-5" />
          </button>
          <button 
            onClick={handleSend}
            disabled={isPending || !query.trim()}
            className={`p-4 rounded-full transition-all duration-300 flex items-center justify-center ${
              query.trim() && !isPending
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-100 cursor-pointer hover:scale-105" 
                : "bg-white/5 text-white/30 scale-95 cursor-not-allowed"
            }`}
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {(isFocused && showSuggestions && query.length === 0 && messages.length === 0) && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-4 p-6 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl text-left z-10"
          >
            <h3 className="text-white/40 font-medium mb-4 text-sm uppercase tracking-wider">Suggested Diagnostics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Persistent headache and blurry vision",
                "Analyze recent blood test results",
                "Understand high cholesterol risks",
                "Check eligibility for Ayushman Bharat"
              ].map((item, i) => (
                <button 
                  key={i}
                  className="text-left px-5 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all text-white/80 hover:text-white flex items-center gap-3 cursor-pointer"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setQuery(item);
                  }}
                >
                  <Microchip className="w-4 h-4 text-purple-400" />
                  {item}
                </button>
              ))}
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40">
              <span>Powered by state-of-the-art medical LLMs</span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Doctor in the loop
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
