import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { event } from "@/data/event";
import { PageHeader } from "@/components/shell/PageHeader";
import { SponsorshipSections } from "@/components/sponsors/SponsorshipSections";
import { ArrowUpRight } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Sponsorship Opportunities · Partners & Patrons",
  description:
    "Partner with SCETATHON 2.0 at SCET, Surat (constituent institute of Sarvajanik University). Explore sponsorship tiers, mentorship, bounties, and campus engagement opportunities.",
};

const impactHighlights = [
  {
    metric: "24 HR",
    label: "Continuous Build",
    detail: "On-campus Grand Finale at SCET, Surat on 29–30 January 2027.",
  },
  {
    metric: "3 THEMES",
    label: "23 Problem Briefs",
    detail: "Smart Campus & Cities, AI for Humanity, and Industry 5.0.",
  },
  {
    metric: "3–5",
    label: "Squad Format",
    detail: "Engineering & MCA student teams across colleges and branches.",
  },
];

const valuePillars = [
  {
    code: "01 // TALENT PIPELINE",
    title: "Engage Pre-Screened Builders",
    copy: "Connect with finalist squads that have cleared Round 1 video evaluation and Round 2 jury presentations before arriving on campus.",
  },
  {
    code: "02 // REAL PROTOTYPES",
    title: "Bridge Code & Physical Systems",
    copy: "Teams build working hardware, IoT, AI, and process prototypes across interdisciplinary engineering and chemical/industrial labs.",
  },
  {
    code: "03 // DEVELOPER ADOPTION",
    title: "Put Your Stack in Builders' Hands",
    copy: "Provide APIs, cloud credits, SDKs, or hardware kits and observe teams ship real implementations in 24 continuous hours.",
  },
  {
    code: "04 // INSTITUTIONAL REACH",
    title: "Co-Brand with SCET, Surat",
    copy: "Associate with Sarvajanik College of Engineering & Technology (est. 1995), a constituent institute of Sarvajanik University.",
  },
];

const engagementModes = [
  {
    title: "Jury & Mentorship Seats",
    detail:
      "Nominate senior engineers and product leaders to evaluate Round 2 pitches (16 Jan 2027) and mentor teams during the 24-hour sprint.",
  },
  {
    title: "Sponsored Bounties & API Tracks",
    detail:
      "Fund a focused category prize or special mention for teams integrating your developer platform, dataset, or hardware module.",
  },
  {
    title: "On-Campus Demo & Hiring Desk",
    detail:
      "Set up an interactive booth during the 29–30 Jan finale to demo technology, run mini-challenges, and recruit interns or graduates.",
  },
  {
    title: "In-Kind & Hospitality Backing",
    detail:
      "Support participant kits, midnight refreshments, cloud compute credits, or hardware components needed during prototyping.",
  },
];

