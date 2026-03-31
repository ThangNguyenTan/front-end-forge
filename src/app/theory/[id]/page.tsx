"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { getTheoryById, CONTENT_THEORY } from "@/lib/theory-data";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LucideChevronLeft, LucideChevronRight, LucideClock, LucideBookOpen, LucideSparkles, LucideArrowLeft, LucideCheckCircle2, LucideRotateCw, LucideThumbsUp } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { cn, calculateReadingTime } from "@/lib/utils";
import { ForgeMentor } from "@/components/mentor/ForgeMentor";
import { useState, useMemo } from "react";

export default function TheoryDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const theory = getTheoryById(id);
  const [confidence, setConfidence] = useState<'low' | 'medium' | 'high' | null>(null);
  const [isMentorOpen, setIsMentorOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const currentIndex = useMemo(() => 
    CONTENT_THEORY.findIndex(q => q.id === id), 
  [id]);

  const prevQuestion = CONTENT_THEORY[currentIndex - 1];
  const nextQuestion = CONTENT_THEORY[currentIndex + 1];

  if (!theory) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-rose-500/10 flex items-center justify-center text-rose-500">
           <LucideRotateCw className="w-8 h-8 animate-spin" />
        </div>
        <p className="text-xl font-bold tracking-tight">Question not found.</p>
        <Link href="/theory" className="premium-button px-8 h-12 uppercase text-xs tracking-widest gap-2">
           <LucideArrowLeft className="w-4 h-4" />
           Back to Library
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden bg-background">
      {/* Sticky Progress Bar */}
      <motion.div 
        className="fixed top-16 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Atmospheric backgrounds */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Banner */}
      <div className="h-14 lg:h-16 flex items-center justify-between px-6 lg:px-12 glass-header border-b border-white/5 sticky top-0 z-40 backdrop-blur-xl">
         <div className="flex items-center gap-4">
            <Link href="/theory" className="p-2 hover:bg-white/10 rounded-full transition-all text-muted-foreground hover:text-white">
               <LucideChevronLeft className="w-5 h-5" />
            </Link>
            <div className="hidden sm:flex items-center gap-3">
               <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <LucideBookOpen className="w-4 h-4" />
               </div>
               <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground line-clamp-1">{theory.title}</span>
            </div>
         </div>
         
         <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsMentorOpen(true)}
              className="h-9 px-4 rounded-full glass-card hover:bg-white/5 text-[10px] uppercase font-bold tracking-widest hidden md:flex items-center gap-2 group transition-all"
            >
               <LucideSparkles className="w-3 h-3 text-indigo-400 animate-pulse group-hover:scale-125 transition-transform" />
               Forge Mentor
            </button>
            <button className={cn(
              "h-9 px-5 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all gap-2 flex items-center",
              confidence === 'high' ? "bg-emerald-500 text-white" : "premium-button-outline"
            )} onClick={() => setConfidence('high')}>
               <LucideCheckCircle2 className="w-3.5 h-3.5" />
               {confidence === 'high' ? 'Mastered' : 'Mark as Mastered'}
            </button>
         </div>

         {theory && (
           <ForgeMentor 
             isOpen={isMentorOpen} 
             onClose={() => setIsMentorOpen(false)} 
             context={{
               title: theory.title,
               type: 'theory',
               contentSnippet: theory.brief.substring(0, 500)
             }}
           />
         )}
      </div>

      <div className="flex-1 overflow-auto bg-gradient-to-b from-indigo-500/5 via-transparent to-transparent">
        <main className="max-w-4xl mx-auto px-6 py-12 lg:py-24 space-y-12 pb-32">
          {/* Metadata */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
               <div className={cn(
                 "inline-flex items-center gap-2 px-3 py-1 rounded-lg border",
                 theory.difficulty === 'Easy' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                 theory.difficulty === 'Medium' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                 "bg-rose-500/10 text-rose-400 border-rose-500/20"
               )}>
                  <span className="text-[10px] font-black uppercase tracking-[0.1em]">{theory.difficulty} Level</span>
               </div>
               <div className="flex items-center gap-2 text-muted-foreground">
                  <LucideClock className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Est. {calculateReadingTime(theory.brief)}min read</span>
               </div>
            </div>

            <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.1]"
            >
              {theory.title}
            </motion.h1>

            <div className="flex items-center gap-3 pt-4 border-t border-white/5">
               {theory.tags.map(tag => (
                 <span key={tag} className="px-3 py-1 rounded-lg glass-card text-[10px] font-bold text-muted-foreground uppercase tracking-widest">#{tag}</span>
               ))}
            </div>
          </section>

          {/* Markdown Content */}
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-invert prose-lg max-w-none pt-12 border-t border-white/5 selection:bg-indigo-500/30"
          >
            <div className="relative overflow-visible">
               <ReactMarkdown 
                 remarkPlugins={[remarkGfm]}
                 components={{
                   // eslint-disable-next-line @typescript-eslint/no-explicit-any
                   code({ inline, className, children, ...props }: any) {
                     return !inline ? (
                       <div className="relative group my-8">
                         <div className="absolute top-0 right-0 p-3 flex gap-2">
                           <div className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500/30" />
                           <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/30" />
                           <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/30" />
                         </div>
                         <pre className="!bg-[#0A0A0B] !p-6 rounded-2xl border border-white/5 font-mono text-sm leading-relaxed overflow-x-auto shadow-2xl">
                           <code className={className} {...props}>
                             {children}
                           </code>
                         </pre>
                       </div>
                     ) : (
                       <code className="bg-white/10 px-1.5 py-0.5 rounded text-indigo-400 font-medium" {...props}>
                         {children}
                       </code>
                     )
                   },
                   img({ src, alt }: { src?: string; alt?: string }) {
                     return (
                        <div className="my-12 relative group rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                           {/* eslint-disable-next-line @next/next/no-img-element */}
                           <img src={src} alt={alt} className="w-full h-auto transform transition-transform group-hover:scale-[1.02] duration-700" />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-bottom p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="text-xs text-white/60 mt-auto flex items-center gap-2">
                                <LucideSparkles className="w-3 h-3 text-indigo-400" />
                                {alt}
                              </span>
                           </div>
                        </div>
                     )
                   }
                 }}
               >
                 {theory.brief}
               </ReactMarkdown>
            </div>
          </motion.section>

          {/* Interactive Confidence Footer */}
          <section className="py-20 border-t border-white/5 space-y-12">
             <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 mx-auto mb-6">
                   <LucideThumbsUp className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight">How confident do you feel about this?</h3>
                <p className="text-muted-foreground text-sm max-w-sm mx-auto">Tracking your confidence helps us prioritize your daily practice.</p>
             </div>
             
             <div className="flex items-center justify-center gap-4">
                {['low', 'medium', 'high'].map((level) => (
                   <button 
                      key={level}
                      onClick={() => setConfidence(level as 'low' | 'medium' | 'high')}
                      className={cn(
                        "w-32 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all border",
                        confidence === level 
                         ? level === 'high' ? "bg-emerald-500 border-emerald-400 text-white shadow-[0_0_30px_rgba(16,185,129,0.3)]" : 
                           level === 'medium' ? "bg-amber-500 border-amber-400 text-white shadow-[0_0_30px_rgba(245,158,11,0.3)]" : 
                           "bg-indigo-600 border-indigo-500 text-white shadow-[0_0_30px_rgba(99,102,241,0.3)]"
                         : "glass-card text-muted-foreground hover:bg-white/5"
                      )}
                   >
                     {level}
                   </button>
                ))}
             </div>
          </section>

          {/* Sequential Navigation Enhancement */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
            {prevQuestion ? (
              <Link
                href={`/theory/${prevQuestion.id}`}
                className="group p-8 glass-card bg-white/5 hover:bg-white/10 transition-all border-white/5 hover:border-indigo-500/30 text-left"
              >
                <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">
                  <LucideChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  Previous Insight
                </div>
                <p className="font-bold text-xl leading-snug group-hover:text-white transition-colors">{prevQuestion.title}</p>
              </Link>
            ) : <div />}

            {nextQuestion && (
              <Link
                href={`/theory/${nextQuestion.id}`}
                className="group p-8 glass-card bg-indigo-500/5 hover:bg-indigo-500/10 transition-all border-indigo-500/20 hover:border-indigo-500/50 text-right"
              >
                <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-4 justify-end">
                  Next Chapter
                  <LucideChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="font-bold text-xl leading-snug group-hover:text-white transition-colors">{nextQuestion.title}</p>
              </Link>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
