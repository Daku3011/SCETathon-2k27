"use client";

import React from "react";
import dynamic from "next/dynamic";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import {
  PageTransitionProvider,
  usePageTransition,
} from "@/components/transitions/PageTransitionContext";
import { SeasonalProvider } from "@/components/seasonal/SeasonalProvider";

const SplashOverlay = dynamic(() => import("@/components/ui/SplashOverlay"), {
  ssr: false,
});

const NetflixNavTransition = dynamic(
  () =>
    import("@/components/transitions/NetflixNavTransition").then(
      (m) => m.NetflixNavTransition
    ),
  { ssr: false }
);

const EventChatbot = dynamic(
  () =>
    import("@/components/chat/EventChatbot").then((m) => m.EventChatbot),
  { ssr: false }
);

function TransitionOverlayGate() {
  const { isTransitioning } = usePageTransition();
  return isTransitioning ? <NetflixNavTransition /> : null;
}

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <SeasonalProvider>
      <PageTransitionProvider>
        <div className="min-h-screen flex flex-col bg-ink text-paper antialiased">
          {/* Promotional Splash (shown once per session) */}
          <SplashOverlay />

          {/* Netflix-style Cinematic Navigation Transition (loaded on demand) */}
          <TransitionOverlayGate />

          <a
            className="fixed left-3 -top-24 z-50 px-5 py-3 bg-lime text-[#171915] font-mono text-xs font-bold uppercase tracking-wider focus:top-3 transition-all outline-none focus:ring-4 focus:ring-coral"
            href="#main"
          >
            Skip to content
          </a>

          {/* Main Masthead Header */}
          <SiteHeader />

          {/* Page Content */}
          <main id="main" className="flex-1 w-full">
            {children}
          </main>

          {/* Site Footer */}
          <SiteFooter />

          {/* Event-Only Site Helper Chatbot */}
          <EventChatbot />
        </div>
      </PageTransitionProvider>
    </SeasonalProvider>
  );
}
