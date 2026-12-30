import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial & Technical Quality Policy | Smart Technologies",
  description:
    "How Smart Technologies verifies technical specifications, voltage ratings, partner disclosures, and company profile accuracy across all published pages.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <>
      <PageHero
        kicker="E-E-A-T GOVERNANCE / EDITORIAL GUIDELINES"
        titlePrefix="Editorial &"
        titleItalic="Quality"
        titleSuffix="Standards."
        description="Our commitment to factual engineering accuracy, transparent partner disclosures, and verified Saudi project capabilities."
        currentPath="/editorial-policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Editorial Policy" },
        ]}
      />

      <section className="bg-white text-[#021622] py-16 md:py-24 border-b border-[#cfdce3]">
        <div className="sv-container max-w-4xl space-y-10">
          <div>
            <SectionKicker label="VERIFICATION & ACCURACY" light />
            <h2 className="mt-4 font-display text-[26px] font-bold text-[#003751]">
              1. Technical Specification Verification
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              Every capability, voltage classification (such as 380 kV and 110
              kV substation installations), telecom architecture, and staffing
              sector published on {siteConfig.contact.website} is sourced
              directly from the official Smart Technologies Company Profile and
              reviewed by our Jeddah technical leadership before publication.
            </p>
          </div>

          <div className="border-t border-[#cfdce3] pt-8">
            <h2 className="font-display text-[26px] font-bold text-[#003751]">
              2. Transparent Partner &amp; Client Attribution
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              We publish only verifiable technology partnerships (including
              Solar World, stc, Mobily, GO Telecom, and Cisco) and enterprise
              customers without fabricated testimonials or unverified claims.
            </p>
          </div>

          <div className="border-t border-[#cfdce3] pt-8">
            <h2 className="font-display text-[26px] font-bold text-[#003751]">
              3. Corrections &amp; Updates
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              To request a technical specification update or corporate
              verification, contact our Jeddah desk at{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="font-bold text-[#003751] underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or {siteConfig.contact.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

