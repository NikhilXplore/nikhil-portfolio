import React from "react";
import {
  Play,
  RotateCcw,
  Sliders,
  Database,
  Terminal,
  FileCode,
  FolderTree,
  Activity,
  Layers,
  Sparkles,
} from "lucide-react";

interface ProjectMockupProps {
  slug: string;
}

export default function ProjectMockup({ slug }: ProjectMockupProps) {
  // NOTE: Replace these CSS technical preview mockups with Next.js <Image /> components
  // once real project screenshots are added to public/projects/<slug>.png

  if (slug === "physics-simulator") {
    return (
      <div className="w-full bg-[#0a0b10] border border-zinc-800 rounded-md overflow-hidden font-mono text-xs">
        {/* Mockup Header */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#12131b] border-b border-zinc-800/90 text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
            <span className="text-[11px] text-zinc-300 ml-1">PhysicsEngine2D.canvas</span>
          </div>
          <span className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
            [Illustrative Preview]
          </span>
        </div>

        {/* Simulation Canvas Area */}
        <div className="relative h-56 sm:h-64 bg-radial-gradient from-zinc-900 to-[#07080b] p-4 flex items-center justify-center overflow-hidden">
          {/* Subtle grid in canvas */}
          <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

          {/* Animated/Rendered Balls & Velocity Vectors Mockup */}
          <div className="relative w-full h-full">
            {/* Ball 1 */}
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#22d3ee] to-cyan-200 shadow-lg shadow-cyan-500/30 flex items-center justify-center text-[10px] font-bold text-black border border-cyan-300">
                m₁
              </div>
              {/* Velocity vector */}
              <div className="absolute top-1/2 left-full w-12 h-0.5 bg-cyan-400 -translate-y-1/2 origin-left rotate-12 flex items-center justify-end">
                <span className="w-1.5 h-1.5 border-t border-r border-cyan-400 transform rotate-45 -mr-1" />
              </div>
            </div>

            {/* Ball 2 */}
            <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#4ade80] to-emerald-200 shadow-lg shadow-emerald-500/30 flex items-center justify-center text-[11px] font-bold text-black border border-emerald-300">
                m₂
              </div>
              {/* Velocity vector */}
              <div className="absolute top-1/2 right-full w-14 h-0.5 bg-emerald-400 -translate-y-1/2 origin-right -rotate-6 flex items-center justify-start">
                <span className="w-1.5 h-1.5 border-b border-l border-emerald-400 transform rotate-45 -ml-1" />
              </div>
            </div>

            {/* Ball 3 (small fast projectile) */}
            <div className="absolute bottom-1/4 right-1/4 w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200 shadow-md shadow-amber-500/20 flex items-center justify-center text-[9px] font-bold text-black">
              m₃
            </div>

            {/* Impact normal marker */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 border border-dashed border-zinc-600 px-2 py-0.5 rounded text-[9px] text-zinc-400 bg-black/60 backdrop-blur-xs">
              Collision Normal n̂
            </div>

            {/* Realtime stats overlay */}
            <div className="absolute bottom-2 left-2 bg-[#090a0f]/90 border border-zinc-800 rounded p-2 text-[10px] space-y-0.5 text-zinc-400">
              <div className="flex gap-2">
                <span className="text-zinc-500">FPS:</span>
                <span className="text-[#4ade80]">60</span>
                <span className="text-zinc-500">|</span>
                <span className="text-zinc-500">Collisions:</span>
                <span className="text-zinc-200">124</span>
              </div>
              <div>
                <span className="text-zinc-500">Kinetic Energy:</span>{" "}
                <span className="text-[#22d3ee]">182.43 J</span>
              </div>
              <div>
                <span className="text-zinc-500">Momentum:</span>{" "}
                <span className="text-zinc-300">0.003 kg·m/s</span>
              </div>
            </div>
          </div>
        </div>

        {/* Physics Controls Mockup Bar */}
        <div className="px-4 py-3 bg-[#101118] border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-zinc-400">
          <div className="flex items-center gap-4 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span>Gravity</span>
              <span className="inline-block w-16 h-1 bg-zinc-800 rounded-full relative">
                <span className="absolute top-1/2 left-3/5 -translate-y-1/2 w-2.5 h-2.5 bg-[#4ade80] rounded-full" />
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>Restitution (e)</span>
              <span className="inline-block w-16 h-1 bg-zinc-800 rounded-full relative">
                <span className="absolute top-1/2 left-4/5 -translate-y-1/2 w-2.5 h-2.5 bg-[#22d3ee] rounded-full" />
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="px-2 py-1 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 rounded text-[10px] flex items-center gap-1"
            >
              <Play className="w-2.5 h-2.5 text-[#4ade80]" />
              <span>Step</span>
            </button>
            <button
              type="button"
              className="px-2 py-1 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 rounded text-[10px] flex items-center gap-1"
            >
              <RotateCcw className="w-2.5 h-2.5 text-zinc-400" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "editor-video-player") {
    return (
      <div className="w-full bg-[#0d0e14] border border-zinc-800 rounded-md overflow-hidden font-mono text-xs">
        {/* Editor Titlebar */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#14151f] border-b border-zinc-800 text-zinc-400 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
            <span className="text-zinc-300 ml-2">editor-ascii-player — extension.js</span>
          </div>
          <span className="text-[10px] text-[#4ade80] bg-[#4ade80]/10 border border-[#4ade80]/30 px-2 py-0.5 rounded">
            ▶ PLAYING (30 FPS)
          </span>
        </div>

        {/* Editor Panels: Sidebar Explorer + Text Buffer */}
        <div className="grid grid-cols-12 min-h-[220px]">
          {/* Explorer Tree Sidebar */}
          <div className="col-span-4 bg-[#0a0a0f] border-r border-zinc-800 p-3 space-y-2 text-[10px] text-zinc-400">
            <div className="flex items-center gap-1.5 text-zinc-300 font-semibold tracking-wider text-[9px] uppercase">
              <FolderTree className="w-3 h-3 text-zinc-500" />
              <span>WORKSPACE</span>
            </div>
            <div className="space-y-1 pl-1">
              <div className="text-zinc-400 flex items-center gap-1">
                <span>📁</span> media/
              </div>
              <div className="text-[#22d3ee] pl-3 flex items-center gap-1">
                <span>🎞️</span> sample.mp4
              </div>
              <div className="text-zinc-400 flex items-center gap-1">
                <span>📁</span> src/
              </div>
              <div className="text-zinc-300 pl-3 flex items-center gap-1">
                <FileCode className="w-3 h-3 text-[#4ade80]" />
                extension.js
              </div>
              <div className="text-zinc-500 pl-3">asciiMapper.js</div>
            </div>

            <div className="pt-3 border-t border-zinc-900 text-[9px] text-zinc-500">
              <div>Encoding: UTF-8</div>
              <div>Ramp: 8-level</div>
            </div>
          </div>

          {/* ASCII Video Frame Viewport */}
          <div className="col-span-8 p-4 bg-[#08080c] flex flex-col justify-center items-center font-mono leading-none tracking-widest text-[#4ade80]/90 select-none overflow-hidden">
            <div className="text-[11px] sm:text-xs space-y-0.5 font-bold">
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;@@@@@@@@@@@@&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;@@@@@@@@@@@@@@@@@@@@&nbsp;&nbsp;&nbsp;&nbsp;</div>
              <div>&nbsp;&nbsp;@@@@@@@@@@@@@@@@@@@@@@@@&nbsp;&nbsp;</div>
              <div>&nbsp;@@@@@@&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;@@@@@@&nbsp;</div>
              <div>&nbsp;@@@@@&nbsp;&nbsp;@@@@&nbsp;&nbsp;&nbsp;&nbsp;@@@@&nbsp;&nbsp;@@@@@&nbsp;</div>
              <div>&nbsp;@@@@@&nbsp;&nbsp;@@@@&nbsp;&nbsp;&nbsp;&nbsp;@@@@&nbsp;&nbsp;@@@@@&nbsp;</div>
              <div>&nbsp;@@@@@@&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;@@@@@@&nbsp;</div>
              <div>&nbsp;&nbsp;@@@@@@@@@@@@@@@@@@@@@@@@&nbsp;&nbsp;</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;@@@@@@@@@@@@@@@@@@@@&nbsp;&nbsp;&nbsp;&nbsp;</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;@@@@@@@@@@@@&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
            </div>

            <div className="mt-3 text-[10px] text-zinc-500 font-sans tracking-normal">
              Direct buffer edit via <span className="text-zinc-300">WorkspaceEdit</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "bank-management-system") {
    return (
      <div className="w-full bg-[#0a0a0f] border border-zinc-800 rounded-md overflow-hidden font-mono text-xs">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#12131a] border-b border-zinc-800 text-zinc-400">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#4ade80]" />
            <span className="text-[11px] text-zinc-300">BankSystem.jar — MySQL Connection</span>
          </div>
          <span className="text-[10px] text-[#22d3ee] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
            JDBC: Connected
          </span>
        </div>

        {/* Content: Architecture Diagram + Console Output */}
        <div className="p-4 space-y-4">
          {/* Architecture flow visual */}
          <div className="bg-[#0f1017] p-3 rounded border border-zinc-800/80">
            <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2 font-semibold flex items-center gap-1.5">
              <Database className="w-3 h-3 text-[#22d3ee]" />
              Data Pipeline &amp; Relational Persistence
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-[10px]">
              <div className="p-2 rounded bg-zinc-900 border border-zinc-700/80 text-zinc-200 w-full sm:w-auto">
                Java App (Console)
              </div>
              <div className="text-[#4ade80] font-bold">─── JDBC ───▶</div>
              <div className="p-2 rounded bg-zinc-900 border border-cyan-800/80 text-[#22d3ee] w-full sm:w-auto">
                MySQL DB
              </div>
              <div className="text-zinc-500">─── Schema ───▶</div>
              <div className="p-2 rounded bg-zinc-900/60 border border-zinc-800 text-zinc-400 w-full sm:w-auto text-[9px]">
                Accounts &amp; Ledger
              </div>
            </div>
          </div>

          {/* Console Output Mockup */}
          <div className="bg-[#07070a] p-3 rounded border border-zinc-900 text-zinc-400 space-y-1.5 text-[11px]">
            <div className="text-zinc-500">
              [SYSTEM] Connection established to <span className="text-zinc-300">jdbc:mysql://localhost:3306/bank_db</span>
            </div>
            <div className="text-[#4ade80]">
              &gt; SELECT account_id, balance, status FROM accounts WHERE user_id = 1042;
            </div>
            <div className="text-zinc-300 pl-3">
              +------------+-----------+--------+
              <br />
              | ACC-1042-A | $4,850.00 | ACTIVE |
              <br />
              +------------+-----------+--------+
            </div>
            <div className="text-zinc-500 text-[10px]">
              ✓ Transaction committed. Updated in 1.4ms via PreparedStatement.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback / Personal Portfolio Mockup
  return (
    <div className="w-full bg-[#0a0a0f] border border-zinc-800 rounded-md overflow-hidden font-mono text-xs">
      <div className="flex items-center justify-between px-3 py-2 bg-[#12131a] border-b border-zinc-800 text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-zinc-600 inline-block" />
          <span className="text-[11px] text-zinc-300">browser — nikhilkumar.dev</span>
        </div>
        <span className="text-[10px] text-zinc-500">HTTP/2 200 OK</span>
      </div>

      <div className="p-4 space-y-3 bg-[#08080c]">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
          <span className="text-[#4ade80] font-bold text-xs">&lt;nikhil /&gt;</span>
          <div className="flex gap-2 text-[10px] text-zinc-500">
            <span>About</span>
            <span>Projects</span>
            <span>Contact</span>
          </div>
        </div>

        <div className="p-3 bg-[#0f1017] rounded border border-zinc-800/80 space-y-1">
          <div className="text-xs text-zinc-200 font-bold">Responsive Personal Portfolio</div>
          <div className="text-[10px] text-zinc-400">
            Semantic HTML, modern CSS layouts, and vanilla JavaScript client-side controls.
          </div>
        </div>
      </div>
    </div>
  );
}
