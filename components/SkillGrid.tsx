import React from "react";
import {
  Code,
  Terminal,
  Database,
  Globe,
  Eye,
  GitBranch,
  Laptop,
  Cpu,
  Layers,
  LineChart,
  Grid,
  FileCode2,
  Box,
  Server,
  Binary,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { SkillCategory } from "@/data/skills";

interface SkillGridProps {
  categories: SkillCategory[];
}

function getSkillIcon(name: string): React.ComponentType<{ className?: string }> {
  const normalized = name.toLowerCase();
  if (normalized.includes("c++")) return Code;
  if (normalized.includes("python")) return Binary;
  if (normalized.includes("java") && !normalized.includes("script")) return Cpu;
  if (normalized.includes("javascript")) return FileCode2;
  if (normalized.includes("sql") || normalized.includes("mysql")) return Database;
  if (normalized.includes("html") || normalized.includes("css")) return Globe;
  if (normalized.includes("git") && !normalized.includes("hub")) return GitBranch;
  if (normalized.includes("github")) return GithubIcon;
  if (normalized.includes("linux")) return Terminal;
  if (normalized.includes("wsl")) return Laptop;
  if (normalized.includes("vs code")) return Box;
  if (normalized.includes("opencv")) return Eye;
  if (normalized.includes("numpy")) return Grid;
  if (normalized.includes("matplotlib")) return LineChart;
  return Layers;
}

export default function SkillGrid({ categories }: SkillGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((cat) => (
        <div
          key={cat.categoryKey}
          className="border border-zinc-800 bg-[#0d0e13] rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700/80 transition-all hover:shadow-lg hover:shadow-black/30"
        >
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80 mb-4">
              <span className="font-mono text-xs text-[#4ade80] font-semibold tracking-wider uppercase">
                {`// ${cat.title}`}
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                {cat.skills.length} tools
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {cat.skills.map((skill) => {
                const Icon = getSkillIcon(skill.name);
                return (
                  <div
                    key={skill.name}
                    className="group flex items-start gap-3 p-2 rounded bg-zinc-900/40 border border-zinc-800/40 hover:bg-zinc-800/40 hover:border-zinc-700/60 transition-colors"
                  >
                    <div className="p-1.5 rounded bg-zinc-800/60 text-zinc-300 group-hover:text-[#4ade80] transition-colors mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-mono text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors">
                        {skill.name}
                      </div>
                      {skill.description && (
                        <div className="text-[11px] text-zinc-400 truncate mt-0.5 font-sans">
                          {skill.description}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
