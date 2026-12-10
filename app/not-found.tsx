import Link from "next/link";
import { Terminal, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl border border-zinc-800 bg-[#0d0e12] rounded-lg shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#13141a] border-b border-zinc-800">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="font-mono text-xs text-zinc-400">~/nikhil/404.sh</span>
          <Terminal className="w-4 h-4 text-zinc-500" />
        </div>

        {/* Terminal Body */}
        <div className="p-6 font-mono text-sm space-y-4">
          <div className="text-zinc-500">
            <span className="text-[#4ade80]">$</span> locate requested_resource
          </div>
          <div className="text-red-400">
            Error: 404 Not Found. The requested path does not exist in this environment.
          </div>
          <div className="text-zinc-500">
            <span className="text-[#4ade80]">$</span> ./recover --destination home
          </div>
          <div className="text-zinc-400 text-xs">
            Redirecting suggested commands to base workspace...
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded bg-[#4ade80] text-black font-semibold hover:bg-[#3ec470] transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4ade80]"
            >
              <Home className="w-3.5 h-3.5" />
              Return to Base (/)
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded border border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Explore Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
