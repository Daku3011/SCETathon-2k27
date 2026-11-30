import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = {
  title: "Schedule & Timeline",
  description:
    "Official schedule, selection rounds, and 24-hour sprint run-sheet for SCETATHON 2.0 at SCET, Surat. Kickoff 11:00 AM IST on 29 January 2027.",
};

const stages = [
  {
    phase: "MILESTONE 01",
    date: "01 DEC 2026",
    title: "Registration Opens & Template Live",
    description:
      "Team registration portal opens. The official Round 1 presentation template will be published directly on this website for all participants to access.",
    badge: "PORTAL OPENS",
    badgeColor: "text-lime border-lime bg-lime/10",
  },
  {
    phase: "MILESTONE 02",
    date: "26 DEC 2026",
    title: "Registration Closes",
    description:
      "Final deadline to form squads of 3–5 members and submit team registration across all 3 engineering tracks.",
    badge: "REGISTRATION CUTOFF",
    badgeColor: "text-coral border-coral bg-coral/10",
  },
  {
    phase: "ROUND 01",
    date: "5-DAY WINDOW · DUE 01 JAN 2027",
    title: "5-Minute Recorded Video Presentation",
    description:
      "Registered teams have a 5-day window to record and submit a 5-minute recorded video presentation adhering strictly to the official presentation template published on the site, with a submission deadline of 1 January 2027. Screening evaluates problem comprehension, system architecture, and feasibility.",
    badge: "VIDEO SUBMISSION",
    badgeColor: "text-lime border-lime bg-lime/10",
  },
  {
    phase: "ROUND 02",
    date: "16 JAN 2027",
    title: "Hybrid Presentation & Jury Review",
    description:
      "Exclusively for shortlisted squads qualified from Round 1. Teams deliver live presentations in a hybrid format (online/offline) to defend their technical architecture and early prototype progress.",
    badge: "SHORTLISTED SQUADS",
    badgeColor: "text-lime border-lime bg-lime/10",
  },
  {
    phase: "GRAND FINALE",
    date: "29–30 JAN 2027",
    title: "24-Hour Continuous On-Campus Hackathon",
    description:
      "Finalist squads assemble on the SCET Surat campus for 24 continuous hours of physical and software engineering, mentor reviews, and live podium demonstrations.",
    badge: "ON-CAMPUS SPRINT",
    badgeColor: "text-coral border-coral bg-coral/10",
  },
];

const runSheet = [
  {
    phase: "PHASE 01",
    time: "29 JAN · 09:30 – 10:45 AM",
    title: "Squad Check-in & Hardware Setup",
    description: "Team badges issued, workspace allocation in SCET labs, power/network verification.",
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
              className="p-6 bg-ink/40 border border-line flex flex-col justify-between gap-4 group hover:border-line-strong transition-colors"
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
    </div>
  );
}
