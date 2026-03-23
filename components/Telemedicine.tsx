"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Video, Phone, Calendar as CalendarIcon, MapPin, AlertCircle } from "lucide-react";

export function Telemedicine() {
  return (
    <section id="telemedicine" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          <div className="w-full md:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold font-heading mb-6"
            >
              World-Class Care, <br/>From Anywhere.
            </motion.h2>
            <p className="text-lg text-white/50 mb-8 max-w-md">
              Connect instantly with top specialists for follow-ups, second opinions, and general consultations through our ultra-secure, low-latency video platform.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                { icon: <Video className="w-5 h-5" />, title: "HD Video Consultations", desc: "Crystal clear audio and video." },
                { icon: <CalendarIcon className="w-5 h-5" />, title: "Smart Scheduling", desc: "Book appointments instantly." },
                { icon: <MapPin className="w-5 h-5" />, title: "Local Doctor Network", desc: "Find the best specialists near you." }
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-white/5 text-blue-400">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-white/40 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-white text-black px-8 py-4 rounded-full font-bold font-heading hover:scale-105 active:scale-95 transition-transform flex items-center gap-2">
              <CalendarIcon className="w-5 h-5" /> Book Consultation
            </button>
          </div>

          <div className="w-full md:w-1/2">
            <GlassCard glowColor="rgba(59, 130, 246, 0.2)" className="aspect-video relative overflow-hidden p-0 border border-white/20">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Live Consultation
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <div className="text-xl font-bold font-heading">Dr. Rajesh Kumar</div>
                  <div className="text-sm text-white/60">Senior Neurologist, AIIMS</div>
                </div>
                <div className="flex gap-3">
                  <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors border border-white/10">
                    <Video className="w-5 h-5" />
                  </button>
                  <button className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-colors shadow-lg shadow-red-500/20">
                    <Phone className="w-5 h-5 fill-current" />
                  </button>
                </div>
              </div>
            </GlassCard>
            
            {/* Smart Appointment Booking Section */}
            <GlassCard delay={0.2} glowColor="rgba(168, 85, 247, 0.15)" className="mt-6">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold text-xl font-heading flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-purple-400" /> Smart Appointment Booking
                </h4>
                <div className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/50 border border-white/10">
                  Oct 2026
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {[24, 25, 26, 27, 28].map((day, i) => (
                    <button key={i} className={`flex-shrink-0 flex flex-col items-center justify-center w-16 h-20 rounded-2xl border transition-all ${i === 1 ? 'bg-purple-600/20 border-purple-500/50 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.2)]' : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'}`}>
                      <span className="text-xs mb-1 uppercase tracking-widest">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}</span>
                      <span className="text-xl font-bold font-heading">{day}</span>
                    </button>
                  ))}
                </div>
                
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                  {["09:00 AM", "11:30 AM", "02:15 PM", "04:00 PM"].map((time, i) => (
                    <button key={i} className={`py-2 rounded-xl text-sm font-medium border transition-colors ${i === 2 ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20' : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'}`}>
                      {time}
                    </button>
                  ))}
                  <button className="py-2.5 rounded-xl text-sm font-bold border border-white/10 text-white/50 col-span-2 bg-transparent">
                    View full schedule
                  </button>
                </div>

                <div className="mt-4 w-full">
                  <button className="w-full bg-white text-black py-4 rounded-xl font-bold font-heading hover:bg-gray-200 transition-colors">
                    Confirm Appointment — ₹499
                  </button>
                </div>

              </div>
            </GlassCard>
            
          </div>

        </div>
      </div>
    </section>
  );
}
