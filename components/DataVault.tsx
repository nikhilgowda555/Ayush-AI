"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Shield, FileText, Lock, Plus } from "lucide-react";

export function DataVault() {
  const reports = [
    { date: "Oct 24, 2023", title: "Complete Blood Count", doctor: "Auto-verified" },
    { date: "Aug 12, 2023", title: "MRI Scan - Lower Back", doctor: "Dr. L. Sharma" },
    { date: "Jan 05, 2023", title: "Annual Health Checkup", doctor: "Dr. A. Gupta" },
  ];

  return (
    <section id="vault" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 mb-6">
            <Lock className="w-4 h-4" />
            <span className="text-sm font-bold tracking-wide uppercase">End-to-End Encrypted</span>
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading mb-6"
          >
            Secure Health Vault
          </motion.h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Your medical history, prescriptions, and lab reports stored securely. Accessible anytime, anywhere, with clinical-grade encryption.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FileText className="text-blue-400" /> Recent Records
            </h3>
            {reports.map((report, i) => (
              <GlassCard key={i} delay={i * 0.1} glowColor="transparent" className="p-4 hover:bg-white/10 cursor-pointer flex justify-between items-center group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1">{report.title}</div>
                    <div className="text-sm text-white/40">{report.date} • {report.doctor}</div>
                  </div>
                </div>
                <div className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity pr-4">
                  View full report
                </div>
              </GlassCard>
            ))}
          </div>

          <div>
            <GlassCard glowColor="rgba(59, 130, 246, 0.1)" className="h-full flex flex-col justify-center items-center text-center p-8 border-dashed border-2 bg-transparent hover:bg-white/5">
              <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                <Plus className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Upload New Record</h3>
              <p className="text-white/40 text-sm">
                Drag and drop PDF, images, or DICOM files. AI will automatically extract relevant data.
              </p>
            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
}
