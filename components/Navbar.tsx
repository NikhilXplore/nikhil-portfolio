"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, FileText, Terminal } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { profile } from "@/data/profile";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Skills", href: "/#skills" },
    { name: "Projects", href: "/#projects" },
    { name: "Experience", href: "/#experience" },
    { name: "GitHub", href: "/#github" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#09090c]/85 backdrop-blur-md border-b border-zinc-800/80 shadow-lg shadow-black/20 py-3"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group text-zinc-100 font-mono text-base font-semibold tracking-tight hover:text-[#4ade80] transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80] rounded px-1"
          >
            <Terminal className="w-4 h-4 text-[#4ade80] group-hover:rotate-12 transition-transform duration-200" />
            <span>&lt;nikhil /&gt;</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 font-mono text-xs">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
              >
                {link.name}
              </Link>
            ))}

            <div className="pl-3">
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#4ade80] border border-[#4ade80]/40 rounded hover:bg-[#4ade80]/10 hover:border-[#4ade80] transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume
              </a>
            </div>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(true)}
              type="button"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 rounded-md transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}
