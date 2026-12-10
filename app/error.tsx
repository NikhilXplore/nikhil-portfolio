"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to console for diagnostic purposes
    console.error("Runtime application error:", error);
  }, [error]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl border border-red-900/50 bg-[#0d0e12] rounded-lg shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#171214] border-b border-red-950">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/50 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/50 inline-block" />
          </div>
          <span className="font-mono text-xs text-red-400">~/nikhil/panic_handler.log</span>
          <AlertTriangle className="w-4 h-4 text-red-400" />
        </div>

        {/* Terminal Body */}
        <div className="p-6 font-mono text-sm space-y-4">
          <div className="text-zinc-500">
            <span className="text-red-400">SIGSEGV / EXCEPTION</span>: An unexpected runtime error occurred.
          </div>
          <div className="p-3 bg-red-950/20 border border-red-900/30 rounded text-red-300 text-xs break-all">
            {error.message || "Unknown error encountered during render phase."}
          </div>
          <div className="text-zinc-400 text-xs">
            Diagnostics logged. You can trigger a rebuild/retry of the active component tree.
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              onClick={() => reset()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry Execution
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded border border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
