import Link from 'next/link'
import { Code2, LayoutDashboard, Target, Zap } from 'lucide-react'

export function Sidebar() {
  return (
    <div className="flex h-screen w-64 flex-col border-r bg-muted/20 px-4 py-6">
      <div className="flex items-center gap-2 px-2 pb-8 text-xl font-bold">
        <Code2 className="h-6 w-6 text-primary" />
        <span>FrontendForge</span>
      </div>
      
      <nav className="flex-1 space-y-1">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted hover:text-primary transition-colors"
        >
          <Code2 className="h-4 w-4" />
          Challenges
        </Link>
        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted hover:text-primary transition-colors"
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </Link>
        <Link
          href="/simulate"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted hover:text-primary transition-colors"
        >
          <Target className="h-4 w-4" />
          Simulation Mode
        </Link>
      </nav>

      <div className="mt-auto pt-4 border-t">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary uppercase font-bold">
            U
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">User Name</span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Zap className="h-3 w-3 text-yellow-500" /> Pro Plan
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
