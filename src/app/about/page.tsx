import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { companyOverview, ecosystemData, serviceDisciplines } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { LocalCoverageSection } from "@/components/sections/LocalCoverageSection";
import {
  Reveal,
  SectionKicker,
} from "@/components/ui/MotionPrimitives";
import { ConsultationSection } from "@/components/sections/ConsultationSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Who We Are, Our Story & Values | Smart Technologies Jeddah",
  description:
    "Discover Who We Are, Our Story, and What We Do at Smart Technologies (A Smart Vision / smaartvision.com company) in Mishrifah District, Jeddah, Saudi Arabia.",
  path: "/about",
  keywords: [
    "About Smart Technologies Jeddah",
    "Smart Vision company profile Saudi Arabia",
    "Who we are Smart Technologies KSA",
    "Civil maintenance and contracting company Jeddah",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="ABOUT US / JEDDAH, SAUDI ARABIA"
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

      {/* Section / 01 — Who We Are, Our Story & Engineering Team Photo */}
      <section
        aria-labelledby="who-we-are-heading"
        className="bg-white text-[#021622] py-20 md:py-28 border-b border-[#cfdce3]"
      >
        <div className="sv-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <SectionKicker label="WHO WE ARE & OUR STORY" index="01" light />
              <h2
                id="who-we-are-heading"
                className="sv-heading-lg text-[clamp(34px,4.4vw,58px)] text-[#003751]"
              >
                Who We Are —{" "}
                <em className="font-normal italic text-[#42885d]">
                  Our Story
                </em>{" "}
                in Saudi Contracting.
              </h2>
              <p className="text-[16px] leading-[1.85] text-[#354f5b]">
                <strong>Smart Technologies</strong> (operating under parent
                enterprise{" "}
                <a
                  href="https://smaartvision.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#003751] underline underline-offset-4 hover:text-[#42885d]"
                >
                  Smart Vision — smaartvision.com
                </a>
                ) was established to bridge a critical gap in Saudi Arabia’s
                project execution landscape: bringing telecom &amp; IT
                engineering, medium/high-voltage power &amp; solar works, and
                dependable technical manpower under one accountable roof in
                Jeddah.
              </p>
              <p className="text-[15.5px] leading-[1.85] text-[#425c68]">
                {companyOverview.lead} From single-site commercial fit-outs in
                Jeddah to major multi-discipline deployments alongside NEOM,
                Larsen &amp; Toubro, and Al Bawani, our leadership backs every
                project from initial discovery through final commissioning.
              </p>

              {/* Trusted Source & Quality Assurance Statement */}
              <div className="border-l-4 border-[#42885d] bg-[#f2f6f8] p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#42885d]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Trusted Source &amp; Engineering Accountability</span>
                </div>
                <p className="text-[13.5px] leading-relaxed text-[#354f5b]">
                  Every technical capability and client alliance published on
                  this site reflects verified operations overseen by our Jeddah
                  headquarters.{" "}
                  <Link
                    href="/editorial-policy"
                    className="font-bold text-[#003751] underline"
                  >
                    Read our Editorial &amp; Quality Policy
                  </Link>
                  .
                </p>
              </div>
            </Reveal>

            {/* Engineering & Site Leadership Team Photo */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#cfdce3] bg-[#021622]">
                <Image
                  src="/images/discipline-manpower.jpg"
                  alt="Smart Technologies project engineers and construction supervisors reviewing site schematics in Saudi Arabia"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute bottom-0 inset-x-0 bg-[#021622]/85 px-6 py-4 text-[12px] text-[#dcebf3] flex items-center justify-between border-t border-white/15">
                  <span className="font-semibold">
                    Site Engineering &amp; Project Supervision Team — KSA
                  </span>
                  <span className="font-mono text-[#66c289]">JEDDAH HQ</span>
                </div>
              </div>

              {/* Mailing Address & Direct Verification */}
              <address className="not-italic mt-4 border border-[#cfdce3] bg-[#f2f6f8] p-5 text-[13.5px] text-[#354f5b] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-display font-extrabold text-[#003751]">
                    Official Mailing Address
                  </div>
                  <div className="mt-0.5">{siteConfig.contact.officeFull}</div>
                </div>
                <div className="shrink-0 font-bold text-[#003751]">
                  {siteConfig.contact.phone}
                </div>
              </address>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section / 02 — What We Do Summary + Mission & Vision */}
      <section
        aria-labelledby="what-we-do-about-heading"
        className="bg-[#f2f6f8] text-[#021622] py-20 md:py-28 border-b border-[#cfdce3]"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker label="WHAT WE DO / MISSION & VISION" index="02" light />
            <h2
              id="what-we-do-about-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.6vw,62px)] text-[#003751]"
            >
              What We Do across{" "}
              <em className="font-normal italic text-[#42885d]">
                civil, maintenance
              </em>{" "}
              &amp; technology contracting.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.85] text-[#425c68]">
              {companyOverview.serviceLinesNote}
            </p>
          </Reveal>

          {/* 3-Column What We Do Cards */}
          <div className="mt-12 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] md:grid-cols-3">
            {serviceDisciplines.map((d) => (
              <Link
                key={d.id}
                href={d.href}
                className="group bg-white p-8 flex flex-col justify-between transition-colors hover:bg-[#003751]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#42885d] group-hover:text-[#66c289]">
                      {d.index} / SERVICE LINE
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#003751] group-hover:text-white" />
                  </div>
                  <h3 className="mt-4 font-display text-[21px] font-bold text-[#003751] group-hover:text-white">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#425c68] group-hover:text-[#c7dce8]">
                    {d.shortSummary}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] md:grid-cols-2">
            {/* Our Mission */}
            <Reveal className="bg-white p-8 sm:p-12 flex flex-col justify-between">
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

      {/* Section / 03 — How We Work */}
      <section
        aria-labelledby="execution-model-heading"
        className="bg-[#021622] py-20 md:py-28 border-b border-[#194760]"
      >
        <div className="sv-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionKicker label="HOW WE WORK" index="03" />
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

      {/* Section / 04 — Our Values & Social Proof */}
      <section
        aria-labelledby="values-heading"
        className="bg-[#031c2b] py-20 md:py-28"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker label="OUR VALUES & TRACK RECORD" index="04" />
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

          {/* Social Proof Strip */}
          <div className="mt-12 border border-[#194760] bg-[#021622] p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#66c289]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Social Proof — Trusted By Saudi Industry Leaders</span>
              </div>
              <p className="text-[14px] text-[#c2d7e4]">
                Working alongside{" "}
                {ecosystemData.customers
                  .slice(0, 6)
                  .map((c) => c.name)
                  .join(", ")}{" "}
                and carrier/technology partners{" "}
                {ecosystemData.partners
                  .slice(0, 4)
                  .map((p) => p.name)
                  .join(", ")}
                .
              </p>
            </div>
            <Link
              href="/partners-customers"
              className="inline-flex items-center gap-2 shrink-0 border border-[#66c289] px-5 py-3 text-[11.5px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#42885d]"
            >
              <span>View All 23 Organizations</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <LocalCoverageSection sectionIndex="05" />

      <ConsultationSection sectionIndex="06" />
    </>
  );
}
