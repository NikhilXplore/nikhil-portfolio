"use client";

import React, { useState } from "react";
import { Send, Terminal, AlertCircle, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/profile";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedStatus, setSubmittedStatus] = useState<"idle" | "triggered">("idle");

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!name.trim()) {
      errs.name = "Name is required.";
    }
    if (!email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!message.trim()) {
      errs.message = "Message is required.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Direct client-side mailto handler fallback (Backend API hook ready for Formspree/Resend/custom API)
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `From: ${name} (${email})\n\nMessage:\n${message}\n\n[Dispatched via developer portfolio contact interface]`
    );

    const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;

    setSubmittedStatus("triggered");
  };

  return (
    <div className="border border-zinc-800 bg-[#0d0e13] rounded-lg p-6 sm:p-7 relative font-sans">
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80 mb-5 font-mono text-xs">
        <div className="flex items-center gap-2 text-zinc-300">
          <Terminal className="w-3.5 h-3.5 text-[#4ade80]" />
          <span>contact_form.sh</span>
        </div>
        <span className="text-zinc-500 text-[11px]">{"// client-side mailto dispatcher"}</span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Name input */}
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-mono font-medium text-zinc-300 mb-1"
          >
            Name <span className="text-[#4ade80]">*</span>
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Ada Lovelace"
            className={`w-full px-3.5 py-2.5 rounded bg-zinc-900/80 border text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-colors ${
              errors.name
                ? "border-red-500/80 focus:border-red-400"
                : "border-zinc-800 focus:border-[#4ade80]"
            }`}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-400 flex items-center gap-1 font-mono">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Email input */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-mono font-medium text-zinc-300 mb-1"
          >
            Email <span className="text-[#4ade80]">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="ada@example.com"
            className={`w-full px-3.5 py-2.5 rounded bg-zinc-900/80 border text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-colors ${
              errors.email
                ? "border-red-500/80 focus:border-red-400"
                : "border-zinc-800 focus:border-[#4ade80]"
            }`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-400 flex items-center gap-1 font-mono">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Message input */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs font-mono font-medium text-zinc-300 mb-1"
          >
            Message <span className="text-[#4ade80]">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            placeholder="Details on an opportunity, engineering project, or collaboration..."
            className={`w-full px-3.5 py-2.5 rounded bg-zinc-900/80 border text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-colors resize-y ${
              errors.message
                ? "border-red-500/80 focus:border-red-400"
                : "border-zinc-800 focus:border-[#4ade80]"
            }`}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-xs text-red-400 flex items-center gap-1 font-mono">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {/* Status notification */}
        {submittedStatus === "triggered" && (
          <div className="p-3 rounded bg-zinc-900 border border-[#4ade80]/40 font-mono text-xs text-zinc-300 space-y-1">
            <div className="flex items-center gap-1.5 text-[#4ade80] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Dispatched to default email client</span>
            </div>
            <p className="text-zinc-400 text-[11px]">
              Note: This interface uses client-side mailto forwarding. You can also directly reach out at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-[#22d3ee] underline"
              >
                {profile.email}
              </a>
              . (Backend submission endpoint configured for future API hook).
            </p>
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded text-xs sm:text-sm font-mono font-semibold bg-[#4ade80] text-black hover:bg-[#3ec470] transition-colors focus-visible:ring-2 focus-visible:ring-[#4ade80]"
        >
          <Send className="w-4 h-4" />
          <span>Send Message via Mail Client</span>
        </button>
      </form>
    </div>
  );
}
