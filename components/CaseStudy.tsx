import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Calendar, Layers, Terminal, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import ProjectMockup from "./ProjectMockup";
import { Project } from "@/data/projects";

interface CaseStudyProps {
  project: Project;
}

export default function CaseStudy({ project }: CaseStudyProps) {
  const { caseStudyData } = project;

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-[#4ade80] transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80] rounded px-1 py-0.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← Back to Projects</span>
          </Link>
        </div>

        {/* Project Hero Header */}
        <div className="space-y-4 pb-8 border-b border-zinc-800">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
            <span className="text-[#4ade80]">{`// case_study_${project.slug}.md`}</span>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-zinc-500" />
              <span>{project.date}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-100 font-sans tracking-tight">
            {project.title}
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 font-sans leading-relaxed">
            {project.subtitle}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-700/80 text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="pt-4 flex flex-wrap gap-3 font-mono text-xs">
            <a
              href={project.github}
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-zinc-900 border border-zinc-700 text-zinc-200 hover:text-white hover:border-[#4ade80] transition-colors"
              title={project.github === "#" ? "Configurable link (GITHUB_URL_HERE)" : "View Repository"}
            >
              <GithubIcon className="w-4 h-4" />
              <span>Source Repository</span>
            </a>
            <a
              href={project.demo}
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#4ade80] text-black font-semibold hover:bg-[#3ec470] transition-colors"
              title={project.demo === "#" ? "Configurable link (LIVE_DEMO_URL_HERE)" : "View Live Demo"}
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demonstration</span>
            </a>
          </div>
        </div>

        {/* Technical Mockup Preview */}
        <div className="py-8">
          <div className="text-xs font-mono text-zinc-500 mb-2">
            {"// Technical Preview Mockup"}
          </div>
          <ProjectMockup slug={project.slug} />
        </div>

        {/* Case Study Content Sections */}
        {caseStudyData && (
          <div className="space-y-12 sm:space-y-16 pt-4 text-zinc-300 font-sans">
            {/* 1. Problem */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2 font-mono">
                <span className="text-[#4ade80]">01.</span>
                <span>Problem &amp; Motivation</span>
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
                {caseStudyData.problem}
              </p>
            </section>

            {/* 2. Technical Challenge */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2 font-mono">
                <span className="text-[#22d3ee]">02.</span>
                <span>Technical Challenge</span>
              </h2>
              <div className="p-4 sm:p-5 rounded-lg bg-red-950/10 border border-red-900/30 text-zinc-300 text-sm sm:text-base leading-relaxed">
                {caseStudyData.technicalChallenge}
              </div>
            </section>

            {/* 3. Approach */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2 font-mono">
                <span className="text-[#4ade80]">03.</span>
                <span>Engineering Approach</span>
              </h2>
              <p className="text-base leading-relaxed text-zinc-300">
                {caseStudyData.approach}
              </p>
            </section>

            {/* 4. Architecture Diagram */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2 font-mono">
                <span className="text-[#22d3ee]">04.</span>
                <span>Architecture</span>
              </h2>
              <p className="text-sm text-zinc-400">
                {caseStudyData.architectureDescription}
              </p>

              <div className="p-4 sm:p-5 rounded-lg bg-[#0d0e13] border border-zinc-800 font-mono text-xs sm:text-sm text-zinc-200 leading-relaxed overflow-x-auto">
                <pre className="text-[#4ade80]">
                  {caseStudyData.architectureDiagram.join("\n")}
                </pre>
              </div>
            </section>

            {/* 5. Technical Deep Dive (Pipeline Flow) */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2 font-mono">
                <span className="text-[#4ade80]">05.</span>
                <span>{caseStudyData.deepDiveTitle}</span>
              </h2>

              <div className="relative pl-6 sm:pl-8 border-l border-zinc-800 space-y-6">
                {caseStudyData.deepDivePipeline.map((step, idx) => (
                  <div key={step.step} className="relative group">
                    {/* Step marker */}
                    <div className="absolute -left-[31px] sm:-left-[39px] top-0.5 w-4 h-4 rounded-full bg-[#09090c] border border-zinc-600 group-hover:border-[#4ade80] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 group-hover:bg-[#4ade80]" />
                    </div>

                    <div className="bg-[#0f1016] border border-zinc-800/80 rounded-md p-4 space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#22d3ee] font-semibold">
                        <span>Phase {idx + 1}:</span>
                        <span>{step.step}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 font-sans">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Tradeoffs */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2 font-mono">
                <span className="text-[#22d3ee]">06.</span>
                <span>Design Decisions &amp; Tradeoffs</span>
              </h2>

              <div className="grid grid-cols-1 gap-4">
                {caseStudyData.tradeoffs.map((item, idx) => (
                  <div
                    key={idx}
                    className="border border-zinc-800 bg-[#0d0e13] rounded-lg p-5 space-y-3 font-mono text-xs sm:text-sm"
                  >
                    <div className="text-zinc-100 font-bold font-sans">
                      <span className="text-[#4ade80] font-mono mr-2">Decision:</span>
                      {item.decision}
                    </div>
                    <div className="text-zinc-400">
                      <span className="text-zinc-500 mr-2">Why:</span>
                      <span className="text-zinc-300 font-sans">{item.why}</span>
                    </div>
                    <div className="text-zinc-400">
                      <span className="text-amber-400 mr-2">Tradeoff:</span>
                      <span className="text-zinc-300 font-sans">{item.tradeoff}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Results */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2 font-mono">
                <span className="text-[#4ade80]">07.</span>
                <span>Results &amp; Verification</span>
              </h2>
              <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800 space-y-2">
                <p className="text-xs font-mono text-zinc-400">
                  {"// Empirical measurements & benchmarks:"}
                </p>
                {caseStudyData.results.length > 0 ? (
                  <ul className="space-y-1 text-xs font-mono text-zinc-300">
                    {caseStudyData.results.map((res, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-zinc-600">❯</span>
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs font-mono text-zinc-500 italic">
                    [Metrics will be populated upon benchmark suite completion]
                  </p>
                )}
              </div>
            </section>

            {/* 8. Lessons Learned */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2 font-mono">
                <span className="text-[#22d3ee]">08.</span>
                <span>Lessons Learned</span>
              </h2>
              <ul className="space-y-2 text-sm text-zinc-300">
                {caseStudyData.lessonsLearned.map((lesson, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4ade80] mt-0.5 shrink-0" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {/* Case Study Bottom Navigation */}
        <div className="mt-16 pt-8 border-t border-zinc-800 flex items-center justify-between font-mono text-xs">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-[#4ade80] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Projects</span>
          </Link>
          <a
            href={project.github}
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <span>GitHub Repository</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
