import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sun, Zap } from "lucide-react";
import { energyPageData } from "@/data/profile";
import { energyFaqs } from "@/data/seoFaqs";
import { buildPageMetadata, buildServiceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Solar Energy & 380kV/110kV Power Contractor KSA | Substations & EPC Lines",
  description:
    "Solar World PV installations (on-grid, off-grid, hybrid, tower solar) and 380kV/110kV substation, transmission line, EPC cable & rural electrification works in KSA.",
  path: "/services/energy-power",
  ogImage: "/images/discipline-energy.jpg",
  keywords: [
    "380 kV and 110 kV substation contractor Saudi Arabia",
    "Solar energy installation company Jeddah KSA",
    "Power transmission line EPC contractor Saudi Arabia",
    "Off-grid telecom tower solar Saudi Arabia",
    "Tower painting and rural electrification KSA",
  ],
});

export default function EnergyPowerPage() {
  const energySchema = buildServiceSchema({
    name: "Solar Energy Systems & Medium/High-Voltage Power Infrastructure Works",
    serviceType: "Solar Photovoltaic & High-Voltage Electrical EPC Contracting",
    description: `${energyPageData.intro} ${energyPageData.solarPartnership}`,
    path: "/services/energy-power",
    offers: [
      ...energyPageData.solarSolutions,
      ...energyPageData.powerInfrastructureWorks.map(
        (w) => `${w.scope} — ${w.specification}`
      ),
    ],
  });

  return (
    <>
      <JsonLd data={energySchema} />

      <PageHero
        kicker="SERVICE LINE 02 / ENERGY & POWER INFRASTRUCTURE"
        index="02"
        titlePrefix="Solar systems &"
        titleItalic="high-voltage"
        titleSuffix="power works."
        description={energyPageData.intro}
        currentPath="/services/energy-power"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Energy & Power" },
        ]}
        backgroundImage="/images/discipline-energy.jpg"
        backgroundAlt="Utility-scale solar photovoltaic array and 380 kV high-voltage electrical substation in Saudi Arabia"
        stats={[
          { value: "Solar World", label: "Official solar solutions partnership" },
          { value: "380 kV", label: "& 110 kV substation installations" },
          { value: "EPC", label: "Overhead lines & underground cables" },
          { value: "7 Scopes", label: "End-to-end T&D power works" },
        ]}
      />

      {/* PART 01 — Solar Solutions & Where We Install (PDF Page 6 Top) */}
      <section
        id="solar-solutions"
        aria-labelledby="solar-solutions-heading"
        className="scroll-mt-28 bg-white text-[#021622] py-20 md:py-28 border-b border-[#cfdce3]"
      >
        <div className="sv-container">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <SectionKicker
                label="SOLAR SOLUTIONS / SOLAR WORLD PARTNERSHIP"
                index="01"
                light
              />
              <h2
                id="solar-solutions-heading"
                className="mt-4 sv-heading-lg text-[clamp(34px,4.5vw,64px)] text-[#003751]"
              >
                Clean solar power for{" "}
                <em className="font-normal italic text-[#42885d]">
                  homes, industry
                </em>{" "}
                &amp; remote assets.
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 border border-[#42885d]/30 bg-[#f2f6f8] px-4 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.15em] text-[#003751]">
              <Sun className="h-4 w-4 text-[#42885d]" />
              <span>{energyPageData.solarPartnership}</span>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] lg:grid-cols-2">
            {/* Left: Solar Solutions */}
            <Reveal className="bg-[#f2f6f8] p-8 sm:p-12">
              <div className="sv-eyebrow text-[#42885d]">01 / SOLAR SOLUTIONS</div>
              <h3 className="mt-3 font-display text-[26px] font-bold text-[#003751]">
                Solar Energy Systems
              </h3>
              <p className="mt-2 text-[14.5px] text-[#425c68]">
                {energyPageData.solarPartnership}
              </p>

              <ul className="mt-8 divide-y divide-[#d4e0e6] border-t border-b border-[#d4e0e6]">
                {energyPageData.solarSolutions.map((sol) => (
                  <li
                    key={sol}
                    className="flex items-center gap-3.5 py-4 text-[15px] font-semibold text-[#003751]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#42885d] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Right: Where We Install */}
            <Reveal
              delay={0.08}
              className="bg-[#003751] p-8 sm:p-12 text-white"
            >
              <div id="installation-sites" className="scroll-mt-32">
                <div className="sv-eyebrow text-[#66c289]">
                  02 / WHERE WE INSTALL
                </div>
                <h3 className="mt-3 font-display text-[26px] font-bold text-white">
                  Site &amp; Structure Configurations
                </h3>
                <p className="mt-2 text-[14.5px] text-[#bfd5e2]">
                  {energyPageData.installationSitesIntro}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {energyPageData.installationSites.map((site, i) => (
                    <div
                      key={site}
                      className="border border-white/15 bg-[#022436] p-4 flex items-center justify-between"
                    >
                      <span className="font-display text-[15px] font-semibold text-white">
                        {site}
                      </span>
                      <span className="font-mono text-[11px] text-[#66c289]">
                        0{i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PART 02 — Power Infrastructure Works */}
      <section
        id="power-infrastructure"
        aria-labelledby="power-works-heading"
        className="scroll-mt-28 bg-[#021622] py-20 md:py-28 border-b border-[#194760]"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker
              label="MEDIUM & HIGH VOLTAGE / POWER INFRASTRUCTURE WORKS"
              index="02"
            />
            <h2
              id="power-works-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.5vw,64px)] text-white"
            >
              Substations, transmission lines{" "}
              <em className="font-normal italic text-[#9fd3b3]">
                &amp; grid works.
              </em>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.85] text-[#b9cfdd]">
              Full electrical, civil, maintenance, and EPC capabilities across
              generation, transmission, and distribution infrastructure in Saudi
              Arabia.
            </p>
          </Reveal>

          {/* Architectural Specification Schedule Table */}
          <div className="mt-14 border-t border-[#194760]">
            {energyPageData.powerInfrastructureWorks.map((work, idx) => (
              <Reveal
                key={work.scope}
                delay={idx * 0.05}
                className="group grid grid-cols-1 gap-4 border-b border-[#194760] py-7 transition-colors hover:bg-[#031f30] sm:grid-cols-12 sm:items-center sm:px-4"
              >
                <div className="sm:col-span-5 flex items-center gap-4">
                  <span className="font-mono text-[11px] font-bold text-[#66c289]">
                    {work.code}
                  </span>
                  <h3 className="font-display text-[20px] font-bold text-white">
                    {work.scope}
                  </h3>
                </div>

                <div className="sm:col-span-5 text-[15px] text-[#c7dce8]">
                  {work.specification}
                </div>

                <div className="sm:col-span-2 sm:text-right">
                  <span className="inline-flex items-center gap-1.5 border border-[#1d5470] bg-[#003751]/55 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9fd3b3]">
                    <Zap className="h-3 w-3 text-[#66c289]" />
                    {work.tag}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-[#194760] bg-[#031c2b] p-7">
            <div className="text-[14px] text-[#c6dbe7]">
              Require construction managers, electrical engineers, or skilled
              crews for power projects?
            </div>
            <Link
              href="/services/manpower"
              className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#66c289] hover:text-white"
            >
              <span>Explore 03 / Manpower &amp; Project Staff</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        kicker="SOLAR & POWER INFRASTRUCTURE FAQ"
        index="03"
        headingPrefix="Specifications on"
        headingItalic="solar & 380kV/110kV"
        faqs={energyFaqs}
        light
      />

      <ConsultationSection
        sectionIndex="04"
        defaultDiscipline="Energy & Power Infrastructure"
      />
    </>
  );
}
