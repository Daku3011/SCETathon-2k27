"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { event, copy } from "@/data/event";
import { ArrowUpRight } from "@/components/ui/Icons";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");

/**
 * Guidelines & Field Manual Component
 */
export function Guidelines() {
  const sections = event.guidelineSections;
  const [active, setActive] = useState(slugify(sections[0].title));
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-10% 0px -50%" }
    );
    document.querySelectorAll(".rule-item").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Table of contents sidebar */}
        <nav
          className="lg:col-span-4 lg:sticky lg:top-28 p-6 bg-surface border border-line"
          aria-label={copy.textRuleSections}
        >
          <span className="font-mono text-[11px] uppercase tracking-wider text-lime font-bold block mb-4">
            FIELD MANUAL INDEX
          </span>
          <div className="flex flex-col gap-1.5">
            {sections.map((section, idx) => {
              const id = slugify(section.title);
              return (
                <a
                  key={section.title}
                  href={"#" + id}
                  className={`font-mono text-xs font-bold uppercase tracking-wider py-2 px-3 transition-colors flex items-center gap-2.5 ${
                    active === id
                      ? "bg-lime text-[#171915]"
                      : "text-muted hover:text-paper hover:bg-ink/5"
                  }`}
                >
                  <span className="opacity-65 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{section.title}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Rule descriptions */}
        <div className="lg:col-span-8 space-y-6">
          {sections.map((section, idx) => {
            const id = slugify(section.title);
            const isRegistration = section.title === "Registration";
            const isProblems = section.title === "Problem Statements";
            const isRound1 = section.title.startsWith("Round 1");
            return (
              <section
                key={section.title}
                id={id}
                className="rule-item p-6 sm:p-8 bg-surface border border-line scroll-mt-28"
              >
                <div className="flex items-center justify-between gap-3 pb-3 mb-5 border-b border-line">
                  <h3 className="font-display text-xl sm:text-2xl text-paper uppercase tracking-tight">
                    <span className="font-mono text-sm text-lime mr-2.5">
                      {String(idx + 1).padStart(2, "0")} //
                    </span>
                    {section.title}
                  </h3>
                  <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider border border-lime/40 px-2 py-0.5 shrink-0">
                    OFFICIAL
                  </span>
                </div>

                {isRegistration && (
                  <div className="mb-5 p-4 bg-lime text-[#171915] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      ★ REGISTRATION IS FREE FOR ALL TEAMS
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wide opacity-85">
                      Finalist fee of ₹750/team applies only after Round 2
                    </span>
                  </div>
                )}

                {section.intro && (
                  <p className="text-sm sm:text-base text-paper/90 font-medium mb-3">
                    {section.intro}
                  </p>
                )}

                <ul className="space-y-2.5 text-sm sm:text-base text-muted leading-relaxed mb-6">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="w-1.5 h-1.5 bg-lime rotate-45 mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {section.note && (
                  <p className="text-sm sm:text-base text-paper/90 leading-relaxed p-4 bg-ink/40 border-l-2 border-lime mb-6">
                    {section.note}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  {isRegistration && event.form?.trim() && (
                    <a
                      href={event.form}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider hover:brightness-105 transition-[filter] inline-flex items-center gap-1.5"
                    >
                      <span>Register on Unstop</span>
                      <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                    </a>
                  )}
                  {isProblems && (
                    <Link
                      href="/problems"
                      className="px-4 py-2 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider hover:brightness-105 transition-[filter] inline-flex items-center gap-1.5"
                    >
                      <span>View Problem Statements</span>
                      <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                    </Link>
                  )}
                  {isRound1 && (
                    <a
                      href={event.round1Template}
                      download={event.round1TemplateFilename}
                      className="px-4 py-2 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider hover:brightness-105 transition-[filter] inline-flex items-center gap-1.5"
                    >
                      <span>Download Official PPT Template (.pptx)</span>
                      <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                    </a>
                  )}
                  {/* <button
                    type="button"
                    className="px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-paper border border-line-strong hover:border-lime hover:text-lime transition-colors cursor-pointer"
                    onClick={async () => {
                      location.hash = id;
                      try {
                        await navigator.clipboard.writeText(location.href);
                        setCopied(section.title);
                      } catch {
                        setCopied("");
                      }
                    }}
                  >
                    {copied === section.title ? (
                      "✓ Link copied to clipboard"
                    ) : (
                      <span className="inline-flex items-center gap-1.5">
                        <span>Copy section link</span>
                        <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                      </span>
                    )}
                  </button> */}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { EvaluationView } from "@/components/evaluation/EvaluationView";

/**
 * Evaluation Rubric Component
 */
export function Evaluation() {
  return <EvaluationView />;
}

const ARCHIVE_CATEGORIES = [
  "All Winners",
  "Computer Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
] as const;

/**
 * Archive Gallery Component (SCETATHON 1.0 Verified Records)
 */
export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Winners");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const snaps = event.archiveSnaps;
  const filteredSnaps =
    selectedCategory === "All Winners"
      ? snaps
      : snaps.filter((snap) => snap.category === selectedCategory);

  const activeSnap =
    activeIndex !== null && filteredSnaps[activeIndex]
      ? filteredSnaps[activeIndex]
      : null;

  const stepActive = (delta: number) => {
    if (activeIndex === null || filteredSnaps.length === 0) return;
    setActiveIndex(
      (activeIndex + delta + filteredSnaps.length) % filteredSnaps.length
    );
  };

  return (
    <div className="space-y-8">
      {/* First Edition Summary Banner */}
      <div className="p-6 bg-surface border border-line space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-widest block">
              INAUGURAL EDITION // {event.pastEdition.dates.toUpperCase()}
            </span>
            <p className="text-sm text-muted leading-relaxed max-w-2xl">
              Official podium winners from <strong className="text-paper">{event.pastEdition.title}</strong> held on campus at SCET, Surat. Click any team card to inspect full project details and squad members.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 bg-ink border border-line text-paper shrink-0">
            {filteredSnaps.length} {filteredSnaps.length === 1 ? "Team" : "Teams"} Shown
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-line">
          {event.pastEdition.stats.map((st) => (
            <div key={st.label} className="p-3 bg-ink/50 border border-line">
              <div className="font-display text-lg sm:text-xl text-lime uppercase tracking-tight">
                {st.value}
              </div>
              <div className="font-mono text-[10px] text-muted uppercase tracking-wider mt-0.5">
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Department Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter SCETATHON 1.0 winning teams by engineering department"
      >
        {ARCHIVE_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              className={`px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                isActive
                  ? "bg-lime text-[#171915] border-lime"
                  : "bg-surface text-muted border-line hover:text-paper hover:border-line-strong"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Verified Winner Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSnaps.map((snap, idx) => (
          <figure
            key={snap.id}
            className="border border-line bg-surface overflow-hidden flex flex-col justify-between group hover:border-lime/70 transition-colors"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral cursor-pointer"
              aria-label={`Inspect ${snap.title}`}
            >
              <div className="relative w-full h-[270px] overflow-hidden bg-ink">
                <Image
                  src={snap.src}
                  alt={snap.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 440px"
                  className={`object-cover ${
                    snap.objectPosition === "top"
                      ? "object-top"
                      : snap.objectPosition === "bottom"
                      ? "object-bottom"
                      : "object-center"
                  } group-hover:scale-[1.03] transition-transform duration-500 ease-out`}
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider bg-lime text-[#171915]">
                    {snap.teamId}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-1 bg-ink/85 border border-line font-mono text-[9px] font-bold uppercase tracking-wider text-paper opacity-0 group-hover:opacity-100 transition-opacity">
                  Inspect Squad ↗
                </div>
              </div>
            </button>

            <figcaption className="p-6 bg-surface border-t border-line flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider">
                    {snap.edition}
                  </span>
                  <span className="font-mono text-[10px] text-coral font-bold uppercase">
                    {snap.category}
                  </span>
                </div>
                <h3 className="font-display text-xl text-paper uppercase tracking-tight mb-1.5">
                  {snap.title}
                </h3>
                <p className="font-mono text-xs text-paper/90 mb-2">
                  Project: <strong className="text-lime">{snap.projectTitle}</strong>
                </p>
                <p className="text-xs text-muted leading-relaxed">
                  Problem: {snap.problemStatement}
                </p>
              </div>

              <div className="pt-3 border-t border-line/70 font-mono text-[10px] text-muted">
                <span className="text-paper/70 uppercase font-bold block mb-1">
                  Squad Members ({snap.members.length}):
                </span>
                <span className="leading-relaxed">
                  {snap.members.join(" · ")}
                </span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Dialog.Root
        open={activeSnap !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-md animate-fade-in" />
          <Dialog.Content className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-24px)] max-w-[920px] bg-surface border border-line-strong text-paper shadow-2xl focus:outline-none max-h-[92vh] overflow-y-auto">
            {activeSnap && (
              <div>
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider">
                      {activeSnap.edition}
                    </span>
                    <span className="font-mono text-[10px] text-coral font-bold uppercase">
                      // {activeSnap.category}
                    </span>
                    <span className="font-mono text-[10px] text-muted uppercase">
                      [{activeSnap.teamId}]
                    </span>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="w-8 h-8 flex items-center justify-center text-muted hover:text-paper font-mono text-xl cursor-pointer"
                      aria-label="Close lightbox"
                    >
                      ×
                    </button>
                  </Dialog.Close>
                </div>

                <div className="relative w-full h-[48vh] max-h-[480px] bg-ink">
                  <Image
                    src={activeSnap.src}
                    alt={activeSnap.alt}
                    fill
                    sizes="(max-width: 960px) 100vw, 920px"
                    className="object-contain"
                  />
                </div>

                <div className="p-5 sm:p-6 border-t border-line space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <Dialog.Title className="font-display text-2xl text-paper uppercase tracking-tight">
                        {activeSnap.title}
                      </Dialog.Title>
                      <p className="font-mono text-xs text-lime mt-1">
                        {activeSnap.projectTitle} — {activeSnap.problemStatement}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => stepActive(-1)}
                        className="px-3.5 py-2 border border-line bg-ink/50 font-mono text-[11px] font-bold uppercase text-paper hover:border-lime hover:text-lime transition-colors cursor-pointer"
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => stepActive(1)}
                        className="px-3.5 py-2 border border-line bg-ink/50 font-mono text-[11px] font-bold uppercase text-paper hover:border-lime hover:text-lime transition-colors cursor-pointer"
                      >
                        Next →
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 bg-ink/50 border border-line">
                    <span className="font-mono text-[10px] text-muted uppercase font-bold block mb-1.5">
                      Team Members
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeSnap.members.map((m) => (
                        <span
                          key={m}
                          className="px-2.5 py-1 bg-surface border border-line font-mono text-[11px] text-paper"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

/**
 * Qualified Teams (Results) Component
 */
export function Results() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  if (!event.showResults && !event.resultsOpen) {
    return <Pending text="Qualification outcomes for SCETATHON 2.0 will be published here upon jury evaluation." />;
  }

  const rows = event.teams.filter(
    (t) =>
      (cat === "All" || t.track === cat) &&
      t.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <label className="flex-1">
          <span className="font-mono text-[11px] text-paper/70 block mb-1 uppercase tracking-wider">
            {copy.textFindATeam}
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search team name…"
            className="w-full min-h-[44px] px-4 py-2.5 bg-surface border border-line text-paper focus:outline-none focus:border-lime"
          />
        </label>
        <label>
          <span className="font-mono text-[11px] text-paper/70 block mb-1 uppercase tracking-wider">
            {copy.textTrack}
          </span>
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="min-h-[44px] px-4 py-2.5 bg-surface border border-line text-paper focus:outline-none focus:border-lime"
          >
            {["All", ...new Set(event.teams.map((t) => t.track))].map((t) => (
              <option key={t} value={t} className="bg-ink text-paper">
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      {rows.length > 0 ? (
        <div className="border border-line overflow-hidden bg-surface">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line bg-ink/40">
                <th className="p-4 font-mono text-xs uppercase text-lime">
                  {copy.textQualifiedTeam}
                </th>
                <th className="p-4 font-mono text-xs uppercase text-lime">
                  {copy.textTrack}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.name} className="border-b border-line hover:bg-ink/5">
                  <td className="p-4 font-bold text-paper">{t.name}</td>
                  <td className="p-4 font-mono text-xs text-muted">{t.track}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="font-mono text-sm text-muted">
          {copy.textNoMatchingTeams}
        </p>
      )}
    </div>
  );
}

/**
 * Winners Component
 */
export function Winners() {
  if (!event.showWinners && !event.winnersOpen) {
    return <Pending text="Final podium standings and winning squad projects will be officially announced after final presentations on 30 January 2027." />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {event.winners.map((w, i) => (
        <div key={w.name} className="p-6 bg-surface border border-line">
          <span className="font-mono text-xs text-lime font-bold block mb-1">
            {copy.textPlace} {i + 1}
          </span>
          <h3 className="font-display text-xl text-paper uppercase">{w.name}</h3>
          <p className="text-sm text-muted mt-1">{w.project}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * Pending "Awaiting Official Announcement" card (Truthful, non-deceptive)
 */
function Pending({ text }: { text: string }) {
  return (
    <div className="p-8 sm:p-12 text-center bg-surface border border-line max-w-xl mx-auto my-8 space-y-4">
      <div className="inline-block px-3 py-1 font-mono text-xs font-bold text-[#171915] bg-lime">
        OFFICIAL NOTICE
      </div>
      <h3 className="font-display text-2xl sm:text-3xl text-paper uppercase tracking-tight">
        AWAITING ANNOUNCEMENT
      </h3>
      <p className="text-base text-muted leading-relaxed">
        {text}
      </p>
    </div>
  );
}

/**
 * About SCET & Organizing Committee Component
 */
export function About() {
  return (
    <div className="space-y-16">
      {/* College & Department Interdisciplinary Context + Official Emblem */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-6">
          <p className="text-lg sm:text-xl text-muted leading-relaxed">
            Sarvajanik College of Engineering &amp; Technology (SCET), Surat is a constituent college of Sarvajanik University. Established in 1995, SCET stands at the heart of Gujarat's vibrant industrial and technological corridor.
          </p>
          <div className="p-5 sm:p-6 bg-surface border-l-2 border-lime border-y border-r border-line">
            <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider block mb-2">
              INTERDISCIPLINARY CO-HOST INITIATIVE
            </span>
            <p className="text-base sm:text-lg text-paper leading-relaxed">
              {event.interdisciplinaryHighlight}
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 p-6 bg-surface border border-line flex flex-col items-center text-center gap-4">
          <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-white ring-1 ring-line-strong shadow-lg">
            <Image
              src="/scetathon_logo.jpeg"
              alt="SCETATHON 2.0 Official Logo — Ideas, Innovation, Impact"
              width={176}
              height={176}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-mono text-[10px] text-lime font-bold uppercase tracking-widest block">
              OFFICIAL EMBLEM // 2027
            </span>
            <p className="font-mono text-xs text-muted uppercase tracking-wider mt-1">
              IDEAS · INNOVATION · IMPACT
            </p>
          </div>
        </div>
      </div>

      {/* Faculty Coordinators Box */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-line">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-lime">
            <span className="w-2.5 h-2.5 bg-current rotate-45 inline-block" aria-hidden="true" />
            <span>Faculty Coordinators</span>
          </div>
          <span className="font-mono text-[10px] text-muted uppercase tracking-wider">
            Academic Mentorship &amp; Governance
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {event.facultyCoordinators.map((faculty, idx) => (
            <article
              key={faculty.name}
              className="relative p-6 sm:p-7 bg-surface border border-line hover:border-lime/70 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              {/* Corner accent glow on hover */}
              <div
                className="absolute top-0 right-0 w-24 h-24 bg-lime/5 -rotate-45 translate-x-12 -translate-y-12 pointer-events-none group-hover:bg-lime/10 transition-colors"
                aria-hidden="true"
              />

              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between font-mono text-[10px] text-lime uppercase tracking-widest mb-6">
                  <span className="flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 bg-lime rounded-full" aria-hidden="true" />
                    COORD // 0{idx + 1}
                  </span>
                  <span className="border border-lime/40 bg-lime/5 px-2 py-0.5 text-lime font-bold">
                    FACULTY
                  </span>
                </div>

                {/* Portrait Frame with Stitch Technical Accents */}
                <div className="relative mx-auto w-32 h-32 sm:w-36 sm:h-36 mb-6">
                  {/* Technical corner brackets */}
                  <div
                    className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-lime/50 group-hover:border-lime transition-colors z-20"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-lime/50 group-hover:border-lime transition-colors z-20"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-lime/50 group-hover:border-lime transition-colors z-20"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-lime/50 group-hover:border-lime transition-colors z-20"
                    aria-hidden="true"
                  />

                  <div className="relative w-full h-full overflow-hidden rounded-[2px] border border-line bg-ink/60 shadow-lg group-hover:border-lime/70 transition-colors">
                    {faculty.image ? (
                      <Image
                        src={faculty.image}
                        alt={`Portrait of ${faculty.name}`}
                        fill
                        sizes="(max-width: 640px) 128px, 144px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-mono text-xs text-muted">
                        FACULTY
                      </div>
                    )}
                    {/* Subtle bottom vignette */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Faculty Info */}
                <div className="text-center space-y-2">
                  <h3 className="font-display text-lg sm:text-xl text-paper uppercase tracking-tight group-hover:text-lime transition-colors">
                    {faculty.name}
                  </h3>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-ink/5 border border-line font-mono text-[11px] text-lime font-bold uppercase tracking-wider">
                      {faculty.role}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-muted leading-relaxed pt-1">
                    {faculty.dept || "SCET Surat"}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs text-muted">
                <span className="font-mono text-[11px] uppercase tracking-wider">SCET SURAT</span>
                <span className="font-mono text-[11px] text-lime font-bold uppercase tracking-wider flex items-center gap-1">
                  <span>MENTOR</span>
                  <span className="text-lime" aria-hidden="true">✓</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Student Organizing Committee Box */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-line">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
            <span className="w-2.5 h-2.5 bg-current rotate-45 inline-block" aria-hidden="true" />
            <span>Student Organizing Committee</span>
          </div>
          <span className="font-mono text-[10px] text-muted uppercase tracking-wider">
            Core Committee Heads &amp; Operations
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {event.studentTeam.map((lead, idx) => (
            <article
              key={lead.name}
              className="p-6 bg-surface border border-line hover:border-coral/60 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] text-coral uppercase tracking-widest mb-3">
                  <span>HEAD // SCET</span>
                  <span className="text-muted font-mono">[{lead.committee || "COMMITTEE"}]</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl text-paper uppercase tracking-tight group-hover:text-coral transition-colors">
                  {lead.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-2 leading-relaxed">
                  {lead.role}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-line flex items-center justify-between font-mono text-[10px] text-muted uppercase">
                <span>SCETATHON 2.0 SPRINT</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Institutional Patronage & Infrastructure */}
      {/* <div className="p-6 sm:p-8 bg-black/40 border border-white/[0.12] grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <small className="font-mono text-[10px] uppercase text-lilac font-bold tracking-wider block mb-1">
            PATRONAGE &amp; INSTITUTIONAL LEADERSHIP
          </small>
          <h4 className="font-display text-base text-paper uppercase tracking-tight mb-2">
            Sarvajanik University &amp; SCET Administration
          </h4>
          <p className="text-xs text-[#93958E] leading-relaxed">
            Institutional guidance, venue facilities, and state-of-the-art campus computing and laboratory infrastructure provided by Sarvajanik University and Sarvajanik College of Engineering &amp; Technology.
          </p>
        </div>
        <div>
          <small className="font-mono text-[10px] uppercase text-lilac font-bold tracking-wider block mb-1">
            CAMPUS INFRASTRUCTURE &amp; LABS
          </small>
          <h4 className="font-display text-base text-paper uppercase tracking-tight mb-2">
            High-Performance Labs &amp; Network
          </h4>
          <p className="text-xs text-[#93958E] leading-relaxed">
            Equipped with uninterrupted Gigabit campus WiFi, high-power compute environments, hardware testing benches, and 24-hour campus security for all participant squads.
          </p>
        </div>
      </div> */}

      {/* Contact & Map Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-8 border-t border-line">
        {/* Contact Form */}
        <div className="md:col-span-6 p-6 sm:p-8 bg-surface border border-line">
          <h3 className="font-display text-xl text-paper uppercase mb-4 tracking-tight">
            Direct Inquiries
          </h3>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              location.href =
                "mailto:" +
                event.email +
                "?subject=" +
                encodeURIComponent("SCETATHON enquiry from " + fd.get("name")) +
                "&body=" +
                encodeURIComponent(
                  String(fd.get("message")) + "\n\n" + fd.get("email")
                );
            }}
          >
            <div>
              <label className="font-mono text-xs text-muted block mb-1 uppercase">
                Your Name
              </label>
              <input
                name="name"
                required
                className="w-full min-h-[44px] px-3.5 py-2 bg-ink/50 border border-line text-paper focus:outline-none focus:border-lime"
              />
            </div>
            <div>
              <label className="font-mono text-xs text-muted block mb-1 uppercase">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full min-h-[44px] px-3.5 py-2 bg-ink/50 border border-line text-paper focus:outline-none focus:border-lime"
              />
            </div>
            <div>
              <label className="font-mono text-xs text-muted block mb-1 uppercase">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full p-3 bg-ink/50 border border-line text-paper focus:outline-none focus:border-lime"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2.5 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider hover:brightness-105 transition-[filter] cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Open Email Draft</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
            </button>
          </form>
        </div>

        {/* Map & Address */}
        <div className="md:col-span-6 space-y-4">
          <div className="w-full h-72 border border-line overflow-hidden bg-ink/50">
            <iframe
              title={copy.textScetCampusMap}
              loading="lazy"
              src={event.map + "&output=embed"}
              className="w-full h-full border-0 grayscale contrast-125"
            />
          </div>
          <div className="p-6 bg-surface border border-line">
            <p className="font-display text-base text-paper uppercase tracking-tight">
              {event.college}
            </p>
            <p className="text-xs font-mono text-muted mt-1 leading-relaxed">
              {event.venue}
            </p>
            <a
              href={event.map}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 font-mono text-xs text-lime underline underline-offset-4 font-bold uppercase"
            >
              <span>Open campus location in Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
