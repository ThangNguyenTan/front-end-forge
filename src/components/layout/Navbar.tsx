"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideLayoutDashboard, LucideBookOpen, LucideCode2, LucideSparkles, LucideMenu, LucideX } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LucideLayoutDashboard },
  { label: "Theory", href: "/theory", icon: LucideBookOpen },
  { label: "Coding", href: "/challenges", icon: LucideCode2 },
  { label: "Simulator", href: "/simulator", icon: LucideSparkles },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="glass-header h-16 flex items-center px-6 lg:px-12 backdrop-blur-md justify-between border-b border-white/10 sticky top-0 z-[100]">
      <Link href="/" className="flex items-center gap-2 group relative z-[101]">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all">
          <LucideCode2 className="w-6 h-6 text-white" />
        </div>
        <span className="font-bold text-xl premium-gradient-text tracking-tight">FrontendForge</span>
      </Link>

      <nav className="hidden md:flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2",
              pathname === item.href 
                ? "bg-white/10 text-white" 
                : "text-muted-foreground hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4 relative z-[101]">
        <button className="premium-button text-[10px] h-9 px-5 hidden sm:flex items-center font-bold uppercase tracking-widest leading-none">
          Get Started
        </button>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-muted-foreground hover:text-white transition-colors p-2">
          {isOpen ? <LucideX className="w-6 h-6" /> : <LucideMenu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
           <>
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="fixed inset-0 bg-black/60 backdrop-blur-xl z-[98] md:hidden"
               onClick={() => setIsOpen(false)}
            />
            <motion.div
               initial={{ opacity: 0, y: -20, scale: 0.95 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, y: -20, scale: 0.95 }}
               className="absolute top-full left-0 right-0 bg-[#0A0A0B]/90 border-b border-white/5 p-6 z-[99] md:hidden space-y-2 shadow-2xl"
            >
               {NAV_ITEMS.map((item, i) => (
                 <motion.div
                   key={item.href}
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.05 }}
                 >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all",
                        pathname === item.href 
                          ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/20" 
                          : "text-muted-foreground hover:text-white hover:bg-white/5"
                      )}
                    >
                       <div className={cn("p-2 rounded-lg", pathname === item.href ? "bg-indigo-500 text-white" : "bg-white/5 text-muted-foreground")}>
                          <item.icon className="w-5 h-5" />
                       </div>
                       {item.label}
                    </Link>
                 </motion.div>
               ))}
               <div className="pt-4 border-t border-white/5">
                  <button className="premium-button w-full h-14 font-black uppercase tracking-widest text-xs">
                     Get Pro Access
                  </button>
               </div>
            </motion.div>
           </>
        )}
      </AnimatePresence>
    </header>
  );
}
