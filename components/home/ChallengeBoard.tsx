import React from "react";
import Link from "next/link";
import { themes, problems } from "@/data/problems";
import {
  ArrowUpRight,
  ArrowRight,
  SmartCampusIcon,
  HumanityIcon,
  IndustryIcon,
} from "@/components/ui/Icons";

export function ChallengeBoard() {
  return (
    <section id="challenges" className="bg-ink text-paper py-20 md:py-32 relative">
      <div className="w-[min(100%-34px,1400px)] md:w-[min(100%-80px,1400px)] mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.13em] text-lime mb-6">
          <span className="w-2.5 h-2.5 bg-current rotate-45 inline-block" aria-hidden="true" />
          <span>02 / Challenge board · Three Themes</span>
        </div>

        {/* Heading & Intro */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-14">
          <h2 className="font-display text-[clamp(44px,7vw,110px)] leading-[0.9] tracking-[-0.09em] uppercase m-0">
            REAL
            <br />
            PROBLEMS.
            <br />
            <span className="text-lime">3 IMPACT</span>
            <br />
            TRACKS<span className="text-coral">.</span>
          </h2>

          <div className="max-w-[420px] space-y-4">
            <p className="text-muted text-base md:text-[17px] leading-relaxed">
              Spearheaded jointly by all departments at SCET Surat. Explore Three Themes spanning real-world challenge statements.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/problems"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider px-4 py-2.5 bg-lime text-[#171915] hover:brightness-105 transition-[filter] focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral"
              >
                <span>Open Challenge Terminal</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Core Impact Tracks Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {themes.map((track) => {
            const isLime = track.color === "lime";
            const isCoral = track.color === "coral";
            const tagColor = isLime ? "text-lime" : isCoral ? "text-coral" : "text-lilac";

            return (
              <div
                key={track.id}
                className="bg-surface border border-line p-6 sm:p-8 flex flex-col justify-between transition-colors relative overflow-hidden group hover:border-line-strong"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-line mb-6">
                    <span className={`font-mono text-[11px] font-bold uppercase tracking-widest ${tagColor}`}>
                      TRACK // {track.id}
                    </span>
                    <div className={tagColor} aria-hidden="true">
                      {track.id === "01" ? (
                        <SmartCampusIcon className="w-6 h-6" />
                      ) : track.id === "02" ? (
                        <HumanityIcon className="w-6 h-6" />
                      ) : (
                        <IndustryIcon className="w-6 h-6" />
                      )}
                    </div>
                  </div>

                  {/* Track Title */}
                  <h3 className="font-display text-xl sm:text-2xl text-paper uppercase tracking-tight leading-snug mb-3">
                    {track.name}
                  </h3>

                  <p className="text-sm text-muted leading-relaxed mb-6">
                    {track.description}
                  </p>

                  {/* Domain Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {track.domains.map((d) => (
                      <span
                        key={d}
                        className="font-mono text-[10px] uppercase px-2 py-0.5 bg-ink/40 border border-line text-muted"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-line flex items-center justify-between">
                  <Link
                    href={`/problems?domain=${encodeURIComponent(track.name)}`}
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider ${tagColor} hover:underline underline-offset-4 group/tracklink`}
                  >
                    <span>View Track Problems</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/tracklink:translate-x-1" strokeWidth={2.4} />
                  </Link>
                  <span className="font-mono text-[10px] text-muted">
                    {problems.filter((p) => p.category === track.name).length} STATEMENTS
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 23-Slot Problem Briefs Rail */}
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-muted">
            EXPLORE CHALLENGE STATEMENTS ACROSS THREE THEMES
          </span>
          <Link
            href="/problems"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-lime uppercase font-bold hover:underline"
          >
            <span>Launch Terminal</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </Link>
        </div>

        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line list-none p-0 m-0"
          aria-label="Challenge statements across three official themes"
        >
          {problems.map((problem) => {
            const isTrackA = problem.category.toUpperCase().includes("CAMPUS");
            const isTrackB = problem.category.toUpperCase().includes("HUMANITY");
            const badgeColor = isTrackA
              ? "text-lime border-lime/40"
              : isTrackB
              ? "text-coral border-coral/40"
              : "text-lilac border-lilac/40";

            return (
              <li key={problem.id} className="flex">
                <Link
                  href={`/problems`}
                  className="w-full bg-surface hover:bg-surface2 p-5 sm:p-6 flex flex-col justify-between transition-colors relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral"
                >
                {/* Top metadata */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] mb-3">
                    <span className="font-bold text-paper/80">{problem.code}</span>
                    <span className={`border px-2 py-0.5 text-[9px] font-mono font-bold ${badgeColor}`}>
                      {isTrackA ? "TRACK 01" : isTrackB ? "TRACK 02" : "TRACK 03"}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="font-display text-lg text-paper uppercase tracking-tight mb-2 group-hover:text-lime transition-colors">
                    {problem.title}
                  </h4>

                  <p className="text-xs text-muted line-clamp-2 leading-relaxed mb-4">
                    {problem.description}
                  </p>
                </div>

                {/* Footer info */}
                <div className="pt-3 border-t border-line flex items-center justify-between font-mono text-[10px]">
                  <span className="text-muted uppercase truncate max-w-[170px]">
                    {isTrackA ? "Smart Campus & Cities" : isTrackB ? "AI for Humanity" : "Industry 5.0"}
                  </span>
                  <span className="text-lime inline-flex items-center gap-1 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                  </span>
                </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default ChallengeBoard;
