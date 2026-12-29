import type { Metadata } from "next";
import React from "react";
import { companyOverview } from "@/data/profile";
import { homeFaqs } from "@/data/seoFaqs";
import { buildPageMetadata, buildServiceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { DisciplineSplitSection } from "@/components/sections/DisciplineSplitSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Services | Telecom & IT, Solar & 380kV Power, Manpower KSA",
  description:
    "Explore Smart Technologies’ 3 integrated service lines in Saudi Arabia: Telecom & Cloud IT, Solar World & 380kV/110kV Power Works, and Technical Manpower.",
  path: "/services",
  keywords: [
    "Telecom power and manpower services Saudi Arabia",
    "Integrated infrastructure contractor Jeddah",
    "EPC electrical and telecom contractor KSA",
  ],
});

export default function ServicesOverviewPage() {
  const overviewServiceSchema = buildServiceSchema({
    name: "Integrated Telecom & IT, Energy & Power, and Manpower Services",
    serviceType: "Multi-Discipline Infrastructure & Technical Contracting",
    description:
      "Three integrated service lines available separately or together on one project across Saudi Arabia: Telecom and IT services, Energy and power works, and Manpower and technical project staff.",
    path: "/services",
    offers: [
      "Telecom, Structured Cabling, Fiber, Microwave PTP, CCTV, Cloud & Managed IT",
      "Solar World Systems & 380 kV / 110 kV Electrical Substation and EPC Works",
      "Temporary & Permanent Technical Manpower Across 12 Industry Sectors",
    ],
  });

  return (
    <>
      <JsonLd data={overviewServiceSchema} />

      <PageHero
        kicker="WHAT WE DO / INTEGRATED CAPABILITIES"
        index="01"
        titlePrefix="Three service lines,"
        titleItalic="one unified"
        titleSuffix="execution standard."
        description={`${companyOverview.serviceLinesNote} We combine network & IT systems, solar & high-voltage electrical works, and skilled project staffing across Saudi Arabia.`}
        currentPath="/services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do" },
        ]}
        backgroundImage="/images/hero-infrastructure.jpg"
        backgroundAlt="Telecom transmission tower and electrical infrastructure in Jeddah, Saudi Arabia"
        stats={[
          { value: "01", label: "Telecom, Cloud, IT & Call Centers" },
          { value: "02", label: "Solar Systems & 380kV/110kV Power" },
          { value: "03", label: "Manpower & Technical Project Staff" },
          { value: "Turnkey", label: "Single-line or combined scope" },
        ]}
      />

      {/* Full 50/50 Checkerboard Breakdown of All 3 Service Lines */}
      <DisciplineSplitSection sectionIndex="02" />

      {/* Combined Project Advantage Strip */}
      <section
        aria-labelledby="deployment-modes-heading"
        className="bg-white text-[#021622] py-20 md:py-28 border-t border-[#cfdce3]"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker label="SINGLE OR COMBINED DEPLOYMENT" index="03" light />
            <h2
              id="deployment-modes-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.4vw,60px)] text-[#003751]"
            >
              Engage one specialist practice or{" "}
              <em className="font-normal italic text-[#42885d]">
                combine all three
              </em>{" "}
              under one contract.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] md:grid-cols-3">
            {[
              {
                code: "MODE 01",
                title: "Standalone Specialist Scope",
                body: "Commission a focused package — such as structured cabling, CCTV & access control, off-grid telecom tower solar, tower painting, or permanent engineering recruitment.",
              },
              {
                code: "MODE 02",
                title: "Multi-Line Infrastructure Package",
                body: "Pair physical civil and electrical power works with fiber/microwave connectivity and cloud systems so network and power commissioning stay synchronized.",
              },
              {
                code: "MODE 03",
                title: "Embedded Technical Workforce",
                body: "Augment your site with our construction managers, engineers, supervisors, and technical R&D staff backed directly by Smart Technologies leadership.",
              },
            ].map((mode, i) => (
              <Reveal
                key={mode.code}
                delay={i * 0.08}
                className="bg-[#f2f6f8] p-8 sm:p-10"
              >
                <div className="font-mono text-[11px] font-bold text-[#42885d]">
                  {mode.code}
                </div>
                <h3 className="mt-3 font-display text-[21px] font-bold text-[#003751]">
                  {mode.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.8] text-[#425c68]">
                  {mode.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection index="04" faqs={homeFaqs} />

      <ConsultationSection sectionIndex="05" />
    </>
  );
}
