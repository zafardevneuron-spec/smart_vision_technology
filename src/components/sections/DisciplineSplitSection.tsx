import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { serviceDisciplines } from "@/data/profile";
import { ArchButton, Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

interface DisciplineSplitSectionProps {
  sectionIndex?: string;
}

export function DisciplineSplitSection({
  sectionIndex = "02",
}: DisciplineSplitSectionProps) {
  return (
    <section className="border-t border-[#194760] bg-[#021622]">
      {/* Section Header */}
      <div className="sv-container py-20 md:py-28">
        <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionKicker label="WHAT WE DO / SERVICE LINES" index={sectionIndex} />
            <h2 className="mt-5 sv-heading-lg text-[clamp(40px,5.5vw,78px)] text-white">
              Three disciplines.{" "}
              <em className="font-normal italic text-[#9fd3b3]">
                One accountable
              </em>{" "}
              team.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-[#194760] lg:pl-10">
            <p className="text-[15.5px] leading-[1.85] text-[#b8cedc]">
              Three service lines, available separately or together on one
              project — connecting physical power and network foundations with
              cloud systems and skilled on-site engineering teams across Saudi
              Arabia.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Full-Bleed 50/50 Checkerboard Rows (SAICOMM Architectural Pattern) */}
      <div className="border-t border-[#194760]">
        {serviceDisciplines.map((item, idx) => {
          const imageFirst = idx % 2 === 0;

          return (
            <div
              key={item.id}
              className="grid grid-cols-1 border-b border-[#194760] last:border-b-0 lg:grid-cols-2"
            >
              {/* Image Half */}
              <div
                className={`relative min-h-[400px] sm:min-h-[480px] lg:min-h-[620px] overflow-hidden bg-[#00283b] ${
                  imageFirst ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <Image
                  src={item.image}
                  alt={`${item.title} — ${item.shortSummary} by Smart Technologies Saudi Arabia`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.025]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(2,22,34,0.55) 0%, rgba(2,22,34,0.12) 45%, rgba(2,22,34,0.82) 100%)",
                  }}
                />

                {/* Top-Left Architectural Micro-Caption */}
                <div className="absolute left-6 top-6 right-6 sm:left-10 sm:top-9 flex items-center justify-between">
                  <span className="border border-white/25 bg-[#021622]/65 backdrop-blur-sm px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e9f3f7]">
                    {item.imageCaption}
                  </span>
                </div>

                {/* Bottom Architectural Rule + Index + White Emblem Badge */}
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between">
                  <div className="flex-1 border-t border-white/25 bg-[#021622]/55 backdrop-blur-xs px-6 py-4 sm:px-10 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                    <span>{item.code}</span>
                    <span className="font-mono text-[#66c289]">
                      {item.index} — 03
                    </span>
                  </div>
                  <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center bg-white">
                    <Image
                      src="/brand/logo-emblem.png"
                      alt=""
                      width={34}
                      height={34}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Content Half */}
              <div
                className={`flex flex-col justify-between bg-[#031c2b] px-6 py-14 sm:px-12 md:px-16 lg:px-20 lg:py-20 ${
                  imageFirst
                    ? "lg:order-2 lg:border-l lg:border-[#194760]"
                    : "lg:order-1 lg:border-r lg:border-[#194760]"
                }`}
              >
                <Reveal>
                  {/* Top Metadata Row */}
                  <div className="flex items-center justify-between border-b border-[#194760] pb-4">
                    <span className="sv-eyebrow text-[#66c289]">
                      {item.index} / {item.title}
                    </span>
                    <Link
                      href={item.href}
                      aria-label={`Explore ${item.title}`}
                      className="text-[#adc3d1] transition-colors hover:text-white"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>

                  {/* Discipline Display Title */}
                  <h3 className="mt-7 sv-heading-lg text-[clamp(38px,4.4vw,64px)] text-white">
                    {item.editorialPrefix}{" "}
                    <em className="font-normal italic text-[#9fd3b3]">
                      {item.editorialItalic}
                    </em>
                  </h3>

                  <p className="mt-4 font-display text-[18px] font-semibold text-[#eaf3f8]">
                    {item.shortSummary}
                  </p>

                  <p className="mt-3 max-w-xl text-[15px] leading-[1.85] text-[#a9c1d0]">
                    {item.fullIntro}
                  </p>

                  {/* 2-Column Sub-Service Hairline Index Grid (SAICOMM Signature Pattern) */}
                  <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2">
                    {item.highlights.map((hl) => (
                      <Link
                        key={hl.label}
                        href={hl.anchor}
                        className="group flex items-center justify-between border-b border-[#194760] py-3 text-[12.5px] font-medium text-[#d8e7f0] transition-colors hover:border-[#66c289] hover:text-white"
                      >
                        <span>{hl.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#66c289] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ))}
                  </div>
                </Reveal>

                {/* Bottom Metrics + Crisp Pale-Ice CTA */}
                <div className="mt-10 flex flex-wrap items-center justify-between gap-6 pt-4">
                  <ArchButton href={item.href} variant="ice">
                    Explore {item.title}
                  </ArchButton>

                  <div className="flex items-center gap-6">
                    {item.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-display text-[20px] font-bold text-white">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-[#84a2b4]">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

