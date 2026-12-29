import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/config/site";
import { ecosystemData } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Partners & Customers | NEOM, stc, Mobily, Cisco, L&T & Saudi Enterprises",
  description:
    "Organizations working with Smart Technologies across Saudi Arabia — including NEOM, Larsen & Toubro, Al Bawani, BinDawood, stc, Mobily, GO Telecom & Cisco.",
  path: "/partners-customers",
  keywords: [
    "Smart Technologies partners and customers KSA",
    "NEOM telecom and manpower contractor",
    "stc Mobily Cisco technology partner Saudi Arabia",
  ],
});

export default function PartnersCustomersPage() {
  const ecosystemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Smart Technologies Partners and Enterprise Customers in Saudi Arabia",
    url: `${siteConfig.siteUrl}/partners-customers`,
    itemListElement: [
      ...ecosystemData.customers,
      ...ecosystemData.partners,
      { name: "Solar World", sector: "Solar Solutions Strategic Partner" },
    ].map((org, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Organization",
        name: org.name,
        description: org.sector,
      },
    })),
  };

  return (
    <>
      <JsonLd data={ecosystemListSchema} />

      <PageHero
        kicker="ECOSYSTEM / PARTNERS & CUSTOMERS"
        index="01"
        titlePrefix="Trusted by industry"
        titleItalic="leaders"
        titleSuffix="across Saudi Arabia."
        description={ecosystemData.intro}
        currentPath="/partners-customers"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Partners & Customers" },
        ]}
        stats={[
          { value: "11+", label: "Telecom, solar & tech alliance partners" },
          { value: "12", label: "Major enterprise & mega-project customers" },
          { value: "5+", label: "Core industries across KSA" },
          { value: "Jeddah", label: "Regional operations hub" },
        ]}
      />

      {/* Section 01 — Our Enterprise Customers */}
      <section
        aria-labelledby="customers-heading"
        className="bg-white text-[#021622] py-20 md:py-28 border-b border-[#cfdce3]"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker label="OUR CUSTOMERS" index="01" light />
            <h2
              id="customers-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.5vw,64px)] text-[#003751]"
            >
              Delivering for{" "}
              <em className="font-normal italic text-[#42885d]">
                giga-projects, EPC
              </em>{" "}
              &amp; leading Saudi enterprises.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.85] text-[#425c68]">
              From national development initiatives and heavy civil contractors
              to pharmaceutical leaders, retail chains, and international
              hospitality brands.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] sm:grid-cols-2 lg:grid-cols-3">
            {ecosystemData.customers.map((cust, idx) => (
              <Reveal
                key={cust.name}
                delay={(idx % 3) * 0.06}
                className="group flex flex-col justify-between bg-[#f2f6f8] p-8 transition-colors hover:bg-[#003751]"
              >
                <div className="flex items-center justify-between">
                  <span className="border border-[#003751]/20 bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#003751]">
                    {cust.monogram}
                  </span>
                  <span className="font-mono text-[11px] text-[#42885d] group-hover:text-[#66c289]">
                    CUSTOMER / {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-[21px] font-extrabold tracking-[-0.02em] text-[#003751] group-hover:text-white">
                    {cust.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#425c68] group-hover:text-[#c4d8e4]">
                    {cust.sector}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02 — Our Partners */}
      <section
        aria-labelledby="partners-heading"
        className="bg-[#021622] py-20 md:py-28 border-b border-[#194760]"
      >
        <div className="sv-container">
          <Reveal className="max-w-3xl">
            <SectionKicker label="OUR PARTNERS" index="02" />
            <h2
              id="partners-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.5vw,64px)] text-white"
            >
              Carrier, networking &amp;{" "}
              <em className="font-normal italic text-[#9fd3b3]">
                technology alliances.
              </em>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.85] text-[#b8cedc]">
              Collaborating with major Saudi telecom operators, global hardware
              vendors, and regional digital specialists — alongside Solar World
              for photovoltaic deployments.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px bg-[#194760] border border-[#194760] sm:grid-cols-2 lg:grid-cols-3">
            {ecosystemData.partners.map((partner, idx) => (
              <Reveal
                key={partner.name}
                delay={(idx % 3) * 0.06}
                className="flex flex-col justify-between bg-[#031c2b] p-8 transition-colors hover:bg-[#003751]"
              >
                <div className="flex items-center justify-between">
                  <span className="border border-[#1f5673] bg-[#021622] px-2.5 py-1 font-mono text-[11px] font-bold text-[#66c289]">
                    {partner.monogram}
                  </span>
                  <span className="font-mono text-[11px] text-[#7997aa]">
                    PARTNER / {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-[22px] font-bold text-white">
                    {partner.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#9eb8c8]">
                    {partner.sector}
                  </p>
                </div>
              </Reveal>
            ))}

            {/* Solar World Energy Partnership Card */}
            <Reveal
              delay={0.12}
              className="flex flex-col justify-between bg-[#42885d] p-8 text-white"
            >
              <div className="flex items-center justify-between">
                <span className="border border-white/30 bg-black/15 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                  SW
                </span>
                <span className="font-mono text-[11px] text-white/90">
                  SOLAR ALLIANCE
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-display text-[22px] font-bold text-white">
                  Solar World
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/90">
                  Strategic partner for on-grid, off-grid &amp; hybrid solar
                  solutions
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ConsultationSection sectionIndex="03" />
    </>
  );
}
