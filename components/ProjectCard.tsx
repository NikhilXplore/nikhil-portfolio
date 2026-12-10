import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Calendar, BookOpen } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import ProjectMockup from "./ProjectMockup";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  isLarge?: boolean;
}

export default function ProjectCard({ project, isLarge = false }: ProjectCardProps) {
  const isPhysics = project.slug === "physics-simulator";

  return (
    <div
      className={`group relative rounded-lg border border-zinc-800 bg-[#0d0e13] hover:border-zinc-700/80 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50 ${
        isLarge ? "col-span-1 lg:col-span-2 border-zinc-700/60" : ""
      }`}
    >
      <div>
        {/* Project Header / Filename Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#12131b] border-b border-zinc-800/90 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="text-zinc-600">{"//"}</span>
            <span className="text-zinc-300 font-medium">{project.slug}.ts</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-[11px]">
            <Calendar className="w-3 h-3" />
            <span>{project.date}</span>
          </div>
        </div>

        {/* Technical Mockup Preview */}
        <div className="p-4 sm:p-5">
          <ProjectMockup slug={project.slug} />
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 group-hover:border-zinc-700 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Title & Subtitle */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-sans text-zinc-100 group-hover:text-[#4ade80] transition-colors">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-mono mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-zinc-300 leading-relaxed font-sans">
            {project.description}
          </p>

          {/* Physics Engine Special Content: Visual Formula & Scenarios */}
          {isPhysics && (
            <div className="space-y-4 pt-2">
              {/* Collision Impulse Formula Visual */}
              <div className="p-3 rounded-md bg-[#08080c] border border-zinc-800/90 font-mono text-center overflow-x-auto">
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">
                  {"// Impulse-Based Elastic Collision Law"}
                </div>
                <div className="inline-block text-xs sm:text-sm text-zinc-200 py-1 px-3">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-[#4ade80] font-bold">j =</span>
                    <div className="flex flex-col items-center">
                      <span className="border-b border-zinc-600 px-2 pb-0.5">
                        -(1 + e) · v<sub>rel</sub> · n̂
                      </span>
                      <span className="pt-0.5">
                        1/m₁ + 1/m₂
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-zinc-500 mt-2 font-sans">
                  Evaluated along the collision normal vector n̂ with coefficient of restitution e
                </div>
              </div>

              {/* Scenarios Badges */}
              {project.scenarios && (
                <div>
                  <div className="text-xs font-mono text-zinc-400 mb-2">
                    {"// Preconfigured Simulation Scenarios:"}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
                    {project.scenarios.map((scenario) => (
                      <div
                        key={scenario}
                        className="px-2.5 py-1.5 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-300 flex items-center gap-1.5 hover:border-zinc-700 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
                        <span>{scenario}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Technical Highlights List */}
          {project.technicalHighlights && (
            <div className="pt-2">
              <span className="text-xs font-mono text-zinc-400 block mb-2">
                {"// Technical Highlights:"}
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-zinc-300 font-sans">
                {project.technicalHighlights.slice(0, isLarge ? 8 : 4).map((hl) => (
                  <li key={hl} className="flex items-start gap-1.5">
                    <span className="text-[#4ade80] mt-0.5">▪</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 py-4 sm:px-6 bg-[#0c0d12] border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-4">
          <a
            href={project.github}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-200 transition-colors"
            title={project.github === "#" ? "Repository link pending (GITHUB_URL_HERE)" : "View on GitHub"}
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={project.demo}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-200 transition-colors"
            title={project.demo === "#" ? "Live demo link pending (LIVE_DEMO_URL_HERE)" : "View Live Demo"}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Demo</span>
          </a>
        </div>

        {project.caseStudy && (
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#4ade80] hover:text-[#3ec470] group-hover:translate-x-0.5 transition-all"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
