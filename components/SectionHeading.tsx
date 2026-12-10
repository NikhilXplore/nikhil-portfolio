import React from "react";

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export default function SectionHeading({
  number,
  title,
  subtitle,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm sm:text-base font-semibold text-[#4ade80] tracking-wider">
          {number}
        </span>
        <span className="font-mono text-xs text-zinc-600">/</span>
        <h2
          id={id}
          className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans"
        >
          {title}
        </h2>
        <div className="h-px bg-zinc-800/80 flex-1 ml-2 max-w-xs hidden sm:block" />
      </div>
      {subtitle && (
        <p className="mt-2 text-sm text-zinc-400 font-mono pl-0 sm:pl-10">
          {`// ${subtitle}`}
        </p>
      )}
    </div>
  );
}
