import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service | Smart Technologies Jeddah",
  description:
    "Terms of Service governing the use of Smart Technologies (smarttchnology.com) website, technical specifications, and commercial project inquiries in Saudi Arabia.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        kicker="LEGAL & GOVERNANCE / TERMS OF SERVICE"
        titlePrefix="Terms of"
        titleItalic="Service"
        description="Governing terms for accessing Smart Technologies' corporate portal, technical service information, and project consultation channels."
        currentPath="/terms"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Service" },
        ]}
      />

      <section className="bg-white text-[#021622] py-16 md:py-24 border-b border-[#cfdce3]">
        <div className="sv-container max-w-4xl space-y-10">
          <div>
            <SectionKicker label="COMMERCIAL TERMS · SAUDI ARABIA" light />
            <h2 className="mt-4 font-display text-[26px] font-bold text-[#003751]">
              1. Scope of Website Information
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              Information published on {siteConfig.contact.website} describes
              the telecom &amp; IT, energy &amp; power (including 380 kV / 110 kV
              works and Solar World systems), and manpower services offered by
              Smart Technologies in the Kingdom of Saudi Arabia. Formal project
              commitments, pricing, and SLAs are governed exclusively by signed
              commercial contracts and approved Bills of Quantities (BOQs).
            </p>
          </div>

          <div className="border-t border-[#cfdce3] pt-8">
            <h2 className="font-display text-[26px] font-bold text-[#003751]">
              2. Intellectual Property
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              All Smart Technologies brand marks, architectural layouts, and
              company profile documentation belong to Smart Technologies / Smart
              Vision. Partner and customer trademarks (such as stc, Mobily,
              Cisco, NEOM, Larsen &amp; Toubro, and Solar World) remain the
              property of their respective organizations.
            </p>
          </div>

          <div className="border-t border-[#cfdce3] pt-8">
            <h2 className="font-display text-[26px] font-bold text-[#003751]">
              3. Governing Jurisdiction
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              These terms are governed by the applicable commercial laws and
              regulations of the Kingdom of Saudi Arabia, with headquarters in
              Jeddah ({siteConfig.contact.officeFull}).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

