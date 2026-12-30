import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "HTML Sitemap | Smart Technologies Website Directory",
  description:
    "Complete human-readable HTML sitemap of all Smart Technologies pages, service lines, legal & E-E-A-T documentation, and XML/GEO endpoints.",
  path: "/html-sitemap",
});

const sitemapGroups = [
  {
    title: "01 / Core Corporate Pages",
    links: [
      { label: "Home — Executive Overview", href: "/" },
      { label: "About Us — Our Story, Mission, Vision & Values", href: "/about" },
      { label: "What We Do — Three Integrated Service Lines", href: "/services" },
      { label: "Partners & Enterprise Customers (23+ Orgs)", href: "/partners-customers" },
      { label: "Contact Us — Jeddah Office & RFQ Desk", href: "/contact" },
    ],
  },
  {
    title: "02 / Specialized Service Lines",
    links: [
      { label: "Telecom, Cloud, Managed IT & Call Centers", href: "/services/telecom-it" },
      { label: "Managed Network Services & Structured Cabling", href: "/services/telecom-it#managed-network" },
      { label: "Wireless Solutions, Fiber & Microwave PTP", href: "/services/telecom-it#wireless" },
      { label: "CCTV Surveillance & Access Control", href: "/services/telecom-it#cctv" },
      { label: "Solar World Systems & Installation Sites", href: "/services/energy-power#solar-solutions" },
      { label: "380 kV & 110 kV Substations & Power EPC", href: "/services/energy-power#power-infrastructure" },
      { label: "Manpower Supply — 12 Saudi Industry Sectors", href: "/services/manpower#sectors" },
      { label: "Technical Staff, Engineers & Role Tiers", href: "/services/manpower#roles" },
    ],
  },
  {
    title: "03 / Governance, Legal & Crawler Endpoints",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Editorial & Quality Policy", href: "/editorial-policy" },
      { label: "XML Sitemap (/sitemap.xml)", href: "/sitemap.xml" },
      { label: "Robots Directives (/robots.txt)", href: "/robots.txt" },
      { label: "AI Search Profile (/llms.txt)", href: "/llms.txt" },
    ],
  },
];

export default function HtmlSitemapPage() {
  return (
    <>
      <PageHero
        kicker="NAVIGATION DIRECTORY / HTML SITEMAP"
        titlePrefix="Complete Website"
        titleItalic="Directory"
        description="Structured overview of every corporate page, service practice area, governance document, and search index endpoint on Smart Technologies."
        currentPath="/html-sitemap"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "HTML Sitemap" },
        ]}
      />

      <section className="bg-white text-[#021622] py-16 md:py-24 border-b border-[#cfdce3]">
        <div className="sv-container">
          <SectionKicker label="ALL INDEXED ROUTES" light />

          <div className="mt-10 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] lg:grid-cols-3">
            {sitemapGroups.map((group) => (
              <div key={group.title} className="bg-[#f2f6f8] p-8">
                <h2 className="font-display text-[19px] font-extrabold text-[#003751]">
                  {group.title}
                </h2>
                <ul className="mt-6 divide-y divide-[#d4e0e6] border-t border-[#d4e0e6]">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between py-3.5 text-[14px] font-semibold text-[#003751] hover:text-[#42885d]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#42885d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

