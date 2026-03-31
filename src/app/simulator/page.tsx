"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LucideZap, LucideSparkles, LucideClock, LucidePlay, LucideTrophy, LucideBookOpen, LucideCode2, LucideTarget, LucideShieldCheck, LucideChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const TRACKS = [
  { 
    id: 'core', 
    label: 'Core Frontend', 
    desc: 'Perfect for Junior/Mid-level roles focusing on fundamentals.',
    icon: LucideCode2, 
    color: 'text-sky-400', 
    bg: 'bg-sky-500/10' 
  },
  { 
    id: 'senior', 
    label: 'Senior Architect', 
    desc: 'Hard-hitting performance and architecture deep-dives.',
    icon: LucideShieldCheck, 
    color: 'text-indigo-400', 
    bg: 'bg-indigo-500/10' 
  },
  { 
    id: 'ui', 
    label: 'UI Specialist', 
    desc: 'Advanced CSS, Accessibility, and Design Systems mastery.',
    icon: LucideSparkles, 
    color: 'text-emerald-400', 
    bg: 'bg-emerald-500/10' 
  },
  { 
    id: 'custom', 
    label: 'Custom Focus', 
    desc: 'Mix and match topics to your specific interview needs.',
    icon: LucideTarget, 
    color: 'text-amber-400', 
    bg: 'bg-amber-500/10' 
  },
];

const DURATIONS = [15, 30, 45, 60];

export default function SimulatorSetup() {
  const [selectedTrack, setSelectedTrack] = useState('core');
  const [duration, setDuration] = useState(30);

  return (
    <div className="flex-1 overflow-auto p-6 md:p-12 relative bg-[#030617] selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Visual background atmospheric elements */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none" />

      <main className="max-w-6xl mx-auto space-y-12 relative z-10 pb-32">
        {/* Header Enhancement */}
        <section className="text-left space-y-6 pt-12 max-w-4xl">
           <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 mb-2 border border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
           >
              <LucideTarget className="w-4 h-4 fill-indigo-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Simulation Phase 01</span>
           </motion.div>
           <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-[0.9]">
             Pick your <br/><span className="premium-gradient-text italic">Interview Track</span>
           </h1>
           <p className="text-muted-foreground text-xl max-w-2xl leading-relaxed font-medium">
             Tailor the "Forge Engine" to your career goals. High-fidelity questions curated for specific job roles.
           </p>
        </section>

        {/* Tracks Selection Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
           {TRACKS.map((track, idx) => (
             <motion.button
                key={track.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedTrack(track.id)}
                className={cn(
                   "p-8 rounded-3xl text-left transition-all relative overflow-hidden group border",
                   selectedTrack === track.id 
                    ? "bg-indigo-600/10 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]" 
                    : "glass-card border-white/5 hover:bg-white/5 hover:border-white/10"
                )}
             >
                <div className="flex items-start justify-between relative z-10">
                   <div className={cn("p-4 rounded-2xl", track.bg, track.color)}>
                      <track.icon className="w-8 h-8" />
                   </div>
                   {selectedTrack === track.id && (
                     <motion.div layoutId="selection-glow" className="w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)]" />
                   )}
                </div>
                
                <div className="mt-8 relative z-10">
                   <h3 className="text-2xl font-bold tracking-tight mb-2 group-hover:text-white transition-colors">{track.label}</h3>
                   <p className="text-muted-foreground text-sm font-medium leading-relaxed max-w-xs">{track.desc}</p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between relative z-10 text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-white transition-colors">
                   <span>20+ Questions</span>
                   <LucideChevronRight className="w-4 h-4" />
                </div>

                {/* Subtle Background Glow on card hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
             </motion.button>
           ))}
        </section>

        {/* Duration & Difficulty Quick Panel */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 items-center">
           <div className="glass-card p-10 space-y-6 flex-1 col-span-2 bg-[#0A0A0B]/50">
              <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center gap-3">
                    <LucideClock className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Target duration</h3>
                 </div>
                 <span className="text-sm font-mono text-indigo-400 font-bold">{duration} MINUTES</span>
              </div>
              <div className="flex items-center gap-3">
                 {DURATIONS.map(time => (
                   <button
                      key={time}
                      onClick={() => setDuration(time)}
                      className={cn(
                        "flex-1 py-4 rounded-2xl text-xs font-bold transition-all border",
                        duration === time
                         ? "bg-white/10 border-white/20 text-white shadow-xl scale-[1.02]"
                         : "text-muted-foreground hover:bg-white/5 border-transparent"
                      )}
                   >
                      {time}M
                   </button>
                 ))}
              </div>
           </div>

           <div className="flex flex-col gap-6">
              <div className="p-8 rounded-3xl bg-indigo-600 group relative overflow-hidden flex flex-col justify-between h-full min-h-[160px] shadow-[0_20px_50px_rgba(79,70,229,0.3)]">
                 <div className="relative z-10">
                    <h4 className="text-xs font-black uppercase tracking-widest text-indigo-200">Confidence Mode</h4>
                    <p className="text-lg font-bold text-white mt-1">High Stakes</p>
                 </div>
                 <Link href={`/simulator/active?track=${selectedTrack}`} className="relative z-10 w-full py-4 rounded-xl bg-white text-[#030617] text-center font-black text-xs uppercase tracking-widest hover:bg-indigo-50 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                    Start Simulation <LucidePlay className="w-3 h-3 fill-current" />
                 </Link>
                 
                 {/* Aesthetic "Sparkles" behind the button */}
                 <div className="absolute top-[-20%] right-[-10%] opacity-20 pointer-events-none group-hover:rotate-12 transition-transform duration-700">
                    <LucideZap className="w-48 h-48 text-white" />
                 </div>
              </div>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-[0.2em] px-4">
                 <LucideSparkles className="w-3 h-3 inline mr-2 text-indigo-400" /> Questions will be picked based on the <b>{TRACKS.find(t=>t.id===selectedTrack)?.label}</b> track.
              </p>
           </div>
        </section>
      </main>
    </div>
  )
}
