import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { event } from "@/data/event";
import { PageHeader } from "@/components/shell/PageHeader";
import { ArrowUpRight } from "@/components/ui/Icons";
import { RegistrationStatus } from "@/components/registration/RegistrationStatus";

export const metadata: Metadata = {
  title: "Schedule & Timeline",
  description:
    "Official schedule, selection rounds, and 24-hour sprint run-sheet for SCETATHON 2.0 at SCET, Surat. Report by 10:00 AM on 29 January 2027; 24-hour sprint on 29–30 January 2027.",
};

interface StageItem {
  phase: string;
  date: string;
  title: string;
  description: React.ReactNode;
  badge: string;
  badgeColor: string;
  fullWidth?: boolean;
  actions?: React.ReactNode;
}

const portalUrl = event.form?.trim();

const stages: StageItem[] = [
  {
    phase: "EVENT LAUNCH",
    date: "1 DECEMBER 2026",
    title: "SCETATHON 2.0 is open",
    description:
      "SCETATHON 2.0, our 24-hour hackathon, will be held on 29–30 January 2027. Students from all engineering disciplines and MCA are invited to build practical, technology-driven solutions to real-world challenges across three themes: Smart and Sustainable Campus and Cities, AI for Humanity, and Industry 5.0. Read the problem statements and rules, form your team, and register by 26 December 2026.",
    badge: "OPEN NOW",
    badgeColor: "text-lime border-lime bg-lime/10",
    actions: (
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Link
          href="/problems"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-lime underline underline-offset-4 hover:text-paper transition-colors"
        >
          <span>Problem Statements</span>
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
        </Link>
        <span className="text-muted font-mono text-xs">/</span>
        <Link
          href="/guidelines"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-lime underline underline-offset-4 hover:text-paper transition-colors"
        >
          <span>Rules &amp; Guidelines</span>
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
        </Link>
      </div>
    ),
  },
  {
    phase: "REGISTRATION",
    date: "1–26 DECEMBER 2026",
    title: "Register your team",
    description: (
      <>
        <strong className="text-lime">Registration is free</strong> (a fee of ₹750 per team is payable only by finalist teams after Round 2). Registration closes on 26 December 2026. Form a team of 3–5 members, choose a problem statement from the published list, and register on{" "}
        {portalUrl ? (
          <a
            href={portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lime underline underline-offset-4 font-semibold hover:text-paper transition-colors"
          >
            Unstop (registration portal)
          </a>
        ) : (
          <span className="text-paper font-semibold">the official registration portal</span>
        )}
        . Teams can include students from different colleges, branches, and specializations. Register early so you have time to prepare your Round 1 video.
      </>
    ),
    badge: "REGISTRATION IS FREE",
    badgeColor: "text-[#171915] border-lime bg-lime",
    actions: (
      <div className="pt-1">
        {portalUrl ? (
          <a
            href={portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider py-2.5 px-4 hover:brightness-105 transition-[filter]"
          >
            <span>Register on Unstop</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
          </a>
        ) : (
          <RegistrationStatus label="Registration Portal Details" variant="text" />
        )}
      </div>
    ),
  },
  {
    phase: "ROUND 1 · IDEA VIDEO SUBMISSION",
    date: "BY 1 JANUARY 2027 · 11:59 PM",
    title: "Show us your idea in five minutes.",
    description:
      "Prepare your idea using the official template, and record a video of up to 5 minutes that covers every point in it. Put the video link and save the file as a PDF, and upload only the PDF on the portal by 11.59PM on 1 January 2027. Shortlisted teams will be informed by email.",
    badge: "PDF UPLOAD ONLY",
    badgeColor: "text-lime border-lime bg-lime/10",
    actions: (
      <div className="pt-1">
        <a
          href={event.round1Template}
          download={event.round1TemplateFilename}
          className="inline-flex items-center gap-2 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider py-2.5 px-4 hover:brightness-105 transition-[filter]"
        >
          <span>Download Official PPT Template (.pptx)</span>
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
        </a>
      </div>
    ),
  },
  {
    phase: "ROUND 2 · PRESENTATION",
    date: "16 JAN 2027 (RESULTS 18 JAN)",
    title: "Present to the jury",
    description:
      "Shortlisted teams will present their idea to the jury on 16 January 2027 online / at SCET. Each team gets 8 minutes to present and 7 minutes for questions. The jury will assess the idea, its technical approach and its feasibility for 24 hours. SCETATHON 2.0 teams selected for the final event will be announced on 18 January 2027.",
    badge: "8 MIN + 7 MIN Q&A",
    badgeColor: "text-lime border-lime bg-lime/10",
  },
  {
    phase: "EVENT · GRAND FINALE",
    date: "29–30 JANUARY 2027 · REPORT BY 10:00 AM",
    title: "24 hours of building",
    description:
      "Selected teams will build and demonstrate their solutions over 24 hours on 29–30 January 2027 at SCET. Report by 10.00AM on 29 January with your team ID card and laptop. Expect mentors, a mid-point check, and a final demo before the jury.",
    badge: "ON-CAMPUS AT SCET",
    badgeColor: "text-coral border-coral bg-coral/10",
    fullWidth: true,
  },
];

const runSheet = [
  {
    phase: "PHASE 01",
    time: "29 JAN · 10:00 AM – 11:00 AM",
    title: "Gate-4 Entry, Registration & Lab Assignment",
    description:
      "Enter via Gate-4 and report by 10:00 AM on 29 January with your valid college ID card and laptop. Registration desk check-in, team badges issued, lab/workspace allocation, and power/network verification.",
    status: "CONFIRMED",
    statusColor: "text-lime border-lime",
  },
  {
    phase: "PHASE 02",
    time: "29 JAN · 11:00 AM",
    title: "Official Kickoff & 24h Clock Starts",
    description: "Problem statement lock-in, mentor desk activation, and commencement of the 24-hour build.",
    status: "CONFIRMED",
    statusColor: "text-lime border-lime",
  },
  {
    phase: "PHASE 03",
    time: "29 JAN · 04:00 PM",
    title: "Checkpoint 1: Architecture Review",
    description: "Faculty and industry mentors review squad system diagrams, circuit designs, and tech choices.",
    status: "PROVISIONAL",
    statusColor: "text-coral border-coral",
  },
  {
    phase: "PHASE 04",
    time: "29–30 JAN · 12:00 AM MIDNIGHT",
    title: "Checkpoint 2: Midnight Core Progress",
    description: "Squads demonstrate working core data pipelines, sensor integrations, or baseline functional code.",
    status: "PROVISIONAL",
    statusColor: "text-coral border-coral",
  },
  {
    phase: "PHASE 05",
    time: "30 JAN · 08:00 AM",
    title: "Morning Sprint & Code Freeze Prep",
    description: "Breakfast served, final bug fixes, testing, deployment to preview environments.",
    status: "PROVISIONAL",
    statusColor: "text-coral border-coral",
  },
  {
    phase: "PHASE 06",
    time: "30 JAN · 11:00 AM",
    title: "Code Freeze & Submission Lock",
    description: "The 24-hour continuous build concludes. Git repositories locked and demonstration signups.",
    status: "CONFIRMED",
    statusColor: "text-lime border-lime",
  },
  {
    phase: "PHASE 07",
    time: "30 JAN · 12:00 PM – 03:00 PM",
    title: "Jury Demonstrations & Project Showcase",
    description: "Live prototype presentations before interdisciplinary panels of academic faculty and senior practitioners.",
    status: "PROVISIONAL",
    statusColor: "text-coral border-coral",
  },
  {
    phase: "PHASE 08",
    time: "30 JAN · 04:30 PM",
    title: "Valedictory & Awards Ceremony",
    description: "Announcement of category winners, champion squads, certificates, and closing address.",
    status: "PROVISIONAL",
    statusColor: "text-coral border-coral",
  },
];

export default function TimelinePage() {
  return (
    <div className="w-[min(100%-34px,1400px)] md:w-[min(100%-80px,1400px)] mx-auto py-12 md:py-20">
      <PageHeader
        tag="05 / The Schedule"
        title={
          <>
            THE TIMELINE &amp; <span className="text-lime">RUN-SHEET.</span>
          </>
        }
        subtitle="The journey to SCETATHON 2.0 — from registration and multi-round screening to the 24-hour on-campus build at SCET Surat."
      />

      {/* Section 1: The Road to SCETATHON (Stages & Selection Rounds) */}
      <section aria-labelledby="milestones-heading" className="border border-line bg-surface p-6 sm:p-10 mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-8 border-b border-line">
          <div>
            <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider block mb-1">
              THE ROAD TO SCETATHON 2.0
            </span>
            <h2 id="milestones-heading" className="font-display text-2xl sm:text-3xl text-paper uppercase">
              SELECTION ROUNDS &amp; MILESTONES
            </h2>
          </div>
          <div className="font-mono text-xs px-3 py-1 bg-lime text-[#171915] font-bold uppercase tracking-wider">
            OFFICIAL STAGES
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stages.map((stage) => (
            <div
              key={stage.phase}
              className={`p-6 bg-ink/40 border border-line flex flex-col justify-between gap-4 group hover:border-line-strong transition-colors ${
                stage.fullWidth ? "md:col-span-2" : ""
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-lime font-bold">
                    {stage.phase}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 border ${stage.badgeColor}`}
                  >
                    {stage.badge}
                  </span>
                </div>
                <div className="font-display text-xl sm:text-2xl text-paper uppercase tracking-tight">
                  {stage.title}
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {stage.description}
                </p>
                {stage.actions}
              </div>
              <div className="pt-4 border-t border-line/60 flex items-center justify-between">
                <span className="font-mono text-[11px] text-muted uppercase">DATE / TIMING</span>
                <span className="font-mono text-xs text-paper font-bold tracking-wider">{stage.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: 24-Hour Campus Sprint Run-Sheet */}
      <section aria-labelledby="runsheet-heading" className="border border-line bg-surface p-6 sm:p-10 mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-8 border-b border-line">
          <div>
            <span className="font-mono text-[10px] text-coral font-bold uppercase tracking-wider block mb-1">
              CAMPUS SPRINT TIMELINE
            </span>
            <h2 id="runsheet-heading" className="font-display text-2xl sm:text-3xl text-paper uppercase">
              24-HOUR FINALE RUN-SHEET · 29–30 JAN 2027
            </h2>
          </div>
          <div className="font-mono text-xs px-3 py-1 bg-coral/20 border border-coral text-coral font-bold uppercase tracking-wider">
            ALL TIMES IST (UTC+5:30)
          </div>
        </div>

        <div className="space-y-6">
          {runSheet.map((item) => (
            <div
              key={item.title}
              className="p-6 bg-ink/40 border border-line flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-line-strong transition-colors"
            >
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-lime font-bold">
                    {item.phase}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    //
                  </span>
                  <span className="font-mono text-xs text-paper font-semibold tracking-wider">
                    {item.time}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-paper uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>

              <div className="shrink-0">
                <span
                  className={`font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 border ${item.statusColor}`}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: On-Campus Logistics, Lab Provisions & Deliverables */}
      <section aria-labelledby="logistics-heading" className="border border-line bg-surface p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-8 border-b border-line">
          <div>
            <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider block mb-1">
              FINALIST PREPARATION &amp; CAMPUS GUIDE
            </span>
            <h2 id="logistics-heading" className="font-display text-2xl sm:text-3xl text-paper uppercase">
              ON-CAMPUS LOGISTICS &amp; PROVISIONS
            </h2>
          </div>
          <Link
            href="/guidelines"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-lime underline underline-offset-4 hover:text-paper transition-colors"
          >
            <span>Full Field Manual</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-ink/40 border border-line space-y-3">
            <span className="font-mono text-[10px] text-coral font-bold uppercase tracking-widest block">
              01 // VENUE &amp; ENTRY
            </span>
            <h3 className="font-display text-lg text-paper uppercase tracking-tight">
              Gate-4 &amp; ID Verification
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-muted leading-relaxed">
              <li>• Entry Point: <strong className="text-paper">Gate-4 only</strong> for all participating squads.</li>
              <li>• Mandatory: Carry valid <strong className="text-paper">College ID cards</strong> during all rounds.</li>
              <li>• Note: No TA/DA is provided for attending the offline event.</li>
            </ul>
          </div>

          <div className="p-6 bg-ink/40 border border-line space-y-3">
            <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-widest block">
              02 // LABS &amp; HARDWARE
            </span>
            <h3 className="font-display text-lg text-paper uppercase tracking-tight">
              Equipment &amp; Provisions
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-muted leading-relaxed">
              <li>• <strong className="text-paper">Laptops:</strong> Strongly recommended (campus lab computers available if needed).</li>
              <li>• <strong className="text-paper">Provided:</strong> Campus Wi-Fi, power, refreshments, mechanical tools, and standard electrical kits (breadboards, microcontrollers, DSOs).</li>
              <li>• <strong className="text-paper">Bring yourself:</strong> Specialized sensors, boards, components, adapters, and cables.</li>
            </ul>
          </div>

          <div className="p-6 bg-ink/40 border border-line space-y-3">
            <span className="font-mono text-[10px] text-lilac font-bold uppercase tracking-widest block">
              03 // FINALE DELIVERABLES
            </span>
            <h3 className="font-display text-lg text-paper uppercase tracking-tight">
              What Squads Submit
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-muted leading-relaxed">
              <li>• <strong className="text-paper">Working Prototype (MVP):</strong> Functional hardware/software demo built during the 24 hours.</li>
              <li>• <strong className="text-paper">Pitch Deck (5–7 slides):</strong> Problem, solution, demo flow, impact, feasibility &amp; scope.</li>
              <li>• <strong className="text-paper">Source Code:</strong> Git repository started at kickoff with clear structure &amp; README.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
