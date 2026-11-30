"use client";

import React, { useState } from "react";

const faqData = [
  {
    q: "When is SCETATHON 2.0?",
    a: "The hackathon is scheduled for 29–30 January 2027 at SCET, Surat. The current event configuration lists kickoff at 11:00 AM IST on 29 January.",
  },
  {
    q: "How many people can be on a team?",
    a: "The current event configuration lists teams of three to five members. Cross-disciplinary teams bridging software and process/hardware engineering are encouraged.",
  },
  {
    q: "Who can participate?",
    a: "The current event guidelines describe eligibility for students enrolled in diploma, undergraduate or postgraduate engineering programmes across recognized universities. Check the published official guidelines for final eligibility.",
  },
  {
    q: "Where can I find the problem statements?",
    a: "The official 2027 problem statements are now live! Explore challenge statements across Three Themes on the Challenge Terminal or the challenge board above.",
  },
  {
    q: "When does registration open and close?",
    a: "Registration officially opens on 1 December 2026 and closes on 26 December 2026. Squads must consist of 3 to 5 students. The official registration portal and form will go live directly on this website.",
  },
  {
    q: "Where do we get the Round 1 presentation template?",
    a: "The official Round 1 presentation template will be published directly on this website on 1 December 2026 when registrations open. Registered squads will have a 5-day window to record and submit their 5-minute recorded video presentation adhering strictly to the template, with a submission deadline of 1 January 2027.",
  },
  {
    q: "What is the round-wise selection process?",
    a: "SCETATHON 2.0 features three progression rounds: Round 1 requires submitting a 5-minute recorded video presentation within a 5-day window by 1 January 2027 as per the official template; Round 2 is a hybrid presentation on 16 January 2027 held exclusively for shortlisted squads selected from Round 1; and the Grand Finale is the continuous 24-hour on-campus hackathon on 29–30 January 2027 at SCET, Surat.",
  },
  {
    q: "Who is organizing the event?",
    a: "Sarvajanik College of Engineering & Technology (SCET), Surat. The current event materials identify collaboration between all the Departments of Engineering.",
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
                  <p className="text-base text-muted max-w-[590px] mt-3.5 mb-1 leading-relaxed animate-fade-in">
                    {item.a}
                  </p>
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
