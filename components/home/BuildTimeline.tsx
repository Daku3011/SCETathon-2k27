import React from "react";
import Link from "next/link";
import { event } from "@/data/event";
import { ArrowUpRight } from "@/components/ui/Icons";

interface ScheduleItem {
  id: string;
  title: string;
  meta: [string, string];
  highlight?: string;
  downloadHref?: string;
  downloadName?: string;
  downloadLabel?: string;
}

const scheduleItems: ScheduleItem[] = [
  {
    id: "01",
    title: "Event Launch",
    meta: ["01 December 2026", "SCETATHON 2.0 is open"],
  },
  {
    id: "02",
    title: "Team Registration",
    meta: ["1–26 December 2026", "Registration is Free · 3–5 members"],
    highlight: "REGISTRATION IS FREE",
  },
  {
    id: "03",
    title: "Round 1: Idea Video PDF",
    meta: ["By 01 Jan 2027 · 11:59 PM", "PDF with up to 5-min video link"],
    downloadHref: event.round1Template,
    downloadName: event.round1TemplateFilename,
    downloadLabel: "Download PPT Template",
  },
  {
    id: "04",
    title: "Round 2: Jury Presentation",
    meta: ["16 Jan 2027 · Results 18 Jan", "8 min pitch + 7 min Q&A"],
  },
  {
    id: "05",
    title: "24 Hours of Building",
    meta: ["29–30 January 2027", "Report by 10:00 AM at SCET"],
  },
];

export function BuildTimeline() {
  return (
    <section id="schedule" className="bg-lime text-[#171915] py-20 md:py-28 select-none">
      <div className="w-[min(100%-34px,1400px)] md:w-[min(100%-80px,1400px)] mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.13em] text-[#171915] mb-6">
          <span className="w-2.5 h-2.5 bg-current rotate-45 inline-block" aria-hidden="true" />
          <span>03 / The countdown</span>
        </div>

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-end mb-12">
          <h2 className="font-display text-[clamp(48px,7.5vw,120px)] leading-[0.88] tracking-[-0.092em] uppercase m-0">
            ONE DAY.
            <br />
            ALL IN.
          </h2>
          <div className="lg:justify-self-end max-w-[400px]">
            <p className="text-lg md:text-[21px] leading-snug font-normal text-[#171915]/90">
              From first hello to final prototype: an intense 24-hour sprint built for ideas that refuse to wait.
            </p>
            <div className="flex flex-wrap items-center gap-5 mt-4">
              <Link
                href="/timeline"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#171915] underline underline-offset-4 hover:opacity-75 transition-opacity"
              >
                <span>Full 24-Hour Run-Sheet</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
              </Link>
              {/* <a
                href={event.round1Template}
                download={event.round1TemplateFilename}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#171915] text-lime font-mono text-[10px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                <span>Round 1 PPT Template (.pptx)</span>
                <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
              </a> */}
            </div>
          </div>
        </div>

        {/* Typographic Schedule Table */}
        <div className="border-t-2 border-[#171915]">
          {scheduleItems.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[75px_1fr] md:grid-cols-[200px_1fr_250px] gap-4 md:gap-7 items-center py-6 md:py-7 border-b border-[#171915]/30"
            >
              <div className="font-display text-2xl md:text-[40px] tracking-[-0.08em] flex items-center gap-1">
                <span>{item.id}</span>
                <ArrowUpRight className="w-5 h-5 md:w-8 md:h-8 opacity-60 shrink-0" strokeWidth={2.4} />
              </div>
              <div className="font-display text-2xl md:text-[clamp(24px,3.1vw,49px)] leading-tight tracking-[-0.07em] uppercase flex flex-wrap items-center gap-3">
                <span>{item.title}</span>
                {item.highlight && (
                  <span className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 bg-[#171915] text-lime font-bold">
                    {item.highlight}
                  </span>
                )}
                {item.downloadHref && (
                  <a
                    href={item.downloadHref}
                    download={item.downloadName}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 bg-[#171915] text-lime font-bold hover:opacity-90 transition-opacity"
                  >
                    <span>{item.downloadLabel}</span>
                    <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                  </a>
                )}
              </div>
              <div className="col-start-2 md:col-start-3 font-mono text-[11px] leading-[1.7] font-bold uppercase tracking-wider text-[#171915]/85">
                {item.meta[0]}
                <br />
                {item.meta[1]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BuildTimeline;
