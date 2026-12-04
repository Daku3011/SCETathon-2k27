"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";

const EventChatbotPanel = dynamic(() => import("./EventChatbotPanel"), {
  ssr: false,
});

function ChatIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function EventChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {open && <EventChatbotPanel onClose={() => setOpen(false)} />}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close SCETATHON 2.0 helper" : "Open SCETATHON 2.0 helper"}
        className="min-h-[46px] px-4 py-2.5 bg-lime text-[#171915] border-2 border-[#171915] shadow-[4px_4px_0px_#171915] hover:-translate-y-0.5 active:translate-y-0 transition-transform font-mono text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral focus-visible:outline-offset-2"
      >
        <ChatIcon className="w-4 h-4 shrink-0" />
        <span>{open ? "CLOSE HELPER" : "EVENT HELPER"}</span>
      </button>
    </div>
  );
}

export default EventChatbot;
