"use client";

import React, { useState } from "react";
import { event } from "@/data/event";
import { ArrowUpRight } from "@/components/ui/Icons";

export interface SponsorshipTier {
  id: string;
  code: string;
  tier: string;
  availability: string;
  accent: "lime" | "coral" | "lilac";
  summary: string;
  deliverables: string[];
}

export const sponsorshipTiers: SponsorshipTier[] = [
  {
    id: "title-partner",
    code: "TIER 01 // FLAGSHIP",
    tier: "Title Partner",
    availability: "1 Exclusive Slot · Open",
    accent: "lime",
    summary:
      "Lead patronage with premier co-branding across every digital, stage, and on-campus touchpoint of SCETATHON 2.0.",
    deliverables: [
      "\"Presented By\" co-branding on website, stage backdrop, kits, badges & certificates",
      "Keynote address slots at Opening Ceremony (29 Jan) & Valedictory (30 Jan)",
      "Dedicated on-campus product showcase & recruitment desk during the 24-hour sprint",
      "Seat on the Grand Finale Jury Panel & branding on all theme winner trophies",
    ],
  },
  {
    id: "co-sponsor",
    code: "TIER 02 // STRATEGIC",
    tier: "Co-Sponsor / Powered-By Partner",
    availability: "2 Slots · Open",
    accent: "coral",
    summary:
      "High-visibility brand association paired with direct technical mentorship and access to shortlisted engineering squads.",
    deliverables: [
      "Prominent logo placement on event website, standees, ID lanyards & social outreach",
      "Host a technical workshop, API walkthrough, or mentor desk during the build",
      "Access to finalist project demos and opt-in participant resumes for hiring",
      "Stage recognition during Opening & Closing ceremonies",
    ],
  },
  {
    id: "track-partner",
    code: "TIER 03 // DOMAIN",
    tier: "Theme / Track Partner",
    availability: "3 Theme Slots · Open",
    accent: "lilac",
    summary:
      "Own one of the three official impact themes—Smart Campus & Cities, AI for Humanity, or Industry 5.0.",
    deliverables: [
      "Official partner attribution on your chosen theme across the Challenge Terminal",
      "Nominate domain mentors and jury evaluators for Round 2 & Grand Finale",
      "Priority inspection of working prototypes addressing your industry domain",
      "Co-branded theme certificates and winner podium recognition",
    ],
  },
  {
    id: "platform-partner",
    code: "TIER 04 // TECH STACK",
    tier: "Platform, Cloud & Hardware Partner",
    availability: "Multiple Slots · Open",
    accent: "lime",
    summary:
      "Put your APIs, cloud compute credits, developer tools, or embedded hardware kits directly into builders' hands.",
    deliverables: [
      "Distribute API credits, SDKs, or dev boards to teams across all 3 themes",
      "Optional branded \"Best Use of Platform\" special bounty or recognition",
      "Featured partner badge on the Sponsors page and Challenge Terminal",
      "Direct developer feedback from teams prototyping over 24 continuous hours",
    ],
  },
  {
    id: "ecosystem-partner",
    code: "TIER 05 // COMMUNITY & HOSPITALITY",
    tier: "Community, Food & Ecosystem Partner",
    availability: "Multiple Slots · Open",
    accent: "coral",
    summary:
      "Power the 24-hour campus experience through hospitality, midnight fuel, swag kits, or regional tech community outreach.",
    deliverables: [
      "Co-branding at check-in desks, dining/refreshment zones, and participant swag",
      "Acknowledgement across official social channels and closing credits",
      "Opportunity to distribute stickers, developer merchandise, or flyers",
      "On-campus partner pass for team representatives during the finale",
    ],
  },
];

