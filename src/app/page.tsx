"use client";

import { motion } from "framer-motion";
import { LucideLineChart, LucideZap, LucideTrophy, LucideFlame, LucideArrowUpRight, LucideCheckCircle2, LucidePlay, LucideSparkles, LucideBookOpen, LucideChevronRight } from "lucide-react";
import { MasteryMatrix } from "@/components/dashboard/MasteryMatrix";
import { PerformanceAnalytics } from "@/components/dashboard/PerformanceAnalytics";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

const STATS = [
  { label: "Questions Solved", value: "128", icon: LucideCheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Current Streak", value: "14 Days", icon: LucideFlame, color: "text-amber-400", bg: "bg-amber-500/10" },
  { label: "Ranking", value: "Top 2%", icon: LucideTrophy, color: "text-indigo-400", bg: "bg-indigo-500/10" },
  { label: "Avg. Speed", value: "1.2s", icon: LucideZap, color: "text-sky-400", bg: "bg-sky-500/10" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'main' | 'analytics'>('main');

  return (
    <div className="flex-1 overflow-auto p-6 md:p-12 relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto space-y-12 pb-20">
        {/* Welcome Section */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 mb-2">
               <LucideSparkles className="w-4 h-4 fill-indigo-400" />
               <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Developer Console</span>
            </div>
            <h1 className="text-4xl md:text-6xl max-w-2xl leading-[1.05] font-bold tracking-tight">
              Sharpen your skills, <br/><span className="premium-gradient-text italic">Forge</span> your future.
            </h1>
          </motion.div>

          {/* Tab Switcher */}
          <div className="flex p-1.5 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-xl">
             <button 
               onClick={() => setActiveTab('main')}
               className={cn(
                 "px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
                 activeTab === 'main' ? "bg-indigo-600 text-white shadow-xl" : "text-muted-foreground hover:text-white"
               )}
             >
                Console
             </button>
             <button 
               onClick={() => setActiveTab('analytics')}
               className={cn(
                 "px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
                 activeTab === 'analytics' ? "bg-indigo-600 text-white shadow-xl" : "text-muted-foreground hover:text-white"
               )}
             >
                Analytics
             </button>
          </div>
        </section>

        <AnimatePresence mode="wait">
          {activeTab === 'main' ? (
            <motion.div
              key="main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              {/* Stats Grid */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {STATS.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="glass-card p-6 flex flex-col items-start justify-between min-h-[160px] group hover:border-indigo-500/30 transition-all relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -translate-y-12 translate-x-12" />
                    
                    <div className="flex w-full items-start justify-between relative">
                      <div className={cn("p-2.5 rounded-xl", stat.bg, stat.color)}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                      <LucideArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors" />
                    </div>
                    <div className="mt-4 relative">
                      <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
              </section>

              {/* Mastery Analytics */}
              <section>
                 <MasteryMatrix />
              </section>

              {/* Main Console Layout */}
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-32">
                {/* Left Column: Focus & Daily */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Daily Forge Card */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="glass-card p-10 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/5 relative overflow-hidden group border-white/5"
                  >
                    <div className="relative z-10 space-y-8">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Daily Forge Challenge</span>
                         </div>
                         <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                            Ends In <span className="text-white">04:22:12</span>
                         </div>
                      </div>
                      <div>
                        <h3 className="text-4xl md:text-5xl font-bold tracking-tight">React Performance <br/>Optimization II</h3>
                        <p className="text-muted-foreground mt-4 max-w-md text-lg leading-relaxed font-medium">Test your ability to virtualize large lists and optimize re-renders using useMemo.</p>
                      </div>
                      <div className="flex flex-col sm:flex-row items-center gap-8">
                        <Link href="/challenges/react-1" className="premium-button gap-3 h-14 px-10">
                          <LucidePlay className="w-4 h-4 fill-white" />
                          <span>Start Now</span>
                        </Link>
                        <div className="flex items-center gap-4">
                           <div className="flex -space-x-3">
                              {[1,2,3,4].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#030617] bg-zinc-800" />
                              ))}
                           </div>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">+1.2k solved today</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute right-[-5%] bottom-[-10%] opacity-10 group-hover:opacity-20 transition-opacity">
                       <LucideLineChart className="w-80 h-80 text-indigo-400" />
                    </div>
                  </motion.div>

                  {/* Quick Actions Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                     <Link href="/theory" className="glass-card p-8 group hover:bg-white/5 transition-all">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                           <LucideBookOpen className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold mb-2">Explore Library</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">280+ architectural concepts and interview questions.</p>
                     </Link>
                     <Link href="/simulator" className="glass-card p-8 group hover:bg-white/5 transition-all border-indigo-500/10">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                           <LucideSparkles className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold mb-2">Mock Interview</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">Launch a realistic, high-stakes timed simulator session.</p>
                     </Link>
                  </div>
                </div>

                {/* Right Column: Activity & Stats */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Activity Stream */}
                  <div className="glass-card p-8 space-y-8 flex-1 bg-white/2 overflow-hidden relative">
                     <div className="flex items-center justify-between relative z-10">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-white">Recent Activity</h4>
                        <span className="text-[10px] font-bold text-indigo-400 cursor-pointer hover:underline">View all</span>
                     </div>
                     
                     <div className="space-y-6 relative z-10">
                        {[
                          { label: "Completed React Challenge", time: "2h ago", icon: LucideCheckCircle2, color: "text-emerald-400" },
                          { label: "Mastered 'The Event Loop'", time: "5h ago", icon: LucideZap, color: "text-indigo-400" },
                          { label: "Started Mock Interview", time: "1d ago", icon: LucideSparkles, color: "text-amber-400" },
                        ].map((act, i) => (
                          <div key={i} className="flex gap-4 items-start group">
                             <div className={cn("mt-1 p-1.5 rounded-lg bg-white/5", act.color)}>
                                <act.icon className="w-4 h-4" />
                             </div>
                             <div>
                                <p className="text-sm font-medium group-hover:text-white transition-colors">{act.label}</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">{act.time}</p>
                             </div>
                          </div>
                        ))}
                     </div>

                     <div className="pt-8 border-t border-white/5 relative z-10">
                        <div className="flex items-center justify-between mb-4">
                           <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Mastery Score</span>
                           <span className="text-sm font-bold text-white">2,840 XP</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                           <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 w-[65%]" />
                        </div>
                     </div>

                     <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                  </div>

                  {/* Achievement Card */}
                  <div className="glass-card p-8 bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/10 group hover:bg-amber-500/15 transition-all">
                     <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                           <LucideTrophy className="w-5 h-5" />
                        </div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">Milestone reached</h4>
                     </div>
                     <p className="font-bold text-xl leading-snug">Elite Problem Solver</p>
                     <p className="text-xs text-muted-foreground mt-2 leading-relaxed">You've solved more than 100 Javascript challenges this month.</p>
                  </div>
                </motion.div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
               <PerformanceAnalytics />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
