import React from "react";
import Link from "next/link";
import { Terminal, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#07080a] py-12 text-zinc-400 font-mono text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-zinc-900">
          {/* Logo & Identity */}
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-zinc-100 font-bold text-sm hover:text-[#4ade80] transition-colors"
            >
              <Terminal className="w-4 h-4 text-[#4ade80]" />
              <span>&lt;nikhil /&gt;</span>
            </Link>
            <div className="font-sans text-sm text-zinc-300 font-medium">
              {profile.name}
            </div>
            <div className="text-zinc-500 font-sans text-xs">
              {profile.title} • {profile.university}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-5">
            {socialLinks.map((social) => {
              const isMail = social.url.startsWith("mailto:");
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  className="flex items-center gap-1.5 text-zinc-400 hover:text-[#4ade80] transition-colors"
                >
                  {social.icon === "github" && <GithubIcon className="w-3.5 h-3.5" />}
                  {social.icon === "linkedin" && <LinkedinIcon className="w-3.5 h-3.5" />}
                  {social.icon === "mail" && <Mail className="w-3.5 h-3.5" />}
                  <span>{social.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-zinc-500 text-[11px]">
          <div>&copy; 2026 {profile.name}. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
            <span>Built with Next.js, TypeScript &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
