"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, FileText, ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { profile } from "@/data/profile";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string }[];
}

export default function MobileMenu({
  isOpen,
  onClose,
  navLinks,
}: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      // Focus the close button when opened
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-50 flex flex-col bg-[#09090c]/95 backdrop-blur-md md:hidden"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
        <span className="font-mono text-sm text-[#4ade80]">&lt;nikhil /&gt;</span>
        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close navigation menu"
          className="p-2 -mr-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 rounded-md transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav Links */}
      <div className="flex-1 flex flex-col justify-between px-6 py-8 overflow-y-auto">
        <nav className="flex flex-col space-y-3 font-mono">
          <span className="text-xs uppercase tracking-wider text-zinc-500 mb-2">
            {"// Navigation"}
          </span>
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              className="flex items-center justify-between py-3 text-lg text-zinc-300 hover:text-[#4ade80] border-b border-zinc-900 transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80] rounded"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs text-zinc-600">0{idx + 1}.</span>
                <span>{link.name}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-600" />
            </Link>
          ))}

          <div className="pt-4">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 font-mono text-sm text-[#4ade80] border border-[#4ade80]/40 rounded bg-[#4ade80]/5 hover:bg-[#4ade80]/15 transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </nav>

        {/* Footer social links */}
        <div className="pt-6 border-t border-zinc-800/80">
          <p className="text-xs font-mono text-zinc-500 mb-3">{"// Connect"}</p>
          <div className="flex gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send Email"
              className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
