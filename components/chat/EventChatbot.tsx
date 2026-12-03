"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  answerEventQuestion,
  STARTER_QUESTIONS,
  type ChatReply,
} from "@/lib/chatbot";
import { ArrowUpRight } from "@/components/ui/Icons";

interface Message {
  id: string;
  role: "user" | "assistant";
  text?: string;
  reply?: ChatReply;
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  reply: {
    title: "SCETATHON 2.0 Site Helper",
    paragraphs: [
      "Ask me anything about SCETATHON 2.0 — problem statements (SC-01 to IN-08), the 3 themes, registration dates, Round 1 & Round 2, 24-hour run-sheet, team rules, judging criteria, venue, or organizers.",
    ],
    followUps: STARTER_QUESTIONS,
    inScope: true,
  },
};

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
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [open, messages]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: "user",
      text: trimmed,
    };
    const reply = answerEventQuestion(trimmed);
    const botMsg: Message = {
      id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: "assistant",
      reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog"
          aria-label="SCETATHON 2.0 Site Helper Chatbot"
          className="w-[calc(100vw-32px)] sm:w-[410px] h-[min(580px,calc(100dvh-110px))] bg-surface border border-line-strong shadow-[0_24px_80px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden animate-fade-in"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-ink border-b border-line flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-white ring-1 ring-line-strong shrink-0">
                <Image
                  src="/scetathon_logo.jpeg"
                  alt=""
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full bg-lime animate-pulse shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-lime truncate">
                    SCETATHON 2.0 // HELPER
                  </span>
                </div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-muted mt-0.5">
                  Event-Only Q&amp;A Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                className="px-2.5 py-1.5 border border-line font-mono text-[10px] font-bold uppercase tracking-wider text-muted hover:text-paper hover:border-lime transition-colors cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close site helper"
                className="w-8 h-8 flex items-center justify-center border border-line text-muted hover:text-paper hover:border-coral font-mono text-base transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-ink/30">
            {messages.map((msg) => {
              if (msg.role === "user") {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] bg-lime text-[#171915] px-3.5 py-2.5 text-sm font-medium leading-snug">
                      {msg.text}
                    </div>
                  </div>
                );
              }

              const r = msg.reply!;
              return (
                <div key={msg.id} className="flex justify-start">
                  <div className="max-w-[94%] bg-surface2 border border-line p-3.5 space-y-2.5 text-sm text-paper">
                    {r.title && (
                      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-line">
                        <h4 className="font-display text-sm uppercase tracking-tight text-paper">
                          {r.title}
                        </h4>
                        {!r.inScope && (
                          <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 border border-coral text-coral shrink-0">
                            EVENT ONLY
                          </span>
                        )}
                      </div>
                    )}

                    <div className="space-y-2 text-[13px] text-paper/90 leading-relaxed">
                      {r.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {r.bullets && r.bullets.length > 0 && (
                      <ul className="list-disc pl-4 space-y-1 text-[12.5px] text-muted leading-relaxed">
                        {r.bullets.map((b, idx) => (
                          <li key={idx} className="text-paper/85">
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}

                    {r.links && r.links.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-2">
                        {r.links.map((lnk) => {
                          const isExternal = lnk.href.startsWith("http");
                          if (lnk.download) {
                            return (
                              <a
                                key={lnk.href}
                                href={lnk.href}
                                download={lnk.download}
                                className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-lime text-[#171915] hover:brightness-105 transition-[filter]"
                              >
                                <span>{lnk.label}</span>
                                <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                              </a>
                            );
                          }
                          if (isExternal) {
                            return (
                              <a
                                key={lnk.href}
                                href={lnk.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-ink border border-lime/50 text-lime hover:bg-lime hover:text-[#171915] transition-colors"
                              >
                                <span>{lnk.label}</span>
                                <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                              </a>
                            );
                          }
                          return (
                            <Link
                              key={lnk.href}
                              href={lnk.href}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-ink border border-lime/50 text-lime hover:bg-lime hover:text-[#171915] transition-colors"
                            >
                              <span>{lnk.label}</span>
                              <ArrowUpRight className="w-3 h-3" strokeWidth={2.4} />
                            </Link>
                          );
                        })}
                      </div>
                    )}

                    {r.followUps && r.followUps.length > 0 && (
                      <div className="pt-2 border-t border-line flex flex-wrap gap-1.5">
                        {r.followUps.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => sendQuestion(q)}
                            className="text-left font-mono text-[10px] px-2 py-1 bg-ink/70 border border-line text-muted hover:text-lime hover:border-lime transition-colors cursor-pointer"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-ink border-t border-line flex items-center gap-2 shrink-0"
          >
            <label htmlFor="scetathon-chat-input" className="sr-only">
              Ask a question about SCETATHON 2.0
            </label>
            <input
              ref={inputRef}
              id="scetathon-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about SC-01, Round 1, dates, rules…"
              className="flex-1 min-h-[42px] px-3 py-2 text-sm bg-surface border border-line text-paper placeholder:text-muted focus:outline-none focus:border-lime"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="min-h-[42px] px-4 py-2 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider hover:brightness-105 disabled:opacity-40 disabled:cursor-not-allowed transition-[filter] cursor-pointer"
            >
              Ask
            </button>
          </form>
        </section>
      )}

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
