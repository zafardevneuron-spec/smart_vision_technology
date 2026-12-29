import type { Metadata } from "next";
import React from "react";
import { ArrowUpRight, Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { homeFaqs } from "@/data/seoFaqs";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Contact Smart Technologies Jeddah | Call +966 54 664 6134 & Request RFQ",
  description:
    "Contact Smart Technologies at Al-Tadamun Business Center, Mishrifah District, Jeddah. Call +966 54 664 6134 or email admin@smaartvision.com for project quotes.",
  path: "/contact",
  keywords: [
    "Contact Smart Technologies Jeddah",
    "Smart Vision Jeddah office address phone",
    "Request telecom power manpower quote Saudi Arabia",
  ],
});

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.siteUrl}/contact#webpage`,
    url: `${siteConfig.siteUrl}/contact`,
    name: "Contact Smart Technologies — Jeddah Headquarters",
    description:
      "Direct phone, WhatsApp, email, and Jeddah office address for Smart Technologies in Saudi Arabia.",
    mainEntity: {
      "@id": `${siteConfig.siteUrl}/#localbusiness`,
    },
  };

  return (
    <>
      <JsonLd data={contactPageSchema} />

      <PageHero
        kicker="CONTACT US / JEDDAH HEADQUARTERS"
        index="01"
        titlePrefix="Tell us about your"
        titleItalic="site, network"
        titleSuffix="or staffing need."
        description="Tell us about your site, network or staffing need and we will discuss how to approach it."
        currentPath="/contact"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      {/* Structured Contact Dossier Cards (Exact PDF Page 9 Details) */}
      <section
        aria-labelledby="direct-channels-heading"
        className="bg-white text-[#021622] py-16 md:py-24 border-b border-[#cfdce3]"
      >
        <div className="sv-container">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionKicker
                label="DIRECT CHANNELS / JEDDAH, KSA"
                index="01"
                light
              />
              <h2
                id="direct-channels-heading"
                className="mt-3 font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#003751]"
              >
                Immediate engineering &amp; tendering contact
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 border border-[#cfdce3] bg-[#f2f6f8] px-4 py-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#003751]">
              <Clock className="h-3.5 w-3.5 text-[#42885d]" />
              <span>Sun – Thu · 08:00 – 18:00 AST · Urgent Desk Active</span>
            </div>
          </Reveal>

          <address className="not-italic mt-10 grid grid-cols-1 gap-px bg-[#cfdce3] border border-[#cfdce3] sm:grid-cols-2 lg:grid-cols-4">
            <Reveal className="bg-[#f2f6f8] p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="sv-eyebrow text-[#42885d]">PHONE &amp; WHATSAPP</span>
                <Phone className="h-4 w-4 text-[#003751]" />
              </div>
              <div className="mt-8">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 font-display text-[21px] font-extrabold text-[#003751] hover:text-[#42885d]"
                >
                  <span>{siteConfig.contact.phone}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-1.5 text-[12.5px] text-[#425c68]">
                  1-tap direct voice call or WhatsApp project desk
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.05}
              className="bg-[#f2f6f8] p-8 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="sv-eyebrow text-[#42885d]">EMAIL</span>
                <Mail className="h-4 w-4 text-[#003751]" />
              </div>
              <div className="mt-8">
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-1.5 font-display text-[15px] xl:text-[16px] font-extrabold text-[#003751] hover:text-[#42885d] whitespace-nowrap"
                >
                  <span>{siteConfig.contact.email}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
                <p className="mt-1.5 text-[12.5px] text-[#425c68]">
                  RFQs, BOQs, tender documents &amp; staffing inquiries
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="bg-[#f2f6f8] p-8 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="sv-eyebrow text-[#42885d]">WEBSITE</span>
                <Globe className="h-4 w-4 text-[#003751]" />
              </div>
              <div className="mt-8">
                <div className="font-display text-[21px] font-extrabold text-[#003751]">
                  {siteConfig.contact.website}
                </div>
                <p className="mt-1.5 text-[12.5px] text-[#425c68]">
                  Official corporate portal — Smart Technologies
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.15}
              className="bg-[#003751] p-8 text-white flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="sv-eyebrow text-[#66c289]">JEDDAH OFFICE</span>
                <MapPin className="h-4 w-4 text-[#66c289]" />
              </div>
              <div className="mt-8 space-y-1 text-[13.5px] leading-relaxed text-[#e3f0f6]">
                {siteConfig.contact.officeLines.map((line) => (
                  <div key={line} className="font-medium">
                    {line}
                  </div>
                ))}
              </div>
            </Reveal>
          </address>
        </div>
      </section>

      <ConsultationSection sectionIndex="02" />

      <FaqSection index="03" faqs={homeFaqs} light />
    </>
  );
}
