"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { event } from "@/data/event";
import { ArrowUpRight } from "@/components/ui/Icons";

interface RegistrationStatusProps {
  label?: string;
  variant?: "primary" | "nav" | "text";
  className?: string;
}

export function RegistrationStatus({
  label = "Register",
  variant = "primary",
  className = "",
}: RegistrationStatusProps) {
  const [open, setOpen] = useState(false);

  // If registration is open AND the portal URL (event.form) is set, link directly to the portal
  const isDirect = event.registrationOpen && Boolean(event.form?.trim());

  if (isDirect) {
    return (
      <a
        href={event.form}
        target="_blank"
        rel="noopener noreferrer"
        className={
          variant === "primary"
            ? `inline-flex items-center justify-between gap-4 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wide py-3.5 px-5 hover:brightness-105 transition-[filter,transform] hover:-translate-y-0.5 active:translate-y-0 ${className}`
            : variant === "nav"
            ? `inline-flex items-center justify-between gap-3 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider py-2.5 px-4 hover:brightness-105 transition-[filter] ${className}`
            : `font-mono text-[11px] font-bold uppercase tracking-wider text-lime underline underline-offset-4 hover:text-paper transition-colors ${className}`
        }
      >
        <span>{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
      </a>
    );
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        {variant === "primary" ? (
          <button
            type="button"
            className={`inline-flex items-center justify-between gap-4 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wide py-3.5 px-5 hover:brightness-105 transition-[filter,transform] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-3 focus-visible:outline-coral focus-visible:outline-offset-4 cursor-pointer ${className}`}
          >
            <span>{label}</span>
            <span
              className="inline-flex items-center justify-center w-7 h-7 border border-current rounded-full transition-transform hover:translate-x-0.5 hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
            </span>
          </button>
        ) : variant === "nav" ? (
          <button
            type="button"
            className={`inline-flex items-center justify-between gap-2.5 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider py-2.5 px-4 hover:brightness-105 transition-[filter] focus-visible:outline focus-visible:outline-3 focus-visible:outline-coral cursor-pointer ${className}`}
          >
            <span>{label}</span>
            <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
          </button>
        ) : (
          <button
            type="button"
            className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-lime underline underline-offset-4 hover:text-paper transition-colors cursor-pointer ${className}`}
          >
            <span>{label}</span>
            <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
          </button>
        )}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-md animate-fade-in" />
        <Dialog.Content
          className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-32px)] max-w-[470px] bg-surface text-paper border border-line-strong p-7 md:p-9 shadow-[0_25px_120px_rgba(0,0,0,0.35)] focus:outline-none"
          aria-describedby="status-dialog-description"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full overflow-hidden bg-white ring-1 ring-line-strong shrink-0">
                <Image
                  src="/scetathon_logo.jpeg"
                  alt=""
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-mono text-[11px] font-bold text-lime uppercase tracking-wider">
                SCETATHON 2.0 / STATUS
              </span>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                className="w-9 h-9 flex items-center justify-center text-paper/70 hover:text-paper font-mono text-xl transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral"
                aria-label="Close dialog"
              >
                ×
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Title className="font-display text-[32px] md:text-[44px] leading-[0.95] tracking-tight uppercase text-paper mb-4">
            REGISTRATION<br />1 DEC – 26 DEC.
          </Dialog.Title>

          <div id="status-dialog-description" className="space-y-3 text-sm md:text-base text-muted leading-relaxed">
            <p>
              Registration is open on Unstop from <strong className="text-paper">1 December 2026</strong> to <strong className="text-paper">26 December 2026</strong>. Form a team of <strong className="text-paper">3–5 members</strong> (all engineering disciplines and MCA; cross-college, branch, and specialization teams are welcome). Registration is free; a fee of <strong className="text-paper">₹750 per team</strong> is payable by finalist teams after Round 2.
            </p>
            <div className="p-3.5 bg-ink/60 border border-line space-y-1.5 text-xs">
              <div className="font-mono text-lime font-bold uppercase tracking-wider">
                Round 1 · Idea Video Submission:
              </div>
              <p className="text-paper/90">
                Prepare your idea using the official template, record a video of up to 5 minutes, upload it to YouTube/Google Drive (Unlisted / Anyone with the link) on Slide 8, delete the “Important Instructions” slide, save as PDF, and <strong className="text-lime">upload only the PDF on the portal by 11:59 PM on 1 January 2027</strong>.
              </p>
            </div>
            <p className="text-xs text-paper/80">
              <strong className="text-lime font-mono uppercase text-[11px] block mb-0.5">Round 2 &amp; Grand Finale:</strong>
              Round 2 presentations take place on <strong className="text-paper">16 January 2027</strong> online / at SCET (8 min present + 7 min Q&amp;A); final selected teams will be announced on <strong className="text-paper">18 January 2027</strong>. Report by <strong className="text-paper">10:00 AM on 29 January 2027</strong> at SCET.
            </p>
            <p className="text-[11px] text-muted/75">
              {event.form?.trim()
                ? "The official registration portal is live."
                : "The registration portal link will be activated here shortly."}
            </p>
          </div>

          <div className="mt-7 pt-4 border-t border-line flex flex-col gap-3">
            <Dialog.Close asChild>
              <button
                type="button"
                className="w-full bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider py-3.5 px-5 flex items-center justify-between hover:brightness-105 transition-[filter] cursor-pointer focus-visible:outline focus-visible:outline-3 focus-visible:outline-coral"
              >
                <span>GOT IT</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default RegistrationStatus;
