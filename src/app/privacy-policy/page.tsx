import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Smart Technologies Jeddah",
  description:
    "Privacy Policy for Smart Technologies (Smart Vision / smarttchnology.com), detailing how project inquiries, RFQ submissions, and business contact data are handled.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        kicker="LEGAL & GOVERNANCE / PRIVACY POLICY"
        titlePrefix="Privacy"
        titleItalic="Policy"
        description="How Smart Technologies collects, protects, and uses project inquiry and business contact information submitted through our platform."
        currentPath="/privacy-policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="bg-white text-[#021622] py-16 md:py-24 border-b border-[#cfdce3]">
        <div className="sv-container max-w-4xl space-y-10">
          <div>
            <SectionKicker label="EFFECTIVE 2026 · JEDDAH, KSA" light />
            <h2 className="mt-4 font-display text-[26px] font-bold text-[#003751]">
              1. Information We Collect
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              When you submit a project consultation or Request for Quotation
              (RFQ) via {siteConfig.contact.website}, we collect only the
              business contact details you voluntarily provide — such as your
              full name, work email address, phone number, selected service line
              (Telecom &amp; IT, Energy &amp; Power, or Manpower), and project
              scope description.
            </p>
          </div>

          <div className="border-t border-[#cfdce3] pt-8">
            <h2 className="font-display text-[26px] font-bold text-[#003751]">
              2. Purpose &amp; Use of Information
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              Your inquiry details are used strictly by our Jeddah engineering,
              tendering, and staffing desks to evaluate site requirements,
              prepare technical proposals, and communicate with you via phone,
              WhatsApp, or email ({siteConfig.contact.email}). We never sell,
              rent, or trade client data to third-party brokers.
            </p>
          </div>

          <div className="border-t border-[#cfdce3] pt-8">
            <h2 className="font-display text-[26px] font-bold text-[#003751]">
              3. Security &amp; Data Protection
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              All traffic to Smart Technologies is encrypted over HTTPS with
              strict transport security headers. Project documents and RFQs are
              handled confidentially in alignment with Saudi commercial
              contracting standards.
            </p>
          </div>

          <div className="border-t border-[#cfdce3] pt-8">
            <h2 className="font-display text-[26px] font-bold text-[#003751]">
              4. Contact Regarding Privacy
            </h2>
            <address className="not-italic mt-3 text-[15.5px] leading-[1.85] text-[#425c68]">
              Smart Technologies (A Smart Vision / smaartvision.com Entity)
              <br />
              {siteConfig.contact.officeFull}
              <br />
              Email: {siteConfig.contact.email} · Phone: {siteConfig.contact.phone}
            </address>
          </div>
        </div>
      </section>
    </>
  );
}

