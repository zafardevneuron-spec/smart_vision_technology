import React from "react";
import { Plus, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildFaqSchema, type FaqItem } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

interface FaqSectionProps {
  kicker?: string;
  index?: string;
  headingPrefix?: string;
  headingItalic?: string;
  faqs: FaqItem[];
  light?: boolean;
}

/**
 * SSR-indexed Semantic HTML5 FAQ Accordion (<details>/<summary>) paired 1:1 with
 * validated Schema.org FAQPage JSON-LD for Google Rich Results, SEOSignalX Semantic/Schema
 * checks, and GEO (ChatGPT / Perplexity / Google AI Overviews) citation readiness.
 */
export function FaqSection({
  kicker = "TECHNICAL & COMMERCIAL FAQ",
  index,
  headingPrefix = "Direct answers for",
  headingItalic = "project & procurement",
  faqs,
  light = false,
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-section-heading"
      className={`border-t py-20 md:py-28 ${
        light
          ? "border-[#cfdce3] bg-white text-[#021622]"
          : "border-[#194760] bg-[#021622] text-white"
      }`}
    >
      <JsonLd data={buildFaqSchema(faqs)} />

      <div className="sv-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 space-y-6">
            <SectionKicker label={kicker} index={index} light={light} />
            <h2
              id="faq-section-heading"
              className={`sv-heading-lg text-[clamp(32px,4.2vw,56px)] ${
                light ? "text-[#003751]" : "text-white"
              }`}
            >
              {headingPrefix}{" "}
              <em
                className={`font-normal italic ${
                  light ? "text-[#42885d]" : "text-[#9fd3b3]"
                }`}
              >
                {headingItalic}
              </em>{" "}
              teams.
            </h2>
            <p
              className={`text-[15px] leading-[1.85] ${
                light ? "text-[#425c68]" : "text-[#a7c0cf]"
              }`}
            >
              Need immediate technical clarification, BOQ review, or manpower
              availability for a site in Saudi Arabia? Speak directly with our
              Jeddah project desk.
            </p>

            {/* High-CTR Instant Call Conversion Box */}
            <div
              className={`border p-6 ${
                light
                  ? "border-[#cfdce3] bg-[#f2f6f8]"
                  : "border-[#194760] bg-[#031c2b]"
              }`}
            >
              <div
                className={`sv-eyebrow ${
                  light ? "text-[#42885d]" : "text-[#66c289]"
                }`}
              >
                SAME-DAY JEDDAH ENGINEERING DESK
              </div>
              <a
                href={siteConfig.contact.phoneHref}
                className={`mt-2.5 inline-flex items-center gap-2 font-display text-[22px] font-extrabold ${
                  light
                    ? "text-[#003751] hover:text-[#42885d]"
                    : "text-white hover:text-[#66c289]"
                }`}
              >
                <Phone className="h-5 w-5 text-[#42885d]" />
                <span>{siteConfig.contact.phone}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div
                className={`mt-1.5 text-[12.5px] ${
                  light ? "text-[#425c68]" : "text-[#92aec0]"
                }`}
              >
                Direct voice call or WhatsApp · {siteConfig.contact.email}
              </div>
            </div>
          </Reveal>

          {/* SSR Semantic <details> Accordion List */}
          <div
            className={`lg:col-span-7 border-t ${
              light ? "border-[#cfdce3]" : "border-[#194760]"
            }`}
          >
            {faqs.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className={`group border-b ${
                  light ? "border-[#cfdce3]" : "border-[#194760]"
                }`}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left focus:outline-none">
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        light ? "text-[#42885d]" : "text-[#66c289]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <h3
                      className={`font-display text-[18px] sm:text-[19.5px] font-bold leading-snug ${
                        light ? "text-[#003751]" : "text-white"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>
                  <span
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center border transition-transform duration-200 group-open:rotate-45 ${
                      light
                        ? "border-[#003751]/25 text-[#003751]"
                        : "border-[#194760] text-[#66c289]"
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <div
                  className={`pb-7 pl-7 pr-4 text-[15px] leading-[1.85] ${
                    light ? "text-[#3a5461]" : "text-[#b8cedc]"
                  }`}
                >
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

