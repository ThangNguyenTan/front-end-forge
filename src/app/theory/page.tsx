"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from 'next/link'
import { BookOpen, LucideSearch, LucideChevronRight, LucideFilter, LucideStar, LucideZap, LucideBookCheck } from 'lucide-react'
import { CONTENT_THEORY } from '@/lib/theory-data';
import { cn, calculateReadingTime } from "@/lib/utils";
import { useState, useMemo } from "react";

export default function TheoryPage() {
  const [search, setSearch] = useState("");
  const [activeTopic, setActiveTopic] = useState("All");
  
  const topics = useMemo(() => ["All", ...Array.from(new Set(CONTENT_THEORY.flatMap(q => q.tags)))], []);
  
  const filteredQuestions = useMemo(() => {
    return CONTENT_THEORY.filter(q => {
      const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase()) ||
                          q.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesTopic = activeTopic === "All" || q.tags.includes(activeTopic);
      return matchesSearch && matchesTopic;
    }).slice(0, 40); // Limit for list performance
  }, [search, activeTopic]);

  return (
    <div className="flex-1 overflow-auto p-6 md:p-12 relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <main className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Header Enhancement */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400">
               <LucideZap className="w-4 h-4 fill-indigo-400" />
               <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Theory Vault</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight">Theory <span className="premium-gradient-text italic">Library</span></h1>
            <p className="text-muted-foreground text-lg max-w-xl font-medium">Master the underlying architecture of modern web technologies with {CONTENT_THEORY.length} expert concepts. </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
             <div className="relative group w-full md:w-80">
                <LucideSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Seach across concepts..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-white/5 border border-white/5 rounded-2xl h-14 pl-12 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full transition-all backdrop-blur-md"
                />
             </div>
             <button className="glass-card h-14 px-6 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors w-full sm:w-auto">
                <LucideFilter className="w-4 h-4" />
                <span className="text-sm font-medium">Sort</span>
             </button>
          </div>
        </section>

        {/* Improved Topics Filter */}
        <section className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none">
           {topics.map((topic, idx) => (
             <motion.button 
               key={topic} 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.05 }}
               onClick={() => setActiveTopic(topic)}
               className={cn(
                 "px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-[0.15em] transition-all whitespace-nowrap",
                 activeTopic === topic ? "bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]" : "glass-card text-muted-foreground hover:text-white"
               )}
             >
                {topic}
             </motion.button>
           ))}
        </section>

        {/* Questions Grid with Staggered Entry */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-20">
          <AnimatePresence mode="popLayout">
            {filteredQuestions.map((question, idx) => (
              <motion.div
                key={question.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.02, duration: 0.4 }}
              >
                <Link 
                  href={`/theory/${question.id}`}
                  className="group flex flex-col justify-between p-6 glass-card hover:bg-white/5 hover:border-indigo-500/30 transition-all relative overflow-hidden"
                >
                  <div className="flex items-start gap-5 relative z-10">
                     <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all transform group-hover:rotate-6">
                        <BookOpen className="w-6 h-6" />
                     </div>
                     <div className="space-y-2 flex-1">
                        <h3 className="font-bold text-lg group-hover:text-indigo-400 transition-colors line-clamp-1">
                          {question.title}
                        </h3>
                        <div className="flex items-center gap-3">
                           {question.tags.map(tag => (
                             <span key={tag} className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold group-hover:text-white transition-colors">#{tag}</span>
                           ))}
                           <div className={cn(
                             "px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-tighter border",
                             question.difficulty === 'Easy' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                             question.difficulty === 'Medium' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                             "bg-rose-500/10 text-rose-400 border-rose-500/20"
                           )}>
                              {question.difficulty}
                           </div>
                           <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-bold uppercase tracking-widest group-hover:text-white transition-colors">
                              <LucideBookCheck className="w-3 h-3" />
                              {calculateReadingTime(question.brief)}min
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-end">
                     <LucideChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>

                  {/* Aesthetic Background Spark */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors" />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </section>

        {filteredQuestions.length === 0 && (
          <div className="text-center py-40">
             <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <LucideSearch className="w-8 h-8 text-muted-foreground" />
             </div>
             <p className="text-muted-foreground text-xl font-medium italic">No concepts found matching your search.</p>
             <button onClick={() => {setSearch(""); setActiveTopic("All");}} className="text-indigo-400 hover:underline text-sm font-bold uppercase tracking-widest mt-4">Clear filters</button>
          </div>
        )}
      </main>
    </div>
  )
}
