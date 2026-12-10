import React from "react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  const physicsSim = projects.find((p) => p.slug === "physics-simulator");
  const otherProjects = projects.filter((p) => p.slug !== "physics-simulator");

  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          title="Selected Projects"
          subtitle="systems, developer tools, algorithms & web implementations"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Large Card: Physics Simulator */}
          {physicsSim && <ProjectCard project={physicsSim} isLarge={true} />}

          {/* Remaining Projects */}
          {otherProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} isLarge={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
