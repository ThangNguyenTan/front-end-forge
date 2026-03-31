"use client";

import { motion } from "framer-motion";
import { LucideZap, LucideCode2, LucideLayout, LucideGauge, LucideAccessibility, LucideSparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const SKILLS = [
  { name: "JavaScript", score: 85, icon: LucideCode2, color: "text-amber-400", border: "border-amber-400/20", glow: "shadow-[0_0_20px_rgba(245,158,11,0.2)]" },
  { name: "React Console", score: 72, icon: LucideZap, color: "text-sky-400", border: "border-sky-400/20", glow: "shadow-[0_0_20px_rgba(14,165,233,0.2)]" },
  { name: "Layout/CSS", score: 94, icon: LucideLayout, color: "text-emerald-400", border: "border-emerald-400/20", glow: "shadow-[0_0_20px_rgba(16,185,129,0.2)]" },
  { name: "Performance", score: 60, icon: LucideGauge, color: "text-indigo-400", border: "border-indigo-400/20", glow: "shadow-[0_0_20px_rgba(99,102,241,0.2)]" },
  { name: "Accessibility", score: 78, icon: LucideAccessibility, color: "text-rose-400", border: "border-rose-400/20", glow: "shadow-[0_0_20px_rgba(244,63,94,0.2)]" },
];

export function MasteryMatrix() {
  return (
    <div className="glass-card p-10 space-y-10 relative overflow-hidden bg-white/2">
       {/* Background Grid Pattern */}
       <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />

       <div className="flex items-center justify-between relative z-10">
          <div className="space-y-1">
             <div className="flex items-center gap-2">
                <LucideSparkles className="w-4 h-4 text-indigo-400" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Skill Analytics</h3>
             </div>
             <h4 className="text-3xl font-bold tracking-tight">Mastery <span className="premium-gradient-text italic">Matrix</span></h4>
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-4 py-2 rounded-full bg-white/5 border border-white/5">
             Updated 2h ago
          </div>
       </div>

       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 relative z-10">
          {SKILLS.map((skill, idx) => (
            <motion.div
               key={skill.name}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.1, duration: 0.6 }}
               className="flex flex-col items-center gap-4 sm:gap-6 group"
            >
               {/* Progress Ring */}
               <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90 transform">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="transparent"
                      className="text-white/5"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="transparent"
                      strokeDasharray="251.2"
                      style={{ 
                        strokeDashoffset: 251.2 - (251.2 * skill.score) / 100 
                      }}
                      className={cn(skill.color, "transition-all duration-1000 ease-out")}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className={cn("absolute inset-0 flex items-center justify-center rounded-full transition-all group-hover:scale-110", skill.color)}>
                     <skill.icon className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                  {/* Glow ring */}
                  <div className={cn("absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity", skill.glow)} />
               </div>

               <div className="text-center space-y-1">
                  <p className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-widest">{skill.name}</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60">{skill.score}% MASTERED</p>
               </div>
            </motion.div>
          ))}
       </div>

       {/* Detailed Feedback Callout */}
       <div className="mt-12 p-6 rounded-3xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-between relative z-10 group hover:bg-indigo-500/10 transition-all cursor-pointer">
          <div className="flex items-center gap-6">
             <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                <LucideGauge className="w-6 h-6" />
             </div>
             <div>
                <p className="text-sm font-bold text-white uppercase tracking-widest">Growth Recommendation</p>
                <p className="text-xs text-muted-foreground mt-1 max-w-sm">Focus on <b>Advanced Performance Patterns</b>. You&apos;ve completed 80% of JS but only 60% of Performance tracks.</p>
             </div>
          </div>
          <div className="px-6 py-2 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
             Launch Track
          </div>
       </div>

       {/* Visual Spark element */}
       <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl opacity-30 -translate-y-12 translate-x-12" />
    </div>
  );
}
