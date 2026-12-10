import React from "react";
import SectionHeading from "./SectionHeading";
import { experiences } from "@/data/experience";
import { Users, Calendar, Flag, Award } from "lucide-react";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          title="Experience & Leadership"
          subtitle="student organizations, events & community initiatives"
        />

        <div className="relative pl-6 sm:pl-8 border-l border-zinc-800 space-y-10 sm:space-y-12">
          {experiences.map((item, idx) => (
            <div key={item.id} className="relative group">
              {/* Timeline Node Point */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-4 h-4 rounded-full bg-[#09090c] border-2 border-zinc-700 group-hover:border-[#4ade80] transition-colors flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-[#4ade80] transition-colors" />
              </div>

              {/* Experience Card */}
              <div className="border border-zinc-800 bg-[#0d0e13] rounded-lg p-5 sm:p-6 hover:border-zinc-700/80 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-800/80 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-100 font-sans">
                      {item.role}
                    </h3>
                    <p className="text-sm font-mono text-[#4ade80] font-medium">
                      {item.organization}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded border border-zinc-800 self-start sm:self-auto">
                    <Calendar className="w-3 h-3 text-zinc-500" />
                    <span>{item.date}</span>
                  </div>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                  {item.description}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <div className="pt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800/80 text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
