"use client";

import { motion } from "framer-motion";
import { LucideTarget, LucideZap, LucideActivity, LucideTrophy } from "lucide-react";
import { cn } from "@/lib/utils";

const TRENDS = [
  { day: "Mon", accuracy: 82, speed: 1.4 },
  { day: "Tue", accuracy: 78, speed: 1.5 },
  { day: "Wed", accuracy: 94, speed: 1.1 },
  { day: "Thu", accuracy: 88, speed: 1.2 },
  { day: "Fri", accuracy: 96, speed: 0.9 },
  { day: "Sat", accuracy: 92, speed: 1.0 },
  { day: "Sun", accuracy: 98, speed: 0.8 },
];

export function PerformanceAnalytics() {

  return (
    <div className="space-y-8 pb-12">
       {/* Header with Title */}
       <div className="flex items-center justify-between">
          <div className="space-y-1">
             <div className="flex items-center gap-2">
                <LucideActivity className="w-4 h-4 text-emerald-400" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Preparedness Deep-Dive</h3>
             </div>
             <h4 className="text-3xl font-bold tracking-tight">Performance <span className="premium-gradient-text italic">Analytics</span></h4>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Trend Chart (Simulated with div scaling) */}
          <div className="lg:col-span-2 glass-card p-8 bg-white/2 border-indigo-500/10 relative overflow-hidden h-[360px] flex flex-col group">
             <div className="flex items-center justify-between mb-8 relative z-10">
                <h5 className="text-xs font-bold uppercase tracking-widest text-white">Weekly Mastery Trend</h5>
                <div className="flex gap-4">
                   <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" /> Accuracy (%)
                   </div>
                   <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-400">
                      <div className="w-2 h-2 rounded-full bg-indigo-400" /> Speed (s)
                   </div>
                </div>
             </div>

             <div className="flex-1 flex items-end justify-between gap-4 relative z-10 px-4">
                {TRENDS.map((t, i) => (
                  <div key={t.day} className="flex-1 flex flex-col items-center gap-4 group/bar h-full justify-end relative">
                     {/* Accuracy Bar */}
                     <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${(t.accuracy / 100) * 160}px` }}
                        transition={{ delay: 0.5 + (i * 0.1), duration: 1 }}
                        className="w-full relative rounded-t-lg bg-emerald-500/10 group-hover/bar:bg-emerald-500/20 transition-all border-t border-emerald-500/50"
                     >
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white opacity-0 group-hover/bar:opacity-100 transition-opacity">
                           {t.accuracy}%
                        </div>
                     </motion.div>
                     {/* Speed Line (represented by dots for simplicity) */}
                     <motion.div 
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.5 + (i * 0.1) }}
                        style={{ bottom: `${(t.speed / 2) * 180}px` }}
                        className="absolute w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] z-20 group-hover/bar:scale-150 transition-all"
                     />

                     <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-2">{t.day}</span>
                  </div>
                ))}
                {/* Simulated background horizontal grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8 opacity-[0.05]">
                   {[1,2,3,4].map(line => <div key={line} className="w-full h-px bg-white" />)}
                </div>
             </div>

             {/* Background glow enhancement */}
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-indigo-500/10 transition-colors" />
          </div>

          {/* Right Metrics Panel */}
          <div className="space-y-6">
             <div className="glass-card p-6 flex flex-col justify-between bg-[#0A0A0B] border-white/5 h-[165px] group overflow-hidden">
                <div className="flex items-center justify-between">
                   <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
                      <LucideTrophy className="w-5 h-5" />
                   </div>
                   <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">+12.4% vs Last Week</span>
                </div>
                <div>
                   <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Global Speed Rank</p>
                   <h5 className="text-3xl font-bold tracking-tight">Top 3% <span className="text-sm font-medium text-white/40 ml-2">Worldwide</span></h5>
                </div>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
             </div>

             <div className="glass-card p-6 flex flex-col justify-between bg-white/2 border-white/5 h-[165px] group overflow-hidden">
                <div className="flex items-center justify-between">
                   <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
                      <LucideTarget className="w-5 h-5" />
                   </div>
                   <div className="h-6 w-16 bg-white/5 rounded-full overflow-hidden flex">
                      <div className="h-full bg-emerald-500 w-[94%]" />
                   </div>
                </div>
                <div>
                   <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Session Accuracy</p>
                   <h5 className="text-3xl font-bold tracking-tight">94.2% <span className="text-sm font-medium text-white/40 ml-2">Avg. Score</span></h5>
                </div>
             </div>
          </div>
       </div>

       {/* Accuracy Heatmap simulation */}
       <div className="glass-card p-8 bg-white/2 border-white/5 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-8">
             <h5 className="text-xs font-bold uppercase tracking-widest text-white">Consistency Matrix</h5>
             <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                <span>Lower Intensity</span>
                 <div className="flex gap-1 px-2">
                   {[1,2,3,4,5].map(v => (
                     <div 
                       key={v} 
                       className="w-3 h-3 rounded-sm bg-indigo-500" 
                       style={{ opacity: v * 0.2 }} 
                     />
                   ))}
                </div>
                <span>Peak Performance</span>
             </div>
          </div>
          
          <div className="overflow-x-auto scrollbar-none">
             <div className="flex gap-1.5 min-w-[800px] lg:min-w-0">
                {Array.from({ length: 24 }).map((_, col) => (
                   <div key={col} className="flex flex-col gap-1.5 flex-1">
                      {Array.from({ length: 7 }).map((_, row) => {
                        const intensity = Math.floor(Math.random() * 5);
                        return (
                          <motion.div 
                            key={row}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: (col * row) * 0.005 }}
                            className={cn(
                              "aspect-square rounded-sm border border-white/5 transition-colors cursor-pointer",
                              intensity === 0 ? "bg-white/5" :
                              intensity === 1 ? "bg-indigo-500/20" :
                              intensity === 2 ? "bg-indigo-500/40" :
                              intensity === 3 ? "bg-indigo-500/60" :
                              "bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.3)] animate-pulse"
                            )}
                          />
                        );
                      })}
                   </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
}
