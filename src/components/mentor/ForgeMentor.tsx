"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LucideSparkles, LucideX, LucideSend, LucideTerminal, LucideBrainCircuit, LucideZap, LucideMessageSquareCode } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ForgeMentorProps {
  isOpen: boolean;
  onClose: () => void;
  context: {
    title: string;
    type: 'theory' | 'coding';
    contentSnippet: string;
  };
}

export function ForgeMentor({ isOpen, onClose, context }: ForgeMentorProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: `Hello! I'm your Forge Mentor. I've analyzed the current ${context.type === 'theory' ? 'concept' : 'challenge'}: "${context.title}". How can I help you master it?` }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: 'user', content: input } as const];
    setMessages(newMessages);
    setInput("");

    // Mock AI response
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: `That's a great question! Regarding ${context.title}, the key architectural pattern here involves prioritizing component lifecycle optimization. Specifically, you should look into how the virtual DOM diffing algorithm handles these specific re-renders.` 
      }]);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          
          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md sm:max-w-lg bg-[#0A0A0B] border-l border-white/5 shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-white/2">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                     <LucideBrainCircuit className="w-6 h-6 animate-pulse shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
                  </div>
                  <div>
                     <h3 className="text-sm font-bold uppercase tracking-widest text-white">Forge Mentor</h3>
                     <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1">
                        <LucideZap className="w-3 h-3 fill-emerald-400" /> AI Online
                     </p>
                  </div>
               </div>
               <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-muted-foreground hover:text-white">
                  <LucideX className="w-5 h-5" />
               </button>
            </div>

            {/* Context Insights */}
            <div className="p-4 bg-indigo-500/5 border-b border-white/5">
                <div className="flex items-center gap-2 mb-2">
                   <LucideMessageSquareCode className="w-3 h-3 text-indigo-400" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Current Context Analysis</span>
                </div>
                 <div className="glass-card p-3 bg-white/2 border-white/5 text-xs text-muted-foreground line-clamp-2 italic leading-relaxed">
                   &ldquo;{context.contentSnippet}&rdquo;
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-auto p-6 space-y-6 scrollbar-none">
               {messages.map((m, i) => (
                 <div key={i} className={cn("flex flex-col", m.role === 'user' ? "items-end" : "items-start")}>
                    <div className={cn(
                      "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed",
                      m.role === 'user' 
                        ? "bg-indigo-600 text-white shadow-lg" 
                        : "glass-card bg-white/5 border-white/10"
                    )}>
                       {m.content}
                    </div>
                 </div>
               ))}
               <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white/2 border-t border-white/5">
               <div className="relative group">
                  <textarea
                    rows={2}
                    placeholder="Ask a clarifying question..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    className="w-full bg-[#030617] border border-white/10 rounded-2xl p-4 pr-14 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none transition-all placeholder:text-muted-foreground/50"
                  />
                  <button 
                    onClick={handleSend}
                    className="absolute right-3 bottom-4 w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center text-white hover:bg-indigo-400 transition-colors shadow-lg"
                  >
                     <LucideSend className="w-4 h-4" />
                  </button>
               </div>
               <div className="mt-4 flex items-center justify-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  <div className="flex items-center gap-1.5"><LucideTerminal className="w-3 h-3 text-indigo-400" /> Code Review</div>
                  <div className="flex items-center gap-1.5"><LucideSparkles className="w-3 h-3 text-emerald-400" /> Concept Deep Dive</div>
               </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
