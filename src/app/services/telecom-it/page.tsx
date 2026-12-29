import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { telecomPageData } from "@/data/profile";
import { telecomFaqs } from "@/data/seoFaqs";
import { buildPageMetadata, buildServiceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Telecom & IT Services Jeddah | Structured Cabling, CCTV, Cloud & Managed IT KSA",
  description:
    "Managed network services, structured cabling, fiber & microwave PTP wireless, 24/7 CCTV, cloud migration, managed IT & call center consultancy in Saudi Arabia.",
  path: "/services/telecom-it",
  ogImage: "/images/discipline-telecom.jpg",
  keywords: [
    "Structured cabling contractor Jeddah",
    "Managed network and IT services Saudi Arabia",
    "Microwave PTP and fiber optic installation KSA",
    "CCTV surveillance and access control Jeddah",
    "Cloud migration and call center consultancy KSA",
  ],
});

export default function TelecomItPage() {
  const allCapabilities = [
    ...telecomPageData.networkServices.flatMap((s) => s.capabilities),
    ...telecomPageData.itCloudServices.flatMap((s) => s.capabilities),
  ];

  const telecomSchema = buildServiceSchema({
    name: "Telecom, Cloud, Managed IT & Call Center Services",
    serviceType: "Telecommunications & Enterprise IT Contracting",
    description: `${telecomPageData.networkIntro} ${telecomPageData.systemsIntro}`,
    path: "/services/telecom-it",
    offers: allCapabilities,
  });

  return (
    <>
      <JsonLd data={telecomSchema} />

      <PageHero
        kicker="SERVICE LINE 01 / TELECOM, CLOUD & IT"
        index="01"
        titlePrefix="Networks, wireless &"
        titleItalic="enterprise IT"
        titleSuffix="operated by one team."
        description={`${telecomPageData.networkIntro} ${telecomPageData.systemsIntro}`}
        currentPath="/services/telecom-it"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Telecom & IT Services" },
        ]}
        backgroundImage="/images/discipline-telecom.jpg"
        backgroundAlt="Network engineer inspecting structured fiber optic cabling and enterprise switching racks in Saudi Arabia"
        stats={[
          { value: "Wired & PTP", label: "Structured cabling to microwave links" },
          { value: "24/7", label: "CCTV monitoring, cloud & access integration" },
          { value: "Cloud", label: "Design, migration & cloud security" },
          { value: "IT & CX", label: "Managed IT & call center consultancy" },
        ]}
      />

      {/* Quick Anchor Jump Bar */}
      <nav
        aria-label="Telecom and IT Practice Areas"
        className="border-b border-[#194760] bg-[#031c2b]"
      >
        <div className="sv-container flex flex-wrap items-center gap-x-8 gap-y-3 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9ab4c4]">
          <span className="text-[#66c289]">Practice Areas:</span>
          {[
            ...telecomPageData.networkServices,
            ...telecomPageData.itCloudServices,
          ].map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="transition-colors hover:text-white"
            >
              {sec.index} / {sec.title}
            </a>
          ))}
        </div>
      </nav>

      {/* PART A — Network, Wireless & CCTV Infrastructure (PDF Page 4) */}
      <section
        aria-labelledby="telecom-connectivity-heading"
        className="bg-[#021622] py-20 md:py-28 border-b border-[#194760]"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker label="PART A / SITE & NETWORK FOUNDATION" index="01" />
            <h2
              id="telecom-connectivity-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.5vw,64px)] text-white"
            >
              Telecom{" "}
              <em className="font-normal italic text-[#9fd3b3]">
                connectivity
              </em>{" "}
              &amp; site security.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.85] text-[#b9cfdd]">
              {telecomPageData.networkIntro}
            </p>
          </Reveal>

          <div className="mt-14 border-t border-[#194760]">
            {telecomPageData.networkServices.map((srv, idx) => (
              <Reveal
                key={srv.id}
                delay={idx * 0.07}
                className="border-b border-[#194760] py-12"
              >
                <article
                  id={srv.id}
                  className="scroll-mt-32 grid grid-cols-1 gap-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5 space-y-3">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#66c289]">
                      {srv.index} / TELECOM INFRASTRUCTURE
                    </div>
                    <h3 className="font-display text-[28px] font-bold tracking-[-0.03em] text-white">
                      {srv.title}
                    </h3>
                    <p className="text-[15px] leading-[1.8] text-[#a7c0cf]">
                      {srv.summary}
                    </p>
                  </div>

                  <ul className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {srv.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-3 border border-[#194760] bg-[#031c2b] p-5 transition-colors hover:border-[#42885d]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#42885d] text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[14.5px] font-medium text-[#eaf3f8]">
                          {cap}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART B — Cloud, Managed IT & Call Centers (PDF Page 5) */}
      <section
        aria-labelledby="cloud-it-heading"
        className="bg-white text-[#021622] py-20 md:py-28 border-b border-[#cfdce3]"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker
              label="PART B / CLOUD, IT & CALL CENTERS"
              index="02"
              light
            />
            <h2
              id="cloud-it-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.5vw,64px)] text-[#003751]"
            >
              The systems above the network,{" "}
              <em className="font-normal italic text-[#42885d]">
                planned, moved
              </em>{" "}
              &amp; supported.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.85] text-[#425c68]">
              {telecomPageData.systemsIntro}
            </p>
          </Reveal>

          <div className="mt-14 border-t border-[#cfdce3]">
            {telecomPageData.itCloudServices.map((srv, idx) => (
              <Reveal
                key={srv.id}
                delay={idx * 0.07}
                className="border-b border-[#cfdce3] py-12"
              >
                <article
                  id={srv.id}
                  className="scroll-mt-32 grid grid-cols-1 gap-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5 space-y-3">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#42885d]">
                      {srv.index} / ENTERPRISE SYSTEMS
                    </div>
                    <h3 className="font-display text-[28px] font-bold tracking-[-0.03em] text-[#003751]">
                      {srv.title}
                    </h3>
                    <p className="text-[15px] leading-[1.8] text-[#425c68]">
                      {srv.summary}
                    </p>
                  </div>

                  <ul className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {srv.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-3 border border-[#cfdce3] bg-[#f2f6f8] p-5 transition-colors hover:border-[#003751]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#003751] text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[14.5px] font-semibold text-[#003751]">
                          {cap}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Sibling Discipline Cross-Navigation */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-[#cfdce3] bg-[#f2f6f8] p-7">
            <div className="text-[14px] font-semibold text-[#003751]">
              Need off-grid solar power or technical personnel for your telecom
              sites?
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services/energy-power"
                className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#42885d] hover:text-[#003751]"
              >
                <span>02 / Energy &amp; Power</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services/manpower"
                className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#003751] hover:text-[#42885d]"
              >
                <span>03 / Technical Manpower</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        kicker="TELECOM, CLOUD & IT FAQ"
        index="03"
        headingPrefix="Technical answers on"
        headingItalic="networks, CCTV & cloud"
        faqs={telecomFaqs}
      />

      <ConsultationSection
        sectionIndex="04"
        defaultDiscipline="Telecom & IT Services"
      />
    </>
  );
}
