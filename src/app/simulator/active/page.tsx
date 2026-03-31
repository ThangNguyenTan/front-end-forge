"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useMemo } from "react";
import { LucideChevronRight, LucideChevronLeft, LucideClock, LucideCheckCircle2, LucideCode2, LucideSparkles, LucideX } from "lucide-react";
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CONTENT_THEORY } from '@/lib/theory-data';
import { CONTENT_CHALLENGES } from '@/lib/coding-data';
import { ChallengeIDE } from '@/components/challenge/ChallengeIDE';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from "@/lib/utils";

export default function ActiveSimulatorPage() {
  const searchParams = useSearchParams();
  const track = searchParams.get('track') || 'core';
  
  const sessionQuestions = useMemo(() => {
    let poolTheory = [...CONTENT_THEORY];
    let poolPractical = [...CONTENT_CHALLENGES];

    // Simple track filtering logic
    if (track === 'senior') {
      poolTheory = poolTheory.filter(q => q.difficulty === 'Hard' || q.tags.some(t => ['perf', 'architecture', 'security'].includes(t.toLowerCase())));
      poolPractical = poolPractical.filter(q => q.difficulty === 'Hard');
    } else if (track === 'ui') {
      poolTheory = poolTheory.filter(q => q.tags.some(t => ['css', 'a11y', 'styling'].includes(t.toLowerCase())));
    } else if (track === 'core') {
      poolTheory = poolTheory.filter(q => q.difficulty !== 'Hard');
    }

    // fallback if pool is too small
    if (poolTheory.length < 4) poolTheory = CONTENT_THEORY;
    if (poolPractical.length < 1) poolPractical = CONTENT_CHALLENGES;

    const selectedTheory = poolTheory.sort(() => 0.5 - Math.random()).slice(0, 4);
    const selectedPractical = poolPractical.sort(() => 0.5 - Math.random()).slice(0, 1);
    
    return [...selectedTheory, ...selectedPractical].sort(() => 0.5 - Math.random());
  }, [track]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = sessionQuestions[currentIndex];

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsCompleted(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = () => {
    setIsCompleted(true);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030617] p-6 selection:bg-indigo-500/30">
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="glass-card max-w-2xl w-full p-12 text-center space-y-8 relative overflow-hidden"
        >
           <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500" />
           
           <div className="w-24 h-24 rounded-3xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mx-auto shadow-[0_0_40px_rgba(16,185,129,0.2)]">
              <LucideCheckCircle2 className="w-12 h-12" />
           </div>
           
           <div className="space-y-4">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-[10px] uppercase font-bold tracking-widest text-muted-foreground border border-white/5">
                Simulation Complete: <span className="text-white">{track.toUpperCase()} TRACK</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Mission Accomplished.</h2>
             <p className="text-muted-foreground max-w-md mx-auto text-lg">Your technical agility within the <b>{track}</b> landscape has been recorded. Your skill profile is being updated.</p>
           </div>
           
           <div className="grid grid-cols-2 gap-4 py-8">
              <div className="glass-card p-8 bg-white/5 border-white/5 flex flex-col items-center group hover:bg-white/10 transition-colors">
                 <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Accuracy</p>
                 <p className="text-4xl font-bold text-emerald-400">92%</p>
                 <div className="mt-4 flex gap-1">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-3 rounded-full bg-emerald-500/30" />)}
                 </div>
              </div>
              <div className="glass-card p-8 bg-white/5 border-white/5 flex flex-col items-center group hover:bg-white/10 transition-colors">
                 <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Speed Rank</p>
                 <p className="text-4xl font-bold text-indigo-400">Top 3%</p>
                 <div className="mt-4 flex gap-1">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-3 rounded-full bg-indigo-500/30" />)}
                 </div>
              </div>
           </div>

           <div className="flex gap-4">
              <Link href="/simulator" className="glass-card flex-1 h-14 flex items-center justify-center text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
                 Switch Track
              </Link>
              <Link href="/" className="premium-button flex-1 h-14 flex items-center justify-center text-xs font-bold uppercase tracking-widest">
                 View Rankings
              </Link>
           </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#030617] overflow-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Simulation Header */}
      <header className="glass-header h-16 flex items-center justify-between px-6 lg:px-12 z-50 bg-[#030617]/80 backdrop-blur-xl border-b border-white/5 shadow-2xi">
        <div className="flex items-center gap-6">
           <Link href="/simulator" className="p-2 hover:bg-white/10 rounded-full transition-all text-muted-foreground hover:text-white">
              <LucideX className="w-5 h-5" />
           </Link>
           <div className="h-6 w-px bg-white/10" />
           <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-50">Active Simulation:</span>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">{track} Track</span>
           </div>
        </div>

        <div className={cn(
          "flex items-center gap-3 px-6 py-2 rounded-full glass-card border-none bg-indigo-500/5",
          timeLeft < 300 ? "text-rose-400 animate-pulse border border-rose-500/30" : "text-white"
        )}>
           <LucideClock className="w-4 h-4" />
           <span className="text-lg font-mono font-bold tracking-widest">{formatTime(timeLeft)}</span>
        </div>

        <button 
          onClick={handleComplete}
          className="text-[10px] font-black uppercase tracking-widest px-6 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-all shadow-lg"
        >
           Final Submission
        </button>
      </header>

      {/* Progress Track */}
      <div className="h-0.5 bg-white/5 w-full overflow-hidden">
         <div 
            className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)] transition-all duration-1000 ease-out"
            style={{ width: `${((currentIndex + 1) / sessionQuestions.length) * 100}%` }}
         />
      </div>

      <main className="flex-1 flex overflow-hidden">
        {/* Dynamic Question Render */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {currentQuestion.type === 'Coding' ? (
              <ChallengeIDE challenge={currentQuestion} />
            ) : (
              <div className="flex-1 overflow-auto p-12 lg:p-24 relative">
                 <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto space-y-12 relative z-10">
                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm">
                      <LucideSparkles className="w-4 h-4 fill-indigo-400" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Theoretical Phase</span>
                   </div>
                   
                   <h2 className="text-4xl md:text-7xl font-bold tracking-tight leading-[1.05] max-w-3xl">
                      {currentQuestion.title}
                   </h2>

                   <div className="prose prose-invert prose-2xl max-w-none pt-12 border-t border-white/5 prose-headings:font-bold prose-code:text-indigo-400 prose-code:bg-black/40 prose-code:px-2 prose-code:py-1 prose-img:rounded-3xl prose-p:leading-relaxed prose-p:text-white/80">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {currentQuestion.brief}
                      </ReactMarkdown>
                   </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Internal Navigation Footer */}
      <footer className="h-24 bg-[#030617]/90 backdrop-blur-3xl border-t border-white/5 flex items-center justify-between px-12 z-50">
         <div className="flex flex-col gap-1">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-50">Current Progress</span>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white whitespace-nowrap">
               PHASE <span className="text-indigo-400 text-lg tabular-nums">0{currentIndex + 1}</span> / <span className="opacity-40">0{sessionQuestions.length}</span>
            </div>
         </div>
         
         <div className="flex items-center gap-4">
            <button 
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex(prev => prev - 1)}
              className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center hover:bg-white/5 transition-all text-muted-foreground hover:text-white disabled:opacity-30 disabled:cursor-not-allowed border-white/5 shadow-lg"
            >
               <LucideChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => {
                if (currentIndex === sessionQuestions.length - 1) {
                  handleComplete();
                } else {
                  setCurrentIndex(prev => prev + 1);
                }
              }}
              className="h-14 px-12 premium-button gap-3 group text-xs font-black uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(99,102,241,0.4)]"
            >
               <span>{currentIndex === sessionQuestions.length - 1 ? 'End Simulation' : 'Advance Phase'}</span>
               <LucideChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
         </div>
      </footer>
    </div>
  )
}
