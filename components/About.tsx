import React from "react";
import SectionHeading from "./SectionHeading";
import { GraduationCap, Code2, FolderGit2, Cpu, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

export default function About() {
  const stats = [
    {
      value: profile.graduation,
      label: "Expected Graduation",
      detail: "B.Tech in CSE",
      icon: GraduationCap,
    },
    {
      value: "4",
      label: "Featured Projects",
      detail: "Physics, Tools & DB",
      icon: FolderGit2,
    },
    {
      value: "C++",
      label: "Core Language",
      detail: "Systems & Algorithms",
      icon: Code2,
    },
    {
      value: profile.university,
      label: "Computer Science",
      detail: "Engineering Student",
      icon: Cpu,
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 border-t border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="01"
          title="About Me"
          subtitle="background, education & philosophy"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Bio & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border border-zinc-800 bg-[#0d0e13] rounded-lg p-6 sm:p-7 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4ade80]/5 rounded-bl-full pointer-events-none" />
              
              <div className="flex items-center gap-2 font-mono text-xs text-[#4ade80] mb-4">
                <span>$</span>
                <span>cat bio.md</span>
              </div>

              <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I&apos;m a Computer Science &amp; Engineering student at{" "}
                  <span className="text-zinc-100 font-semibold">NIT Patna</span>,
                  interested in understanding systems by building them.
                </p>
                <p>
                  My projects range from C++ physics simulations and Java/MySQL
                  applications to VS Code extensions, computer vision experiments,
                  and web development.
                </p>
                <p>
                  I enjoy working close to the fundamentals — understanding the
                  algorithms, data structures, APIs, rendering pipelines, and
                  systems underneath the abstractions.
                </p>
              </div>

              {/* Personal Touch */}
              <div className="mt-8 pt-6 border-t border-zinc-800/80">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#22d3ee]" />
                  <span className="text-zinc-300 font-semibold">Outside the code</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-normal">
                  {profile.personalTouch}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Education & Meaningful Informational Stats */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Card */}
            <div className="border border-zinc-800 bg-[#0d0e13] rounded-lg p-6 relative">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80 mb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#22d3ee]">
                  <GraduationCap className="w-4 h-4" />
                  <span>EDUCATION</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                  Accredited
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-zinc-100 font-sans">
                  {profile.university}
                </h3>
                <p className="text-sm text-zinc-300 font-mono">
                  {profile.degree}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>Graduation Target:</span>
                  <span className="text-[#4ade80] font-semibold">{profile.graduation}</span>
                </div>
              </div>
            </div>

            {/* Informational Facts Grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat) => {
                const IconComponent = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="border border-zinc-800/90 bg-[#0d0e13] p-4 rounded-lg flex flex-col justify-between hover:border-zinc-700 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-zinc-500">
                        {"// info"}
                      </span>
                      <IconComponent className="w-3.5 h-3.5 text-zinc-500" />
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold font-mono text-zinc-100">
                        {stat.value}
                      </div>
                      <div className="text-xs font-medium text-zinc-300 mt-1">
                        {stat.label}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 mt-0.5">
                        {stat.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
