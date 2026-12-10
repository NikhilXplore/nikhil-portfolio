import React from "react";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight, GitPullRequest, GitCommit, GitFork } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { profile } from "@/data/profile";

export default function GitHubSection() {
  // Generate a matrix representing 52 weeks x 7 days for the visual contribution grid placeholder
  // Using pseudo-realistic distribution without fabricating numbers
  const weeks = 40;
  const days = 7;

  // Pattern values: 0 = empty, 1 = low, 2 = medium, 3 = high
  const getCellIntensity = (weekIdx: number, dayIdx: number) => {
    const val = (weekIdx * 3 + dayIdx * 7 + (weekIdx % 5) * 2) % 11;
    if (val > 8) return "bg-[#4ade80]";
    if (val > 5) return "bg-[#22c55e]/70";
    if (val > 2) return "bg-[#166534]/50";
    return "bg-zinc-800/60";
  };

  return (
    <section id="github" className="py-16 sm:py-20 border-t border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          title="Open Source & GitHub"
          subtitle="repositories, code experiments & activity"
        />

        <div className="border border-zinc-800 bg-[#0d0e13] rounded-lg p-6 sm:p-7 space-y-6">
          {/* Top user bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800/80">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-700/80 text-[#4ade80]">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-base font-bold text-zinc-100 flex items-center gap-2">
                  <span>NikhilXplore</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 font-normal">
                    github.com/NikhilXplore
                  </span>
                </div>
                <div className="text-xs text-zinc-400 font-mono mt-0.5">
                  Building systems, simulators, and tooling
                </div>
              </div>
            </div>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded bg-zinc-900 border border-zinc-700 text-zinc-200 hover:text-white hover:border-[#4ade80] hover:bg-zinc-800 transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
            >
              <span>View GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Contribution Grid Container */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="text-[#22d3ee]">GitHub Activity</span>
              <span className="text-zinc-500 text-[11px]">
                [Stylized Contribution Matrix — API sync ready]
              </span>
            </div>

            {/* Scrollable Grid */}
            <div className="overflow-x-auto pb-2 scrollbar-thin">
              <div className="inline-flex gap-1 min-w-[640px]">
                {Array.from({ length: weeks }).map((_, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {Array.from({ length: days }).map((_, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-2.5 h-2.5 rounded-xs transition-colors hover:scale-125 ${getCellIntensity(
                          wIdx,
                          dIdx
                        )}`}
                        title={`Activity cell ${wIdx + 1}, day ${dIdx + 1}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-2 border-t border-zinc-900">
              <span>Monospace Git Ledger</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded-xs bg-zinc-800/60 inline-block" />
                <span className="w-2.5 h-2.5 rounded-xs bg-[#166534]/50 inline-block" />
                <span className="w-2.5 h-2.5 rounded-xs bg-[#22c55e]/70 inline-block" />
                <span className="w-2.5 h-2.5 rounded-xs bg-[#4ade80] inline-block" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
