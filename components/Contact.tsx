import React from "react";
import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";
import { Mail, ArrowUpRight, MessageSquareCode } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";

export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="06"
          title="Let's Build Something"
          subtitle="opportunities, technical collaborations & inquiries"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Headline, Prompt & Prominent Email */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-bold font-sans text-zinc-100 tracking-tight leading-snug">
                Have an interesting problem?
                <span className="block text-[#4ade80]">Let&apos;s talk.</span>
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans">
                I&apos;m interested in software engineering opportunities,
                interesting technical projects, collaborations, and opportunities
                to build useful things.
              </p>
            </div>

            {/* Prominent Email Box */}
            <div className="border border-zinc-800 bg-[#0d0e13] rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <Mail className="w-3.5 h-3.5 text-[#22d3ee]" />
                <span>DIRECT_INBOX</span>
              </div>
              <div className="font-mono text-sm sm:text-base font-bold text-zinc-100 select-all break-all">
                {profile.email}
              </div>
              <div>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded bg-[#4ade80] text-black font-semibold hover:bg-[#3ec470] transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Me</span>
                </a>
              </div>
            </div>

            {/* Direct Social Grid */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                {"// Direct Profiles"}
              </span>
              <div className="flex flex-col gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-colors text-xs font-mono"
                >
                  <div className="flex items-center gap-2">
                    <GithubIcon className="w-4 h-4 text-[#4ade80]" />
                    <span>github.com/NikhilXplore</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-colors text-xs font-mono"
                >
                  <div className="flex items-center gap-2">
                    <LinkedinIcon className="w-4 h-4 text-[#22d3ee]" />
                    <span>linkedin.com/in/nikhil-kumar</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
