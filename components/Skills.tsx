import React from "react";
import SectionHeading from "./SectionHeading";
import SkillGrid from "./SkillGrid";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          title="Technical Skills"
          subtitle="languages, tooling & foundational stack"
        />

        <SkillGrid categories={skillCategories} />
      </div>
    </section>
  );
}
