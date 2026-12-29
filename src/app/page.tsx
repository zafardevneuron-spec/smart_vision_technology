import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Cpu, Network, Phone, ShieldCheck, Zap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { companyOverview, serviceDisciplines } from "@/data/profile";
import { homeFaqs } from "@/data/seoFaqs";
import { buildPageMetadata } from "@/lib/seo";
import {
  ArchButton,
  Reveal,
  SectionKicker,
} from "@/components/ui/MotionPrimitives";
import { DisciplineSplitSection } from "@/components/sections/DisciplineSplitSection";
import { EcosystemStrip } from "@/components/sections/EcosystemStrip";
import { LocalCoverageSection } from "@/components/sections/LocalCoverageSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Smart Technologies Jeddah | Telecom & IT, Solar & 380kV Power, Manpower KSA",
  description:
    "Jeddah-based contractor delivering Telecom & IT networks, Solar World & 380kV/110kV power works, and skilled manpower across Saudi Arabia. Call +966 54 664 6134.",
  path: "/",
  keywords: [
    "Telecom and IT services Jeddah Saudi Arabia",
    "Solar energy and 380kV substation contractor KSA",
    "Technical manpower supply company Jeddah",
    "Structured cabling CCTV cloud managed IT KSA",
    "EPC power transmission contractor Saudi Arabia",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* =====================================================================
          HERO SECTION — Full-Bleed Saudi Telecom/Power Dusk + Overlapping 3-Pillar Bar
      ===================================================================== */}
      <section aria-label="Executive Overview" className="relative bg-[#021622]">
        <div className="relative min-h-[700px] lg:min-h-[790px] flex items-center overflow-hidden">
          <Image
            src="/images/hero-infrastructure.jpg"
            alt="Smart Technologies Telecom Tower, Fiber Network and High-Voltage Power Infrastructure in Jeddah, Saudi Arabia"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(94deg, #021622 0%, rgba(0,55,81,0.93) 46%, rgba(2,22,34,0.44) 100%)",
            }}
          />

          <div className="relative z-10 sv-container pt-16 pb-28 lg:pt-20 lg:pb-36">
            <Reveal className="max-w-3xl">
              <SectionKicker label="SMART TECHNOLOGIES / JEDDAH, SAUDI ARABIA" />

              <h1 className="mt-6 sv-heading-xl text-[clamp(44px,6.6vw,96px)] text-white">
                Critical Infrastructure,{" "}
                <em className="font-normal italic text-[#9fd3b3]">
                  Engineered
                </em>{" "}
                for Saudi Arabia.
              </h1>

              <p className="mt-6 font-display text-[18px] sm:text-[21px] font-semibold text-[#f3f8fb] max-w-2xl">
                Telecom and IT solutions, Solar World &amp; 380 kV power works,
                and skilled technical manpower for businesses and projects
                across KSA.
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-[1.85] text-[#bed3e0]">
                From structured cabling, cloud migration, and microwave PTP
                links to 380 kV / 110 kV substations, solar installations, and
                12-sector engineering teams — delivered separately or integrated
                on one project.
              </p>

              {/* High-CTR Conversion Action Row (Explore + Direct Jeddah Phone Call) */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ArchButton href="/contact" variant="emerald">
                  Request Project Quote
                </ArchButton>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="group inline-flex h-[54px] items-center justify-between gap-4 border border-white/40 bg-[#021622]/45 backdrop-blur-md px-6 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-[#66c289]" />
                  <span>Call {siteConfig.contact.phone}</span>
                </a>
              </div>

              {/* Above-the-Fold E-E-A-T Client Proof Strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9eb9c9]">
                <span className="text-[#66c289]">Proven On Scopes With:</span>
                <span>NEOM</span>
                <span>·</span>
                <span>Larsen &amp; Toubro</span>
                <span>·</span>
                <span>Al Bawani</span>
                <span>·</span>
                <span>stc</span>
                <span>·</span>
                <span>Mobily</span>
                <span>·</span>
                <span>Cisco</span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Overlapping 3-Discipline Index Bar (SAICOMM Signature Hero Bridge) */}
        <div className="relative z-20 sv-container -mt-14 lg:-mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 shadow-[0_24px_64px_rgba(0,0,0,0.34)]">
            {serviceDisciplines.map((disc, idx) => {
              const isHighlighted = idx === 1;
              return (
                <Link
                  key={disc.id}
                  href={disc.href}
                  className={`group relative flex flex-col justify-between p-7 sm:p-8 transition-all duration-300 ${
                    isHighlighted
                      ? "bg-[#42885d] text-white md:-my-2.5 md:py-10 z-10 shadow-[0_18px_46px_rgba(66,136,93,0.35)]"
                      : "bg-white text-[#003751] border-b md:border-b-0 md:border-r border-[#d5e1e7] hover:bg-[#f2f6f8]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                        isHighlighted ? "text-white/90" : "text-[#42885d]"
                      }`}
                    >
                      {disc.index} / SERVICE LINE
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isHighlighted ? "text-white" : "text-[#003751]"
                      }`}
                    />
                  </div>

                  <div className="mt-5">
                    <h2
                      className={`font-display text-[20px] font-extrabold tracking-[-0.02em] ${
                        isHighlighted ? "text-white" : "text-[#003751]"
                      }`}
                    >
                      {disc.title}
                    </h2>
                    <p
                      className={`mt-2 text-[13px] leading-relaxed ${
                        isHighlighted ? "text-white/90" : "text-[#425c68]"
                      }`}
                    >
                      {disc.shortSummary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION / 01 — THE SMART TECHNOLOGIES ADVANTAGE (Asymmetric Split)
      ===================================================================== */}
      <section
        aria-labelledby="about-advantage-heading"
        className="sv-arch-grid bg-[#021622] pt-24 pb-20 md:pt-32 md:pb-28"
      >
        <div className="sv-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <SectionKicker label="ABOUT SMART TECHNOLOGIES" index="01" />
              <h2
                id="about-advantage-heading"
                className="sv-heading-lg text-[clamp(40px,5.4vw,76px)] text-white"
              >
                Built for Saudi{" "}
                <em className="font-normal italic text-[#9fd3b3]">
                  reliability
                </em>{" "}
                on every site.
              </h2>
              <div className="pt-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7997aa]">
                <span className="inline-block h-px w-8 bg-[#194760]" />
                <span>JEDDAH HEADQUARTERS · KINGDOM-WIDE DELIVERY</span>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="lg:col-span-6 lg:border-l lg:border-[#194760] lg:pl-14 space-y-6"
            >
              <div className="inline-flex items-center gap-2 border border-[#1d5470] bg-[#003751]/40 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#66c289]">
                <span>✦ INTEGRATED MULTI-DISCIPLINE CONTRACTING</span>
              </div>

              <p className="font-display text-[20px] leading-[1.55] font-medium text-white">
                {companyOverview.lead}
              </p>

              <p className="text-[15px] leading-[1.85] text-[#a7c0cf]">
                {companyOverview.mission.body} Our vision is to be the first
                choice of customers for civil, maintenance and contracting
                services, while continuing to develop our workforce.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 border-b border-[#66c289] pb-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#66c289]"
                >
                  <span>Discover Who We Are &amp; Our Values</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 border-b border-white/30 pb-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#b9d0de] transition-colors hover:border-white hover:text-white"
                >
                  <span>Compare All 3 Service Lines</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* 4-Column Architectural Capability Pillar Bar */}
          <Reveal
            delay={0.15}
            className="mt-20 grid grid-cols-1 gap-8 border-t border-[#194760] pt-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                num: "01",
                icon: Network,
                title: "End-to-End Connectivity",
                desc: "Structured cabling, fiber optic, microwave PTP links, CCTV, cloud, and managed IT.",
              },
              {
                num: "02",
                icon: Zap,
                title: "Solar & High-Voltage Works",
                desc: "Solar World PV deployments alongside 380 kV & 110 kV substation and EPC line works.",
              },
              {
                num: "03",
                icon: Cpu,
                title: "12-Sector Technical Staffing",
                desc: "Construction managers, engineers, supervisors, and skilled labor ready for mobilization.",
              },
              {
                num: "04",
                icon: ShieldCheck,
                title: "Leadership Ownership",
                desc: "Senior leadership backs every project while dedicated site teams own the final outcome.",
              },
            ].map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  className={`${
                    i > 0 ? "lg:border-l lg:border-[#194760] lg:pl-8" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#66c289]">
                      {pillar.num} / CAPABILITY
                    </span>
                    <Icon className="h-4 w-4 text-[#7997aa]" />
                  </div>
                  <h3 className="mt-4 font-display text-[18px] font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#9ab4c4]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECTION / 02 — THREE SERVICE LINES (50/50 Full-Bleed Checkerboard)
      ===================================================================== */}
      <DisciplineSplitSection sectionIndex="02" />

      {/* =====================================================================
          SECTION / 03 — HOW WE WORK (Architectural Process Timeline)
      ===================================================================== */}
      <section
        aria-labelledby="how-we-work-heading"
        className="border-t border-[#194760] py-24 md:py-32"
        style={{
          background:
            "radial-gradient(circle at 18% 25%, rgba(0, 55, 81, 0.72) 0%, #021622 68%)",
        }}
      >
        <div className="sv-container">
          <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionKicker label="THE DELIVERY APPROACH" index="03" />
              <h2
                id="how-we-work-heading"
                className="mt-5 sv-heading-lg text-[clamp(38px,5.2vw,74px)] text-white"
              >
                Not generic contracting.{" "}
                <em className="font-normal italic text-[#9fd3b3]">
                  A tailored way
                </em>{" "}
                forward.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15.5px] leading-[1.85] text-[#b9cfdd]">
                Every engagement begins with clarity around your operational
                environment, backed directly by leadership and shaped around your
                exact project or business scope.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-0 border-t border-[#194760] md:grid-cols-3">
            {companyOverview.howWeWork.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.08}
                className={`py-10 ${
                  idx > 0
                    ? "border-t md:border-t-0 md:border-l border-[#194760] md:pl-10"
                    : "md:pr-10"
                } ${idx === 1 ? "md:pr-10" : ""}`}
              >
                <div className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#66c289]">
                  STEP {item.step}
                </div>
                <h3 className="mt-4 font-display text-[28px] font-bold tracking-[-0.03em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.85] text-[#a9c1d0]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION / 04 — PARTNERS & CUSTOMERS (High-Contrast Tiles)
      ===================================================================== */}
      <EcosystemStrip />

      {/* =====================================================================
          SECTION / 05 — LOCAL SEO COVERAGE & E-E-A-T CREDENTIALS
      ===================================================================== */}
      <LocalCoverageSection sectionIndex="05" />

      {/* =====================================================================
          SECTION / 06 — SEMANTIC & GEO FAQ ACCORDION (+ FAQPage JSON-LD)
      ===================================================================== */}
      <FaqSection index="06" faqs={homeFaqs} />

      {/* =====================================================================
          SECTION / 07 — CONSULTATION & JEDDAH RFQ SPLIT
      ===================================================================== */}
      <ConsultationSection sectionIndex="07" />
    </>
  );
}
