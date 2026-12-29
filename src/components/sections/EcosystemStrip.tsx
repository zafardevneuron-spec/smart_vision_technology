import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ecosystemData } from "@/data/profile";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

export function EcosystemStrip() {
  const featuredCustomers = ecosystemData.customers.slice(0, 6);
  const featuredPartners = ecosystemData.partners.slice(0, 6);

  return (
    <section className="border-t border-[#194760] bg-[#031c2b] py-20 md:py-28">
      <div className="sv-container">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionKicker label="PARTNERS & ENTERPRISE CUSTOMERS" index="04" />
            <h2 className="mt-4 sv-heading-lg text-[clamp(34px,4.5vw,64px)] text-white">
              Trusted across Saudi{" "}
              <em className="font-normal italic text-[#9fd3b3]">
                telecom, construction
              </em>{" "}
              &amp; enterprise.
            </h2>
          </div>

          <Link
            href="/partners-customers"
            className="group inline-flex items-center gap-2 border-b border-[#66c289] pb-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#66c289]"
          >
            <span>View All 23 Organizations</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>

        {/* Crisp Pure-White Enterprise Tiles (SAICOMM Partner Tile Contrast) */}
        <div className="mt-14 space-y-10">
          <div>
            <div className="mb-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-[#8ab0c4]">
              <span>Selected Enterprise Customers</span>
              <span>KSA Mega-Projects, EPC, Pharma &amp; Hospitality</span>
            </div>
            <div className="grid grid-cols-2 gap-px bg-[#cfdce3] sm:grid-cols-3 lg:grid-cols-6 border border-[#cfdce3]">
              {featuredCustomers.map((org) => (
                <div
                  key={org.name}
                  className="group flex flex-col justify-between bg-white p-5 sm:p-6 transition-colors hover:bg-[#f2f6f8]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-block border border-[#003751]/15 bg-[#003751]/5 px-2 py-0.5 font-mono text-[10px] font-bold text-[#003751]">
                      {org.monogram}
                    </span>
                    <span className="h-1.5 w-1.5 bg-[#42885d]" />
                  </div>
                  <div className="mt-6">
                    <div className="font-display text-[16px] font-extrabold tracking-[-0.02em] text-[#003751]">
                      {org.name}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-[#425c68]">
                      {org.sector}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-[#8ab0c4]">
              <span>Technology &amp; Carrier Partners</span>
              <span>Telecom Operators, Networking &amp; Digital Alliances</span>
            </div>
            <div className="grid grid-cols-2 gap-px bg-[#194760] sm:grid-cols-3 lg:grid-cols-6 border border-[#194760]">
              {featuredPartners.map((org) => (
                <div
                  key={org.name}
                  className="flex flex-col justify-between bg-[#021622] p-5 sm:p-6 transition-colors hover:bg-[#003751]"
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#66c289]">
                    PARTNER / {org.monogram}
                  </span>
                  <div className="mt-5">
                    <div className="font-display text-[17px] font-bold text-white">
                      {org.name}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-[#94b1c2]">
                      {org.sector}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

