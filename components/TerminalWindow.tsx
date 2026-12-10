import React from "react";
import { Terminal, Check } from "lucide-react";

export default function TerminalWindow() {
  return (
    <div className="w-full rounded-lg border border-zinc-800 bg-[#0d0e13] shadow-2xl overflow-hidden text-left glow-terminal transition-all hover:border-zinc-700/80">
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#14151c] border-b border-zinc-800/80">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]/90 inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]/90 inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]/90 inline-block" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
          <Terminal className="w-3 h-3 text-[#4ade80]" />
          <span>~/nikhil</span>
        </div>
        <span className="text-[10px] font-mono text-zinc-600">bash</span>
      </div>

      {/* Terminal Body */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm space-y-3.5 leading-relaxed text-zinc-300 select-text">
        {/* Command 1: whoami */}
        <div>
          <div className="text-zinc-500 flex items-center gap-2">
            <span className="text-[#4ade80] font-semibold">$</span>
            <span className="text-zinc-200">whoami</span>
          </div>
          <div className="text-zinc-400 pl-4 mt-0.5">nikhil</div>
        </div>

        {/* Command 2: cat interests.txt */}
        <div>
          <div className="text-zinc-500 flex items-center gap-2">
            <span className="text-[#4ade80] font-semibold">$</span>
            <span className="text-zinc-200">cat interests.txt</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-zinc-400 pl-4 mt-1 text-xs">
            <span className="text-zinc-300">
              <span className="text-[#22d3ee]">&gt;</span> systems
            </span>
            <span className="text-zinc-300">
              <span className="text-[#22d3ee]">&gt;</span> C++
            </span>
            <span className="text-zinc-300">
              <span className="text-[#22d3ee]">&gt;</span> computer vision
            </span>
            <span className="text-zinc-300">
              <span className="text-[#22d3ee]">&gt;</span> developer tools
            </span>
            <span className="text-zinc-300 sm:col-span-2">
              <span className="text-[#22d3ee]">&gt;</span> web development
            </span>
          </div>
        </div>

        {/* Command 3: ./build --portfolio */}
        <div>
          <div className="text-zinc-500 flex items-center gap-2">
            <span className="text-[#4ade80] font-semibold">$</span>
            <span className="text-zinc-200">./build --portfolio</span>
          </div>
          <div className="space-y-1 pl-4 mt-1.5 text-xs">
            <div className="flex items-center gap-2 text-zinc-400">
              <Check className="w-3.5 h-3.5 text-[#4ade80]" />
              <span>compiling projects...</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Check className="w-3.5 h-3.5 text-[#4ade80]" />
              <span>loading experience...</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-300">
              <Check className="w-3.5 h-3.5 text-[#4ade80]" />
              <span className="text-zinc-200">initializing portfolio...</span>
            </div>
          </div>
        </div>

        {/* Prompt line with blinking cursor */}
        <div className="flex items-center gap-2 pt-1 text-zinc-500">
          <span className="text-[#4ade80] font-semibold">$</span>
          <span className="inline-block w-2 h-4 bg-[#4ade80] animate-cursor-blink" />
        </div>
      </div>
    </div>
  );
}
