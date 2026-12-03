"use client";

import React, { useState } from "react";
import { event } from "@/data/event";
import { ArrowUpRight } from "@/components/ui/Icons";

interface FaqEntry {
  q: string;
  a: string;
  action?: {
    label: string;
    href: string;
    download: string;
  };
}

const faqData: FaqEntry[] = [
  {
    q: "When is SCETATHON 2.0?",
    a: "SCETATHON 2.0, our 24-hour hackathon, will be held on 29–30 January 2027 at SCET, Surat. Selected teams must report by 10:00 AM on 29 January with their team ID card and laptop.",
  },
  {
    q: "How many people can be on a team?",
    a: "Teams must have 3 to 5 members. Teams can include students from different colleges, branches, and specializations.",
  },
  {
    q: "Who can participate?",
    a: "Students from all engineering disciplines and MCA are invited to participate with valid institutional identification.",
  },
  {
    q: "Where can I find the problem statements?",
    a: "The official 2027 problem statements are now live! Explore challenge statements across Three Themes on the Challenge Terminal or the challenge board above.",
  },
  {
    q: "When does registration open and close?",
    a: "Registration is open on Unstop from 1 December 2026 to 26 December 2026. Registration is free; a fee of ₹750 per team is payable by finalist teams after Round 2. Form a team of 3–5 members, choose one problem statement, and register early so you have time to prepare your Round 1 video.",
  },
  {
    q: "How does Round 1 submission work?",
    a: "Prepare your idea using the official template, record a video of up to 5 minutes covering every point, upload it to YouTube or Google Drive (Unlisted / Anyone with the link can view) and place the link on Slide 8. Delete the “Important Instructions” slide, save as a PDF, and upload only the PDF on the portal by 11:59 PM on 1 January 2027. Shortlisted teams will be informed by email.",
    action: {
      label: "Download Official PPT Template (.pptx)",
      href: event.round1Template,
      download: event.round1TemplateFilename,
    },
  },
  {
    q: "What is the round-wise selection process & prizes?",
    a: "Round 1 is a PDF + video link submission by 11:59 PM on 1 January 2027. Round 2 is a jury presentation on 16 January 2027 online / at SCET (8 min present + 7 min Q&A), with final teams announced on 18 January 2027. At the 24-hour event (29–30 January 2027), each of the three themes awards ₹15,000 (1st), ₹10,000 (2nd), and ₹5,000 (3rd), plus participation certificates for teams completing the 24-hour event.",
  },
  {
    q: "Who is organizing the event?",
    a: "Sarvajanik College of Engineering & Technology (SCET), Surat (constituent institute of Sarvajanik University). The current event materials identify collaboration between all the Departments of Engineering.",
  },
];

export function FAQs() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggle = (idx: number) => {
    setOpenIndices((current) =>
      current.includes(idx) ? current.filter((i) => i !== idx) : [...current, idx]
    );
  };

  return (
    <section id="faq" className="bg-surface2 text-paper py-20 md:py-32 select-none">
      <div className="w-[min(100%-34px,1400px)] md:w-[min(100%-80px,1400px)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20">
        {/* Left Column */}
        <div>
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.13em] text-paper mb-6">
            <span className="w-2.5 h-2.5 bg-current rotate-45 inline-block" aria-hidden="true" />
            <span>06 / Need to know</span>
          </div>

          <h2 className="font-display text-[clamp(48px,7.5vw,120px)] leading-[0.88] tracking-[-0.092em] uppercase m-0">
            GOOD
            <br />
            QUESTIONS.
          </h2>

          <p className="text-base text-muted max-w-[320px] mt-6 leading-relaxed">
            Answers for the 2027 edition. Details not yet confirmed by organizers are clearly identified.
          </p>
        </div>

        {/* Right Column: Accessible Accordion List */}
        <div className="border-t-2 border-paper">
          {faqData.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div key={item.q} className="border-b border-line py-5">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left font-bold text-lg md:text-xl text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span
                    className="font-sans text-2xl md:text-3xl leading-none shrink-0 transition-transform"
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="mt-3.5 mb-1 space-y-3 animate-fade-in">
                    <p className="text-base text-muted max-w-[590px] leading-relaxed">
                      {item.a}
                    </p>
                    {item.action && (
                      <a
                        href={item.action.href}
                        download={item.action.download}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider hover:brightness-105 transition-[filter]"
                      >
                        <span>{item.action.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQs;
