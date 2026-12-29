import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

interface PageHeroProps {
  kicker: string;
  index?: string;
  titlePrefix: string;
  titleItalic: string;
  titleSuffix?: string;
  description: string;
  currentPath: string;
  breadcrumbs: { label: string; href?: string }[];
  backgroundImage?: string;
  backgroundAlt?: string;
  stats?: { value: string; label: string }[];
}

export function PageHero({
  kicker,
  index,
  titlePrefix,
  titleItalic,
  titleSuffix,
  description,
  currentPath,
  breadcrumbs,
  backgroundImage,
  backgroundAlt = "Smart Technologies Saudi Arabia Infrastructure & Engineering",
  stats,
}: PageHeroProps) {
  const breadcrumbSchema = buildBreadcrumbSchema(
    breadcrumbs.map((b) => ({
      name: b.label,
      path: b.href || currentPath,
    }))
  );

  return (
    <section className="relative overflow-hidden border-b border-[#194760] bg-[#021622]">
      <JsonLd data={breadcrumbSchema} />

      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, #021622 0%, rgba(0,55,81,0.92) 55%, rgba(2,22,34,0.78) 100%)",
            }}
          />
        </div>
      )}

      {!backgroundImage && (
        <div
          className="absolute inset-0 z-0 sv-arch-grid"
          style={{
            background:
              "radial-gradient(circle at 82% 18%, rgba(0, 55, 81, 0.85) 0%, rgba(2, 22, 34, 0.98) 65%)",
          }}
        />
      )}

      <div className="relative z-10 sv-container pt-10 pb-16 md:pt-14 md:pb-24">
        {/* Breadcrumb Hairline Bar */}
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#194760]/80 pb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#89a6b8]"
        >
          {breadcrumbs.map((crumb, i) => (
            <React.Fragment key={crumb.label}>
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#42885d]" />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-white"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-white">
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <Reveal className="max-w-4xl">
          <SectionKicker label={kicker} index={index} />
          <h1 className="mt-6 sv-heading-xl text-[clamp(42px,6vw,86px)] text-white">
            {titlePrefix}{" "}
            <em className="font-normal italic text-[#9fd3b3]">{titleItalic}</em>
            {titleSuffix ? ` ${titleSuffix}` : ""}
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] md:text-[17.5px] leading-[1.85] text-[#c1d6e3]">
            {description}
          </p>

          {/* Direct Above-the-Fold Click-to-Call & RFQ Conversion Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex h-12 items-center gap-2.5 bg-[#42885d] px-6 text-[11.5px] font-bold uppercase tracking-[0.14em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#35724c]"
            >
              <Phone className="h-4 w-4" />
              <span>Call Jeddah Desk: {siteConfig.contact.phone}</span>
            </a>
            <a
              href="#consultation"
              className="inline-flex h-12 items-center gap-2 border border-white/30 bg-[#021622]/45 px-6 text-[11.5px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <span>Request Scope Proposal</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        {stats && stats.length > 0 && (
          <Reveal
            delay={0.12}
            className="mt-14 grid grid-cols-2 gap-6 border-t border-[#194760] pt-8 sm:grid-cols-4"
          >
            {stats.map((st, idx) => (
              <div
                key={st.label}
                className={`${
                  idx > 0 ? "sm:border-l sm:border-[#194760] sm:pl-6" : ""
                }`}
              >
                <div className="font-display text-[26px] md:text-[32px] font-bold tracking-[-0.04em] text-white">
                  {st.value}
                </div>
                <div className="mt-1 text-[12.5px] leading-snug text-[#95b1c2]">
                  {st.label}
                </div>
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
