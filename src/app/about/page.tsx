import type { Metadata } from "next";
import React from "react";
import { companyOverview } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { LocalCoverageSection } from "@/components/sections/LocalCoverageSection";
import {
  Reveal,
  SectionKicker,
} from "@/components/ui/MotionPrimitives";
import { ConsultationSection } from "@/components/sections/ConsultationSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Smart Technologies | Telecom, Power & Manpower Contractor Jeddah",
  description:
    "Learn about Smart Technologies in Jeddah, Saudi Arabia — our mission, vision, values, and leadership-backed delivery across telecom, power works, and manpower.",
  path: "/about",
  keywords: [
    "About Smart Technologies Jeddah",
    "Smart Vision company profile Saudi Arabia",
    "Civil maintenance and contracting company Jeddah",
    "Infrastructure contractor Mishrifah Jeddah",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="COMPANY PROFILE / JEDDAH, SAUDI ARABIA"
        index="01"
        titlePrefix="Built on sustainable quality,"
        titleItalic="dependability"
        titleSuffix="& ownership."
        description={companyOverview.lead}
        currentPath="/about"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        stats={[
          { value: "3", label: "Integrated core service lines" },
          { value: "12", label: "Staffed Saudi industry sectors" },
          { value: "23+", label: "Named telecom & enterprise alliances" },
          { value: "Jeddah", label: "Mishrifah District headquarters" },
        ]}
      />

      {/* Section / 01 — Mission & Vision High-Contrast Split */}
      <section
        aria-labelledby="purpose-heading"
        className="bg-white text-[#021622] py-20 md:py-28 border-b border-[#cfdce3]"
      >
        <div className="sv-container">
          <Reveal>
            <SectionKicker label="PURPOSE & DIRECTION" index="01" light />
            <h2
              id="purpose-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.6vw,64px)] text-[#003751]"
            >
              Clear purpose across{" "}
              <em className="font-normal italic text-[#42885d]">
                civil, maintenance
              </em>{" "}
              &amp; technology contracting.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] md:grid-cols-2">
            {/* Our Mission */}
            <Reveal className="bg-[#f2f6f8] p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="sv-eyebrow text-[#42885d]">01 / OUR MISSION</div>
                <h3 className="mt-4 font-display text-[28px] font-bold tracking-[-0.03em] text-[#003751]">
                  {companyOverview.mission.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.85] text-[#354f5b]">
                  {companyOverview.mission.body}
                </p>
              </div>
              <div className="mt-8 border-t border-[#cfdce3] pt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#003751]">
                Clients · Partners · Suppliers
              </div>
            </Reveal>

            {/* Our Vision */}
            <Reveal
              delay={0.08}
              className="bg-[#003751] p-8 sm:p-12 text-white flex flex-col justify-between"
            >
              <div>
                <div className="sv-eyebrow text-[#66c289]">02 / OUR VISION</div>
                <h3 className="mt-4 font-display text-[28px] font-bold tracking-[-0.03em] text-white">
                  {companyOverview.vision.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.85] text-[#d0e2ec]">
                  {companyOverview.vision.body}
                </p>
              </div>
              <div className="mt-8 border-t border-white/20 pt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9fd3b3]">
                Civil · Maintenance · Contracting · Workforce Development
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section / 02 — How We Work */}
      <section
        aria-labelledby="execution-model-heading"
        className="bg-[#021622] py-20 md:py-28 border-b border-[#194760]"
      >
        <div className="sv-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionKicker label="HOW WE WORK" index="02" />
              <h2
                id="execution-model-heading"
                className="mt-4 sv-heading-lg text-[clamp(34px,4.4vw,60px)] text-white"
              >
                Disciplined execution from{" "}
                <em className="font-normal italic text-[#9fd3b3]">
                  first study
                </em>{" "}
                to handover.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-[#a7c0cf]">
                Our engagement model keeps leadership directly involved while
                shaping technical and manpower resources around your specific
                operational reality.
              </p>
            </Reveal>

            <div className="lg:col-span-7 border-t border-[#194760]">
              {companyOverview.howWeWork.map((row, idx) => (
                <Reveal
                  key={row.title}
                  delay={idx * 0.07}
                  className="grid grid-cols-1 gap-4 border-b border-[#194760] py-8 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-[11px] font-bold text-[#66c289]">
                      {row.step}
                    </span>
                    <h3 className="font-display text-[22px] font-bold text-white">
                      {row.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-[15.5px] leading-[1.8] text-[#c2d7e4]">
                    {row.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section / 03 — Our Values */}
      <section
        aria-labelledby="values-heading"
        className="bg-[#031c2b] py-20 md:py-28"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker label="OUR VALUES" index="03" />
            <h2
              id="values-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.4vw,60px)] text-white"
            >
              Principles that govern{" "}
              <em className="font-normal italic text-[#9fd3b3]">
                every team
              </em>{" "}
              we deploy.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.85] text-[#bdd3e0]">
              {companyOverview.valuesRawStatement}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px bg-[#194760] border border-[#194760] sm:grid-cols-2 lg:grid-cols-3">
            {companyOverview.values.map((val, idx) => (
              <Reveal
                key={val.name}
                delay={idx * 0.05}
                className="bg-[#021622] p-8 transition-colors hover:bg-[#003751]"
              >
                <div className="font-mono text-[11px] font-bold text-[#66c289]">
                  0{idx + 1} / VALUE
                </div>
                <h3 className="mt-3 font-display text-[20px] font-bold text-white">
                  {val.name}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#a6bfce]">
                  {val.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section / 04 — Local SEO Jeddah HQ & Kingdom-Wide Presence */}
      <LocalCoverageSection sectionIndex="04" />

      <ConsultationSection sectionIndex="05" />
    </>
  );
}
