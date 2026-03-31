"use client";

import { motion } from "framer-motion";
import Link from 'next/link'
import { FileCode2, LucideSearch, LucideFilter, LucideChevronRight, LucideZap } from 'lucide-react'
import { CONTENT_CHALLENGES } from '@/lib/coding-data';
import { cn } from "@/lib/utils";
import { useState } from "react";

const CATEGORIES = ['All', 'React', 'JavaScript', 'CSS', 'HTML', 'TypeScript', 'Web API'];
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

export default function ChallengesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const filteredChallenges = CONTENT_CHALLENGES.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || 
                         c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = category === "All" || c.tags.includes(category) || c.type === category;
    const matchesDifficulty = difficulty === "All" || c.difficulty === difficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="flex-1 overflow-auto p-6 md:p-12">
      <main className="max-w-7xl mx-auto space-y-12 pb-20">
        {/* Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 mb-2">
                <LucideZap className="w-4 h-4 fill-indigo-400" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Practical mode</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Coding <span className="premium-gradient-text italic">Challenges</span></h1>
             <p className="text-muted-foreground text-lg max-w-xl">Master high-performance frontend patterns through hands-on practical exercises.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
             <div className="relative group w-full sm:w-64">
                <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  placeholder="Find a challenge..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl h-12 pl-10 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-full transition-all"
                />
             </div>
             <button className="glass-card h-12 px-6 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors w-full sm:w-auto">
                <LucideFilter className="w-4 h-4" />
                <span className="text-sm font-medium">Sort</span>
             </button>
          </div>
        </section>

        {/* Filters Group */}
        <section className="space-y-4">
           <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                    category === cat ? "bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]" : "glass-card text-muted-foreground hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
           </div>
           
           <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mr-2">Level:</span>
              {DIFFICULTIES.map(diff => (
                <button 
                  key={diff} 
                  onClick={() => setDifficulty(diff)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                    difficulty === diff ? "bg-white/20 text-white" : "text-muted-foreground hover:bg-white/5"
                  )}
                >
                  {diff}
                </button>
              ))}
           </div>
        </section>

        {/* Challenge Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((challenge, idx) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
            >
              <Link 
                href={`/challenges/${challenge.id}`}
                className="group flex flex-col h-full glass-card p-6 overflow-hidden relative border-white/5 hover:border-indigo-500/50 hover:shadow-[0_0_40px_rgba(99,102,241,0.1)] transition-all"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -translate-y-16 translate-x-16 group-hover:bg-indigo-500/10 transition-colors" />

                <div className="flex items-start justify-between mb-6 relative">
                   <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all transform group-hover:rotate-6">
                      <FileCode2 className="w-6 h-6" />
                   </div>
                   <div className={cn(
                      "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest",
                      challenge.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400' :
                      challenge.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                      'bg-rose-500/10 text-rose-400'
                    )}>
                      {challenge.difficulty}
                   </div>
                </div>

                <div className="space-y-2 flex-1 relative">
                   <h3 className="text-xl font-bold group-hover:text-white transition-colors leading-snug">
                      {challenge.title}
                   </h3>
                   <div className="flex flex-wrap gap-2 pt-2">
                      {challenge.tags.map((tag: string) => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground group-hover:text-indigo-300 transition-colors">
                           #{tag}
                        </span>
                      ))}
                   </div>
                </div>

                <div className="mt-8 flex items-center justify-between pt-4 border-t border-white/5 relative">
                   <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      <LucideZap className="w-3 h-3 text-amber-500 fill-amber-500" />
                      124 Solves
                   </div>
                   <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-indigo-400 group-hover:translate-x-1 transition-transform">
                      Forge Now <LucideChevronRight className="w-3.5 h-3.5" />
                   </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </section>

        {filteredChallenges.length === 0 && (
          <div className="text-center py-32 space-y-4">
             <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <LucideSearch className="w-8 h-8 text-muted-foreground" />
             </div>
             <p className="text-muted-foreground text-lg">No challenges found matching your criteria.</p>
             <button onClick={() => {setSearch(""); setCategory("All"); setDifficulty("All");}} className="text-primary hover:underline text-sm font-bold uppercase tracking-widest">Clear all filters</button>
          </div>
        )}
      </main>
    </div>
  )
}
