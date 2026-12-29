import type { Metadata } from "next";
import React from "react";
import { ArchButton, SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="sv-arch-grid bg-[#021622] py-28 md:py-40 border-b border-[#194760]">
      <div className="sv-container max-w-3xl">
        <SectionKicker label="ERROR 404 / ROUTE NOT FOUND" />
        <h1 className="mt-6 sv-heading-xl text-[clamp(44px,6vw,84px)] text-white">
          Page not{" "}
          <em className="font-normal italic text-[#9fd3b3]">located.</em>
        </h1>
        <p className="mt-5 max-w-xl text-[16px] leading-[1.85] text-[#b8cedc]">
          The requested address could not be found. Explore Smart Technologies’
          three core service lines or return to the executive overview below.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <ArchButton href="/" variant="emerald">
            Return Home
          </ArchButton>
          <ArchButton href="/services" variant="ghost">
            View Service Lines
          </ArchButton>
        </div>
      </div>
    </section>
  );
}