export function SponsorshipSections() {
  const [selectedTier, setSelectedTier] = useState<string>(
    sponsorshipTiers[0].tier
  );

  const handleSelectTier = (tierName: string) => {
    setSelectedTier(tierName);
    const el = document.getElementById("sponsor-inquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-16">
      {/* Sponsorship Tiers Matrix */}
      <section aria-labelledby="tiers-heading" className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-line">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-lime mb-3">
              <span className="w-2.5 h-2.5 bg-current rotate-45 inline-block" aria-hidden="true" />
              <span>PARTNERSHIP TIERS // 2027 EDITION</span>
            </div>
            <h2
              id="tiers-heading"
              className="font-display text-3xl sm:text-4xl text-paper uppercase tracking-tight"
            >
              Sponsorship Tiers &amp; Deliverables
            </h2>
          </div>
          <p className="font-mono text-xs text-muted uppercase tracking-wider max-w-sm">
            Custom hybrid &amp; in-kind packages available · Click any tier to pre-fill an inquiry
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sponsorshipTiers.map((item, idx) => {
            const isTitle = idx === 0;
            const accentText =
              item.accent === "lime"
                ? "text-lime"
                : item.accent === "coral"
                ? "text-coral"
                : "text-lilac";
            const accentBorder =
              item.accent === "lime"
                ? "border-lime/40"
                : item.accent === "coral"
                ? "border-coral/40"
                : "border-lilac/40";

            return (
              <article
                key={item.id}
                className={`p-7 sm:p-8 bg-surface border transition-colors flex flex-col justify-between ${
                  isTitle
                    ? "lg:col-span-2 border-lime/60 hover:border-lime"
                    : "border-line hover:border-line-strong"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-widest ${accentText}`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 border ${accentText} ${accentBorder}`}
                    >
                      {item.availability}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-paper uppercase tracking-tight mb-3">
                    {item.tier}
                  </h3>

                  <p className="text-sm sm:text-base text-muted leading-relaxed mb-6 max-w-3xl">
                    {item.summary}
                  </p>

                  <ul
                    className={`gap-2.5 text-sm text-paper/90 leading-relaxed mb-8 ${
                      isTitle
                        ? "grid grid-cols-1 md:grid-cols-2 gap-x-8"
                        : "space-y-2.5"
                    }`}
                  >
                    {item.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <span
                          className={`w-1.5 h-1.5 rotate-45 mt-2 shrink-0 ${
                            item.accent === "lime"
                              ? "bg-lime"
                              : item.accent === "coral"
                              ? "bg-coral"
                              : "bg-lilac"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-muted uppercase">
                    Investment: Custom / Proposal on Request
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectTier(item.tier)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider hover:brightness-105 transition-[filter] cursor-pointer"
                  >
                    <span>Enquire for {item.tier}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Inquiry Form & Direct Sponsorship Desk */}
      <section
        id="sponsor-inquiry"
        aria-labelledby="inquiry-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 scroll-mt-28"
      >
        {/* Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-surface border border-line">
          <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider block mb-2">
            DIRECT PARTNERSHIP DESK
          </span>
          <h2
            id="inquiry-heading"
            className="font-display text-2xl sm:text-3xl text-paper uppercase tracking-tight mb-2"
          >
            Request Partner Deck / Propose Collaboration
          </h2>
          <p className="text-sm text-muted mb-6">
            Select a tier below and compose your partnership inquiry. Submitting opens a pre-formatted email draft addressed directly to the SCETATHON 2.0 organizing desk.
          </p>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const org = String(fd.get("organization") || "").trim();
              const contact = String(fd.get("name") || "").trim();
              const email = String(fd.get("email") || "").trim();
              const tier = String(fd.get("tier") || selectedTier).trim();
              const notes = String(fd.get("message") || "").trim();

              const subject = `SCETATHON 2.0 Sponsorship Inquiry — ${tier} (${org})`;
              const body = [
                `Organization: ${org}`,
                `Contact Name: ${contact}`,
                `Contact Email: ${email}`,
                `Preferred Tier: ${tier}`,
                "",
                "Message / Objectives:",
                notes,
              ].join("\n");

              window.location.href = `mailto:${event.email}?subject=${encodeURIComponent(
                subject
              )}&body=${encodeURIComponent(body)}`;
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="sponsor-org"
                  className="font-mono text-xs text-muted block mb-1 uppercase"
                >
                  Organization / Brand
                </label>
                <input
                  id="sponsor-org"
                  name="organization"
                  required
                  placeholder="Acme Tech Labs"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-ink/50 border border-line text-paper focus:outline-none focus:border-lime"
                />
              </div>
              <div>
                <label
                  htmlFor="sponsor-name"
                  className="font-mono text-xs text-muted block mb-1 uppercase"
                >
                  Your Name &amp; Role
                </label>
                <input
                  id="sponsor-name"
                  name="name"
                  required
                  placeholder="DevRel / Talent Lead"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-ink/50 border border-line text-paper focus:outline-none focus:border-lime"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="sponsor-email"
                  className="font-mono text-xs text-muted block mb-1 uppercase"
                >
                  Work Email
                </label>
                <input
                  id="sponsor-email"
                  type="email"
                  name="email"
                  required
                  placeholder="partner@company.com"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-ink/50 border border-line text-paper focus:outline-none focus:border-lime"
                />
              </div>
              <div>
                <label
                  htmlFor="sponsor-tier"
                  className="font-mono text-xs text-muted block mb-1 uppercase"
                >
                  Sponsorship Tier
                </label>
                <select
                  id="sponsor-tier"
                  name="tier"
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 bg-ink/50 border border-line text-paper focus:outline-none focus:border-lime"
                >
                  {sponsorshipTiers.map((t) => (
                    <option key={t.id} value={t.tier} className="bg-ink text-paper">
                      {t.tier}
                    </option>
                  ))}
                  <option value="Custom / In-Kind Partnership" className="bg-ink text-paper">
                    Custom / In-Kind Partnership
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="sponsor-message"
                className="font-mono text-xs text-muted block mb-1 uppercase"
              >
                Partnership Goals &amp; Questions
              </label>
              <textarea
                id="sponsor-message"
                name="message"
                required
                rows={4}
                placeholder="Share if you'd like the sponsorship brochure, want to host a mentor desk / API challenge, or explore custom collaboration..."
                className="w-full p-3 bg-ink/50 border border-line text-paper focus:outline-none focus:border-lime"
              />
            </div>

            <button
              type="submit"
              className="min-h-[44px] px-6 py-3 bg-lime text-[#171915] font-mono text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-[filter] cursor-pointer inline-flex items-center gap-2"
            >
              <span>Open Sponsorship Email Draft</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
            </button>
          </form>
        </div>

        {/* Direct Contacts Card */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 bg-coral text-[#171915]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider block mb-2 text-[#171915]/80">
              FAST-TRACK CONTACT
            </span>
            <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight mb-3">
              SUPPORT NEXT-GEN INNOVATORS.
            </h3>
            <p className="text-sm text-[#171915]/90 leading-relaxed mb-6">
              Connect directly with the SCETATHON 2.0 Sponsorship &amp; Industry Relations desk at SCET, Surat for the official sponsorship prospectus and custom deliverables.
            </p>
            <a
              href={`mailto:${event.email}?subject=${encodeURIComponent(
                "SCETATHON 2.0 Sponsorship Prospectus Request"
              )}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-ink text-paper font-mono text-xs font-bold uppercase tracking-wider hover:bg-surface2 transition-colors"
            >
              <span>Email {event.email}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
            </a>
          </div>

          <div className="p-6 bg-surface border border-line space-y-4">
            <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider block">
              COMMITTEE &amp; VENUE DETAILS
            </span>
            <div>
              <div className="font-mono text-[11px] text-muted uppercase">
                Sponsorship &amp; Industry Relations Lead
              </div>
              <div className="font-display text-lg text-paper uppercase mt-0.5">
                {event.studentTeam[0]?.name}
              </div>
              <div className="text-xs text-muted">
                {event.studentTeam[0]?.role}
              </div>
            </div>
            <div className="pt-3 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              <div>
                <span className="text-muted block text-[10px] uppercase">Email</span>
                <a
                  href={`mailto:${event.email}`}
                  className="text-lime underline underline-offset-4"
                >
                  {event.email}
                </a>
              </div>
              <div>
                <span className="text-muted block text-[10px] uppercase">Campus Phone</span>
                <span className="text-paper">{event.phone}</span>
              </div>
            </div>
            <div className="pt-3 border-t border-line font-mono text-[11px] text-muted leading-relaxed">
              {event.college} (Constituent Institute of {event.university}) · {event.venue}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

export default SponsorshipSections;
