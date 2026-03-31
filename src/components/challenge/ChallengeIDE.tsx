'use client'

import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { SandpackProvider, SandpackLayout, SandpackPreview } from '@codesandbox/sandpack-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Challenge } from '@/types'
import { ChevronLeft, Send, Lightbulb, Play, LucideCode2, LucideSparkles, LucideCheckCircle2, LucideRotateCw } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { ForgeMentor } from '@/components/mentor/ForgeMentor'

interface ChallengeIDEProps {
  challenge: Challenge
}

export function ChallengeIDE({ challenge }: ChallengeIDEProps) {
  const [code, setCode] = useState(challenge.starter_code?.['App.js'] || '// Start coding here...')
  const [activeTab, setActiveTab] = useState<'brief' | 'solution'>('brief')
  const [isMentorOpen, setIsMentorOpen] = useState(false)
  
  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden text-foreground">
      {/* Header */}
      <header className="glass-header h-14 flex items-center justify-between px-4 lg:px-6 z-50">
        <div className="flex items-center gap-4">
          <Link href="/challenges" className="p-2 hover:bg-white/10 rounded-full transition-colors text-muted-foreground hover:text-white">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div className="h-4 w-px bg-white/10 mx-1" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
               <LucideCode2 className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight">{challenge.title}</h1>
              <div className="flex items-center gap-2">
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-wider",
                  challenge.difficulty === 'Easy' ? 'text-green-400' :
                  challenge.difficulty === 'Medium' ? 'text-yellow-400' :
                  'text-red-400'
                )}>
                  {challenge.difficulty}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMentorOpen(true)}
            className="premium-button-outline h-9 px-4 text-xs group transition-all"
          >
            <LucideSparkles className="h-3.5 w-3.5 mr-2 text-indigo-400 animate-pulse group-hover:scale-125" />
            Mentor
          </button>
          <button className="premium-button h-9 px-5 text-xs">
            <Send className="h-3.5 w-3.5 mr-2" />
            Submit
          </button>
        </div>

        <ForgeMentor 
          isOpen={isMentorOpen} 
          onClose={() => setIsMentorOpen(false)} 
          context={{
            title: challenge.title,
            type: 'coding',
            contentSnippet: `Current Solution Fragment:\n${code.substring(0, 400)}`
          }}
        />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left: Brief */}
        <div className="w-[35%] border-r border-white/5 flex flex-col bg-card/30 backdrop-blur-sm overflow-hidden">
             <div className="flex border-b border-white/5 p-1 bg-white/5">
                 <button 
                    onClick={() => setActiveTab('brief')}
                    className={cn(
                      "flex-1 px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-md",
                      activeTab === 'brief' ? "bg-white/10 text-white shadow-sm" : "text-muted-foreground hover:text-white hover:bg-white/5"
                    )}>
                      Brief
                 </button>
                 <button 
                    onClick={() => setActiveTab('solution')}
                    className={cn(
                      "flex-1 px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-md",
                      activeTab === 'solution' ? "bg-white/10 text-white shadow-sm" : "text-muted-foreground hover:text-white hover:bg-white/5"
                    )}>
                      Solution
                 </button>
             </div>
             
             <div className="flex-1 overflow-auto p-8 prose prose-invert prose-sm max-w-none scrollbar-thin">
                {activeTab === 'brief' ? (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {challenge.brief || 'No brief provided for this challenge.'}
                    </ReactMarkdown>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-6 pt-12">
                         <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary animate-float">
                             <LucideSparkles className="h-8 w-8" />
                         </div>
                         <div className="space-y-2">
                           <h3 className="text-lg font-bold">Solution Locked</h3>
                           <p className="text-xs text-muted-foreground px-8 leading-relaxed">
                             Practice first! You need to submit a working solution to reveal the detailed explanation and AI feedback.
                           </p>
                         </div>
                         <button className="premium-button h-11 px-8 text-xs uppercase tracking-widest">
                             Submit Solution
                         </button>
                    </div>
                )}
             </div>
        </div>

        {/* Right: IDE */}
        <div className="flex-1 flex flex-col overflow-hidden bg-background">
             <SandpackProvider 
                template="react"
                theme="dark"
                files={{
                  '/App.js': code
                }}
             >
                 <SandpackLayout className="h-full border-0 !rounded-none flex flex-col overflow-hidden !bg-transparent">
                      <div className="flex-1 flex overflow-hidden">
                         <div className="flex-1 border-r border-white/5 overflow-hidden flex flex-col bg-background/50">
                            <div className="h-10 flex items-center px-4 bg-white/5 border-b border-white/5 text-[10px] font-bold text-muted-foreground uppercase tracking-widest items-center">
                               <LucideCode2 className="w-3 h-3 mr-2" />
                               App.js
                            </div>
                             <Editor
                                height="calc(100% - 40px)"
                                defaultLanguage="javascript"
                                theme="vs-dark"
                                value={code}
                                onChange={(val) => setCode(val || '')}
                                options={{
                                  minimap: { enabled: false },
                                  fontSize: 14,
                                  lineNumbers: 'on',
                                  roundedSelection: true,
                                  scrollBeyondLastLine: false,
                                  readOnly: false,
                                  cursorStyle: 'line',
                                  automaticLayout: true,
                                  padding: { top: 20 },
                                  fontFamily: 'var(--font-mono)'
                                }}
                             />
                         </div>
                         <div className="w-[45%] flex flex-col overflow-hidden bg-background/30">
                            <div className="flex border-b border-white/5 p-1 bg-white/5 h-10">
                                <button className="flex-1 px-4 py-1 text-[10px] font-bold uppercase tracking-widest transition-all rounded-md bg-white/10 text-white">
                                   Live Preview
                                </button>
                                <button className="flex-1 px-4 py-1 text-[10px] font-bold uppercase tracking-widest transition-all rounded-md text-muted-foreground hover:text-white">
                                   Tests (0/4)
                                </button>
                            </div>
                            <div className="flex-1 p-4 flex flex-col gap-4">
                               <div className="flex-1 rounded-2xl overflow-hidden border border-white/5 bg-white shadow-2xl relative group">
                                  <SandpackPreview className="h-full w-full" showRefreshButton={false} showOpenInCodeSandbox={false} />
                                  <div className="absolute inset-0 bg-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                               </div>
                               
                               {/* Mock Test Output */}
                               <div className="h-[30%] glass-card p-4 font-mono text-[10px] space-y-2 overflow-auto bg-[#0A0A0B]">
                                   <div className="flex items-center gap-2 text-emerald-400">
                                      <LucideCheckCircle2 className="w-3 h-3" />
                                      <span>PASS: Component renders without crashing</span>
                                   </div>
                                   <div className="flex items-center gap-2 text-rose-400">
                                      <div className="w-3 h-3 rounded-full border border-rose-500/50 flex items-center justify-center text-[8px] font-bold">X</div>
                                      <span>FAIL: Correct count should be displayed... expected 1, got 0</span>
                                   </div>
                                   <div className="flex items-center gap-2 text-white/20">
                                      <LucideRotateCw className="w-3 h-3" />
                                      <span>PENDING: Button click updates state...</span>
                                   </div>
                               </div>
                            </div>
                         </div>
                      </div>
                 </SandpackLayout>
             </SandpackProvider>
        </div>
      </main>
    </div>
  )
}
