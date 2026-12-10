"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import TerminalWindow from "./TerminalWindow";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";

const ROLES = [
  "C++ Developer",
  "Python Developer",
  "Software Engineer",
  "Problem Solver",
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if user prefers reduced motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleMotionChange);
    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  // Typing animation effect (disabled when prefers-reduced-motion is true)
  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(ROLES[0]);
      return;
    }

    const currentRole = ROLES[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;
    const pauseTime = 1600;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex, prefersReducedMotion]);

  return (
    <section className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Introductions and Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-[#12131a]/80 text-xs font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
              <span>Available for engineering projects &amp; collaborations</span>
            </div>

            {/* Main Greeting & Headline */}
            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm text-[#4ade80] tracking-wide">
                Hi, I&apos;m Nikhil Kumar.
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-zinc-100 font-sans leading-tight">
                Computer Science Student
                <span className="block text-zinc-400 font-normal sm:mt-1">
                  &amp; Software Developer
                </span>
              </h1>
            </div>

            {/* Subtle Role Typing Animation */}
            <div className="flex items-center gap-2 font-mono text-sm sm:text-base text-zinc-300 min-h-[28px]">
              <span className="text-[#22d3ee]">&gt;</span>
              <span className="sr-only">Specializing in: {ROLES.join(", ")}</span>
              <span aria-hidden="true" className="font-medium text-zinc-200">
                {prefersReducedMotion ? ROLES[0] : displayedText}
              </span>
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="w-2 h-4 bg-[#22d3ee] inline-block animate-cursor-blink"
                />
              )}
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl font-sans">
              I build software to understand how things work — from physics
              simulation engines and developer tools to database-backed
              applications and computer vision projects.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs sm:text-sm font-mono font-medium bg-[#4ade80] text-black hover:bg-[#3ec470] transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs sm:text-sm font-mono font-medium border border-zinc-700 bg-zinc-900/60 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
              >
                <FileText className="w-4 h-4 text-zinc-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-4 text-zinc-400 font-mono text-xs">
              <span className="text-zinc-600">{"// links:"}</span>
              {socialLinks.map((social) => {
                const isMail = social.url.startsWith("mailto:");
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    className="flex items-center gap-1.5 hover:text-[#4ade80] transition-colors p-1"
                    aria-label={social.name}
                  >
                    {social.icon === "github" && <GithubIcon className="w-4 h-4" />}
                    {social.icon === "linkedin" && <LinkedinIcon className="w-4 h-4" />}
                    {social.icon === "mail" && <Mail className="w-4 h-4" />}
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Terminal Visual */}
          <div className="lg:col-span-5 w-full">
            <TerminalWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
