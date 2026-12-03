import React from "react";
import type { Metadata } from "next";
import { Gallery } from "@/components/sections/Inner";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = {
  title: "Archives · SCETATHON 1.0",
  description:
    "Photographic archive and highlights from the inaugural SCETATHON 1.0 held at SCET, Surat (constituent institute of Sarvajanik University).",
};

export default function GalleryPage() {
  return (
    <div className="w-[min(100%-34px,1400px)] md:w-[min(100%-80px,1400px)] mx-auto py-12 md:py-20">
      <PageHeader
        tag="06 / Archives"
        title={
          <>
            FIRST EDITION <span className="text-lime">ARCHIVES.</span>
          </>
        }
        subtitle="Snapshots from SCETATHON 1.0 (March 2026) at SCET, Surat (constituent institute of Sarvajanik University). Additional event photography is currently staged with dummy placeholders ready for final uploads."
      />
      <Gallery />
    </div>
  );
}