export default function SponsorsPage() {
  return (
    <div className="w-[min(100%-34px,1400px)] md:w-[min(100%-80px,1400px)] mx-auto py-12 md:py-20 space-y-16">
      <PageHeader
        tag="07 / Sponsorship Opportunities"
        title={
          <>
            PARTNER WITH <span className="text-lime">THE BUILD.</span>
          </>
        }
        subtitle="Collaborate with SCET, Surat (constituent institute of Sarvajanik University) to back national student innovators at SCETATHON 2.0 on 29–30 January 2027."
      />

      {/* Event Snapshot Metrics */}
      {/* <section
        aria-label="Event reach and sponsorship highlights"
        className="grid grid-cols-1 md:grid-cols-3 border border-line bg-surface"
      >
        {impactHighlights.map((item, idx) => (
          <div
            key={item.label}
            className={`p-6 flex flex-col justify-between ${
              idx < impactHighlights.length - 1 ? "border-b md:border-b-0 md:border-r border-line" : ""
            }`}
          >
            <div>
              <div className="font-display text-4xl text-lime tracking-tight">
                {item.metric}
              </div>
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-paper mt-1">
                {item.label}
              </div>
            </div>
            <p className="text-xs text-muted leading-relaxed mt-4">
              {item.detail}
            </p>
          </div>
        ))}
      </section> */}

      {/* Why Partner With SCETATHON 2.0 */}
      <section aria-labelledby="why-sponsor-heading" className="space-y-6">
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
          <span className="w-2.5 h-2.5 bg-current rotate-45 inline-block" aria-hidden="true" />
          <span>WHY SPONSOR // IMPACT &amp; VISIBILITY</span>
        </div>
        <h2
          id="why-sponsor-heading"
          className="font-display text-3xl sm:text-4xl text-paper uppercase tracking-tight"
        >
          Why Back SCETATHON 2.0
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {valuePillars.map((pillar) => (
            <div
              key={pillar.code}
              className="p-6 sm:p-7 bg-surface border border-line space-y-2"
            >
              <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-widest block">
                {pillar.code}
              </span>
              <h3 className="font-display text-xl text-paper uppercase tracking-tight">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ways to Engage */}
      <section aria-labelledby="engage-heading" className="p-6 sm:p-8 bg-surface2 border border-line space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-line">
          <div>
            <span className="font-mono text-[10px] text-lilac font-bold uppercase tracking-widest block mb-1">
              PARTNERSHIP FORMATS
            </span>
            <h2
              id="engage-heading"
              className="font-display text-2xl sm:text-3xl text-paper uppercase tracking-tight"
            >
              Ways Your Organization Can Participate
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {engagementModes.map((mode) => (
            <div key={mode.title} className="space-y-1.5">
              <h3 className="font-display text-lg text-paper uppercase tracking-tight">
                {mode.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{mode.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sponsorship Tiers + Interactive Inquiry Form */}
      <SponsorshipSections />

      {/* Current 2027 Partner Roster Status */}
      <section aria-labelledby="roster-heading" className="space-y-6 pt-4 border-t border-line">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] text-coral font-bold uppercase tracking-widest block mb-1">
              OFFICIAL 2027 ROSTER STATUS
            </span>
            <h2
              id="roster-heading"
              className="font-display text-2xl sm:text-3xl text-paper uppercase tracking-tight"
            >
              Committed sponsors
            </h2>
          </div>
          <p className="text-xs font-mono text-muted max-w-md">
            {event.sponsorsNotice}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {event.confirmedSponsors.map((sp) => (
            <div
              key={sp.name}
              className="p-6 sm:p-7 bg-surface border border-line flex flex-col sm:flex-row items-center gap-6 justify-between"
            >
              <div
                className="w-28 h-28 shrink-0 border border-line overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: sp.bg || "#ffffff" }}
              >
                <Image
                  src={sp.logo}
                  alt={`${sp.name} logo`}
                  width={128}
                  height={128}
                  sizes="112px"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1 text-center sm:text-left space-y-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider">
                    {sp.tier}
                  </span>
                  {/* <span className="font-mono text-[9px] px-2 py-0.5 border border-lime/40 text-lime uppercase tracking-wider">
                    Confirmed · 2027
                  </span> */}
                </div>
                <h3 className="font-display text-2xl text-paper uppercase tracking-tight">
                  {sp.name}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  Official hospitality &amp; refreshment partner fueling student squads during the 24-hour build at SCET, Surat.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {event.sponsors.map(([tier, status]) => (
            <div
              key={tier}
              className="p-5 bg-surface border border-line flex flex-col justify-between gap-4"
            >
              <div>
                <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider block mb-1">
                  {tier} Partner
                </span>
                <div className="font-display text-lg text-paper uppercase">
                  Slot Open
                </div>
              </div>
              <div className="pt-3 border-t border-line flex items-center justify-between font-mono text-[10px] text-muted uppercase">
                <span>{status}</span>
                <span className="text-coral font-bold">2027</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Past Edition Sponsors (SCETATHON 1.0 · March 2026) */}
      <section aria-labelledby="past-sponsors-heading" className="space-y-6 pt-4 border-t border-line">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] text-lilac font-bold uppercase tracking-widest block mb-1">
              INAUGURAL EDITION PATRONS // {event.pastEdition.dates.toUpperCase()}
            </span>
            <h2
              id="past-sponsors-heading"
              className="font-display text-2xl sm:text-3xl text-paper uppercase tracking-tight"
            >
              Past Edition Sponsors (SCETATHON 1.0)
            </h2>
          </div>
          {/* <p className="text-xs font-mono text-muted max-w-md">
            Industry partners who supported student innovators during SCETATHON 2026 at SCET, Surat.
          </p> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {event.pastEdition.sponsors.map((sp) => (
            <div
              key={sp.name}
              className="p-6 sm:p-8 bg-surface border border-line flex flex-col sm:flex-row items-center gap-6 justify-between"
            >
              <div className="w-40 h-24 bg-white p-3 flex items-center justify-center shrink-0 border border-line">
                <Image
                  src={sp.logo}
                  alt={sp.name}
                  width={160}
                  height={80}
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <div className="flex-1 text-center sm:text-left space-y-1.5">
                <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider block">
                  {sp.tier}
                </span>
                <h3 className="font-display text-xl text-paper uppercase tracking-tight">
                  {sp.name}
                </h3>
                <a
                  href={sp.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-coral underline underline-offset-4 hover:text-paper transition-colors pt-1"
                >
                  <span>Visit Partner Website</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
