import type { Metadata } from "next";
import React from "react";
import { Check } from "lucide-react";
import { manpowerPageData } from "@/data/profile";
import { manpowerFaqs } from "@/data/seoFaqs";
import { buildPageMetadata, buildServiceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Manpower Supply & Technical Staffing Jeddah | 12 Sectors Across Saudi Arabia",
  description:
    "Temporary & permanent manpower supply, engineering recruitment, and workforce outsourcing across 12 sectors in Saudi Arabia. Call +966 54 664 6134.",
  path: "/services/manpower",
  ogImage: "/images/discipline-manpower.jpg",
  keywords: [
    "Manpower supply company Jeddah Saudi Arabia",
    "Technical staffing and engineering recruitment KSA",
    "Construction managers and supervisors supply Saudi Arabia",
    "Workforce outsourcing company Jeddah",
    "Skilled labor supply construction maintenance KSA",
  ],
});

export default function ManpowerPage() {
  const manpowerSchema = buildServiceSchema({
    name: "Manpower Supply, Recruitment, Outsourcing & Technical Project Staff",
    serviceType: "Technical Staffing & Workforce Outsourcing",
    description: `${manpowerPageData.intro} ${manpowerPageData.technicalStaffSpotlight.description}`,
    path: "/services/manpower",
    offers: [
      ...manpowerPageData.roles.map((r) => `${r.role} — ${r.description}`),
      ...manpowerPageData.sectors.map((s) => `${s} Sector Manpower Supply`),
    ],
  });

  return (
    <>
      <JsonLd data={manpowerSchema} />

      <PageHero
        kicker="SERVICE LINE 03 / MANPOWER & TECHNICAL STAFF"
        index="03"
        titlePrefix="Temporary & permanent"
        titleItalic="workforce"
        titleSuffix="built for delivery."
        description={manpowerPageData.intro}
        currentPath="/services/manpower"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Manpower & Technical Staff" },
        ]}
        backgroundImage="/images/discipline-manpower.jpg"
        backgroundAlt="Project engineers and construction supervisors reviewing technical blueprints on an infrastructure site in Saudi Arabia"
        stats={[
          { value: "12", label: "Staffed Saudi commercial & industrial sectors" },
          { value: "5 Tiers", label: "Skilled labor up to construction managers" },
          { value: "4 Modes", label: "Supply, recruitment, outsourcing & consultancy" },
          { value: "Tech R&D", label: "Application dev, analysis & project testing" },
        ]}
      />

      {/* Engagement Models Strip */}
      <section
        aria-label="Staffing Delivery Models"
        className="bg-[#031c2b] py-16 border-b border-[#194760]"
      >
        <div className="sv-container grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {manpowerPageData.engagementModes.map((m, idx) => (
            <Reveal
              key={m.code}
              delay={idx * 0.06}
              className={`${
                idx > 0 ? "lg:border-l lg:border-[#194760] lg:pl-8" : ""
              }`}
            >
              <div className="font-mono text-[11px] font-bold text-[#66c289]">
                {m.code} / DELIVERY MODEL
              </div>
              <h2 className="mt-3 font-display text-[18px] font-bold text-white">
                {m.title}
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#9bb4c4]">
                {m.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PART 01 — Sectors We Staff */}
      <section
        id="sectors"
        aria-labelledby="sectors-heading"
        className="scroll-mt-28 bg-white text-[#021622] py-20 md:py-28 border-b border-[#cfdce3]"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker label="SECTORS WE STAFF" index="01" light />
            <h2
              id="sectors-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.5vw,64px)] text-[#003751]"
            >
              Twelve key sectors{" "}
              <em className="font-normal italic text-[#42885d]">
                supported
              </em>{" "}
              across the Kingdom.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {manpowerPageData.sectors.map((sector, idx) => (
              <Reveal
                key={sector}
                delay={(idx % 4) * 0.05}
                className="group bg-[#f2f6f8] p-7 transition-colors hover:bg-[#003751]"
              >
                <div className="font-mono text-[11px] font-bold text-[#42885d] group-hover:text-[#66c289]">
                  {String(idx + 1).padStart(2, "0")} / SECTOR
                </div>
                <h3 className="mt-4 font-display text-[20px] font-bold text-[#003751] group-hover:text-white">
                  {sector}
                </h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART 02 — Roles We Provide */}
      <section
        id="roles"
        aria-labelledby="roles-heading"
        className="scroll-mt-28 bg-[#021622] py-20 md:py-28 border-b border-[#194760]"
      >
        <div className="sv-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionKicker label="ROLES WE PROVIDE" index="02" />
              <h2
                id="roles-heading"
                className="mt-4 sv-heading-lg text-[clamp(34px,4.4vw,60px)] text-white"
              >
                From site leadership to{" "}
                <em className="font-normal italic text-[#9fd3b3]">
                  skilled field
                </em>{" "}
                execution.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-[#a9c1d0]">
                Whether mobilizing a full construction crew, placing senior
                project engineers, or staffing major corporate events, each role
                is matched carefully to project requirements.
              </p>
            </Reveal>

            <div className="lg:col-span-7 border-t border-[#194760]">
              {manpowerPageData.roles.map((item, idx) => (
                <Reveal
                  key={item.role}
                  delay={idx * 0.06}
                  className="grid grid-cols-1 gap-3 border-b border-[#194760] py-7 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3.5">
                    <span className="font-mono text-[11px] font-bold text-[#66c289]">
                      {item.code}
                    </span>
                    <h3 className="font-display text-[21px] font-bold text-white">
                      {item.role}
                    </h3>
                  </div>
                  <div className="sm:col-span-7 text-[15.5px] text-[#c3d8e5]">
                    {item.description}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PART 03 — What Our Technical Staff Do */}
      <section
        id="technical-staff"
        aria-labelledby="technical-staff-heading"
        className="scroll-mt-28 bg-[#003751] py-20 md:py-24 border-b border-[#194760]"
      >
        <div className="sv-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <SectionKicker label="TECHNICAL ENGINEERING SPOTLIGHT" index="03" />
              <h2
                id="technical-staff-heading"
                className="sv-heading-lg text-[clamp(32px,4.2vw,56px)] text-white"
              >
                {manpowerPageData.technicalStaffSpotlight.heading}
              </h2>
              <p className="text-[17px] leading-[1.85] text-[#e1eff6]">
                {manpowerPageData.technicalStaffSpotlight.description}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="grid grid-cols-1 gap-3">
                {manpowerPageData.technicalStaffSpotlight.pillars.map((pil) => (
                  <div
                    key={pil}
                    className="flex items-center gap-3.5 border border-white/20 bg-[#021e2e] p-4.5"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#42885d] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-display text-[15px] font-bold text-white">
                      {pil}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection
        kicker="MANPOWER & TECHNICAL STAFFING FAQ"
        index="04"
        headingPrefix="Answers on"
        headingItalic="mobilization & outsourcing"
        faqs={manpowerFaqs}
        light
      />

      <ConsultationSection
        sectionIndex="05"
        defaultDiscipline="Manpower & Technical Staff"
      />
    </>
  );
}
