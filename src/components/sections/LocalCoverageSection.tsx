import React from "react";
import Link from "next/link";
import { ArrowUpRight, Building2, CheckCircle2, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

const ksaRegions = [
  {
    code: "HQ / WEST",
    region: "Jeddah, Makkah & Western KSA",
    hubNote: "Mishrifah District HQ · Rapid Site Dispatch",
    focus:
      "Commercial structured cabling, managed IT, CCTV & access control, hospitality & retail staffing, and commercial solar installations.",
  },
  {
    code: "GIGA / NW",
    region: "NEOM, Tabuk & Red Sea Corridor",
    hubNote: "Giga-Project Infrastructure & Workforce",
    focus:
      "Microwave PTP connectivity, off-grid telecom tower & road-camera solar, EPC civil/electrical works, and site engineers & supervisors.",
  },
  {
    code: "CENTRAL",
    region: "Riyadh & Central Province",
    hubNote: "Enterprise Cloud, NOC & Contracting",
    focus:
      "Enterprise network operations, cloud migration, call center consultancy, construction managers, and high-voltage power works.",
  },
  {
    code: "EAST & SOUTH",
    region: "Dammam, Industrial Cities & Rural Grid",
    hubNote: "380 kV / 110 kV Power & Industrial Staffing",
    focus:
      "380 kV & 110 kV substation works, overhead & underground EPC cables, power plant maintenance, tower painting, and rural electrification.",
  },
];

/**
 * Combines Local SEO geographic entity coverage across Saudi Arabia with verifiable
 * E-E-A-T trust signals (physical <address>, named tier-1 alliances, leadership ownership)
 * and direct Click-to-Call conversion hooks.
 */
export function LocalCoverageSection({ sectionIndex = "05" }: { sectionIndex?: string }) {
  return (
    <section
      aria-labelledby="ksa-coverage-heading"
      className="border-t border-[#cfdce3] bg-white py-20 md:py-28 text-[#021622]"
    >
      <div className="sv-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionKicker
              label="LOCAL PRESENCE & KINGDOM-WIDE DELIVERY"
              index={sectionIndex}
              light
            />
            <h2
              id="ksa-coverage-heading"
              className="mt-4 sv-heading-lg text-[clamp(34px,4.6vw,64px)] text-[#003751]"
            >
              Headquartered in{" "}
              <em className="font-normal italic text-[#42885d]">Jeddah.</em>{" "}
              Mobilized across Saudi Arabia.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <address className="not-italic border-l-2 border-[#42885d] bg-[#f2f6f8] p-5 text-[13.5px] leading-relaxed text-[#354f5b]">
              <div className="flex items-center gap-2 font-display text-[15px] font-extrabold text-[#003751]">
                <MapPin className="h-4 w-4 text-[#42885d]" />
                <span>Verified Jeddah Headquarters (NAP)</span>
              </div>
              <div className="mt-1.5">{siteConfig.contact.officeFull}</div>
              <div className="mt-2 flex flex-wrap items-center gap-4 font-bold text-[#003751]">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="hover:text-[#42885d]"
                >
                  {siteConfig.contact.phone}
                </a>
                <span>·</span>
                <a
                  href={siteConfig.contact.emailHref}
                  className="hover:text-[#42885d]"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </address>
          </Reveal>
        </div>

        {/* 4-Region Saudi Deployment Grid (Local SEO Semantic Signals) */}
        <div className="mt-14 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] sm:grid-cols-2 lg:grid-cols-4">
          {ksaRegions.map((reg, idx) => (
            <Reveal
              key={reg.code}
              delay={idx * 0.05}
              className="flex flex-col justify-between bg-[#f2f6f8] p-7 transition-colors hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-[#42885d]">
                    {reg.code}
                  </span>
                  <Building2 className="h-4 w-4 text-[#003751]/50" />
                </div>
                <h3 className="mt-4 font-display text-[19px] font-extrabold text-[#003751]">
                  {reg.region}
                </h3>
                <div className="mt-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#42885d]">
                  {reg.hubNote}
                </div>
                <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#425c68]">
                  {reg.focus}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* E-E-A-T Verification & Instant Call Strip */}
        <Reveal className="mt-10 grid grid-cols-1 gap-6 border border-[#003751] bg-[#003751] p-7 sm:p-9 text-white lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="sv-eyebrow text-[#66c289]">
              VERIFIED CONTRACTING CREDENTIALS (E-E-A-T)
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-[13.5px] text-[#dcebf3]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66c289]" />
                <span>Proven on NEOM, L&amp;T &amp; Al Bawani scopes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66c289]" />
                <span>stc, Mobily, Cisco &amp; Solar World alliances</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66c289]" />
                <span>Direct leadership ownership on every site</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex h-12 items-center gap-2.5 bg-[#42885d] px-6 text-[12px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#35724c]"
            >
              <Phone className="h-4 w-4" />
              <span>Call {siteConfig.contact.phone}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 border border-white/35 px-5 text-[12px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#003751]"
            >
              <span>Send RFQ</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

