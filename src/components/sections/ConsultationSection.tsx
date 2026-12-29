"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal, SectionKicker } from "@/components/ui/MotionPrimitives";

interface ConsultationSectionProps {
  sectionIndex?: string;
  defaultDiscipline?: string;
}

export function ConsultationSection({
  sectionIndex = "05",
  defaultDiscipline = "Telecom & IT Services",
}: ConsultationSectionProps) {
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [discipline, setDiscipline] = useState(defaultDiscipline);
  const [scopeDetails, setScopeDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !workEmail.trim()) return;
    setSubmitted(true);
  };

  const mailtoLink = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    `[Project Inquiry] ${discipline} — ${fullName || "Client"}`
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nEmail: ${workEmail}\nPhone: ${phone}\nService Line: ${discipline}\n\nProject / Site Scope:\n${scopeDetails}`
  )}`;

  return (
    <section
      id="consultation"
      className="relative border-t border-[#194760] py-24 md:py-32"
      style={{
        background:
          "linear-gradient(148deg, #003751 0%, #032132 58%, #021622 100%)",
      }}
    >
      <div className="sv-container grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
        {/* Left Column — Editorial Heading, Discipline Tags & Direct Jeddah Channels */}
        <Reveal className="lg:col-span-5 space-y-8">
          <SectionKicker label="LET'S TALK / SMART TECHNOLOGIES" index={sectionIndex} />

          <h2 className="sv-heading-lg text-[clamp(40px,5.2vw,74px)] text-white">
            Tell us about your{" "}
            <em className="font-normal italic text-[#9fd3b3]">site, network</em>{" "}
            or staffing need.
          </h2>

          <p className="max-w-md text-[15.5px] leading-[1.85] text-[#c0d5e2]">
            Whether you require a standalone service line or an integrated
            deployment combining telecom, power infrastructure, and skilled field
            teams in Saudi Arabia, our leadership will review and discuss how to
            approach it.
          </p>

          {/* Sharp 0px Architectural Scope Tags (SAICOMM Style) */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {[
              "TELECOM & CLOUD",
              "SOLAR & 380KV POWER",
              "TECHNICAL MANPOWER",
              "TURNKEY EPC",
            ].map((tag) => (
              <span
                key={tag}
                className="border border-[#265c7a] bg-[#021622]/45 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#adc3d1]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Direct Jeddah Contact Channels */}
          <div className="space-y-4 border-t border-[#1e526f] pt-7 text-[14px]">
            <div className="flex items-start gap-3.5">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-[#66c289]" />
              <div>
                <div className="sv-eyebrow text-[#7997aa]">Direct Phone / WhatsApp</div>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="mt-1 inline-flex items-center gap-1.5 font-display text-[17px] font-bold text-white hover:text-[#66c289]"
                >
                  {siteConfig.contact.phone}
                  <ArrowUpRight className="h-4 w-4 text-[#66c289]" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-[#66c289]" />
              <div>
                <div className="sv-eyebrow text-[#7997aa]">Project Desk Email</div>
                <a
                  href={siteConfig.contact.emailHref}
                  className="mt-1 inline-flex items-center gap-1.5 font-display text-[17px] font-bold text-white hover:text-[#66c289]"
                >
                  {siteConfig.contact.email}
                  <ArrowUpRight className="h-4 w-4 text-[#66c289]" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#66c289]" />
              <div>
                <div className="sv-eyebrow text-[#7997aa]">Jeddah Headquarters</div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#b9cfdd]">
                  {siteConfig.contact.officeFull}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Column — Crisp High-Contrast Light Architectural Form Card (#F2F6F8) */}
        <Reveal delay={0.12} className="lg:col-span-7">
          <div className="border border-[#cfdce3] bg-[#f2f6f8] p-7 sm:p-10 md:p-12 text-[#021622] shadow-[0_26px_74px_rgba(0,0,0,0.28)]">
            <div className="flex items-end justify-between border-b border-[#c8d8e0] pb-6">
              <div>
                <div className="sv-eyebrow text-[#42885d]">
                  START THE CONVERSATION
                </div>
                <h3 className="mt-2 font-display text-[26px] sm:text-[30px] font-medium tracking-[-0.04em] text-[#003751]">
                  Request a technical consultation
                </h3>
              </div>
              <ArrowUpRight className="h-6 w-6 text-[#003751] shrink-0" />
            </div>

            {submitted ? (
              <div className="py-10 space-y-6">
                <div className="flex items-start gap-4 border-l-4 border-[#42885d] bg-white p-6">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-[#42885d] mt-0.5" />
                  <div className="space-y-2">
                    <h4 className="font-display text-[19px] font-bold text-[#003751]">
                      Scope Brief Prepared for Smart Technologies Jeddah
                    </h4>
                    <p className="text-[14px] leading-relaxed text-[#425c68]">
                      Thank you, <strong>{fullName}</strong>. Your inquiry for{" "}
                      <strong>{discipline}</strong> is ready. You can dispatch it
                      directly to our Jeddah engineering desk via email or
                      WhatsApp below for immediate response.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={mailtoLink}
                    className="inline-flex h-[52px] items-center justify-between bg-[#003751] px-6 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#022638]"
                  >
                    <span>Send via Email Desk</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
                      `Hello Smart Technologies, I am ${fullName} (${workEmail}). Inquiry regarding ${discipline}: ${scopeDetails}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[52px] items-center justify-between bg-[#42885d] px-6 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#35724c]"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#003751] underline underline-offset-4"
                >
                  Edit inquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#003751]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Abdullah Al-Harbi"
                      className="mt-2 h-12 w-full rounded-none border border-[#c8d8e0] bg-white px-4 text-[14px] text-[#021622] placeholder:text-[#89a0ad] focus:border-[#003751] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-email"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#003751]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="name@company.com.sa"
                      className="mt-2 h-12 w-full rounded-none border border-[#c8d8e0] bg-white px-4 text-[14px] text-[#021622] placeholder:text-[#89a0ad] focus:border-[#003751] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-phone"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#003751]"
                    >
                      Phone / Mobile
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="mt-2 h-12 w-full rounded-none border border-[#c8d8e0] bg-white px-4 text-[14px] text-[#021622] placeholder:text-[#89a0ad] focus:border-[#003751] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-discipline"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#003751]"
                    >
                      Service Line *
                    </label>
                    <select
                      id="rfq-discipline"
                      value={discipline}
                      onChange={(e) => setDiscipline(e.target.value)}
                      className="mt-2 h-12 w-full rounded-none border border-[#c8d8e0] bg-white px-4 text-[14px] text-[#021622] focus:border-[#003751] focus:outline-none"
                    >
                      <option value="Telecom & IT Services">
                        01 — Telecom, Cloud, IT &amp; Call Centers
                      </option>
                      <option value="Energy & Power Infrastructure">
                        02 — Solar Systems &amp; 380kV/110kV Power Works
                      </option>
                      <option value="Manpower & Technical Staff">
                        03 — Manpower, Engineers &amp; Project Staff
                      </option>
                      <option value="Multi-Discipline Turnkey Project">
                        Combined Multi-Discipline Project
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-scope"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#003751]"
                  >
                    Site Location, Network or Staffing Requirement *
                  </label>
                  <textarea
                    id="rfq-scope"
                    rows={4}
                    required
                    value={scopeDetails}
                    onChange={(e) => setScopeDetails(e.target.value)}
                    placeholder="Briefly describe your project location in Saudi Arabia, technical scope, voltage/network requirements, or staffing headcount..."
                    className="mt-2 w-full rounded-none border border-[#c8d8e0] bg-white p-4 text-[14px] text-[#021622] placeholder:text-[#89a0ad] focus:border-[#003751] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex h-[56px] w-full items-center justify-between rounded-none bg-[#42885d] px-7 text-[12px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#003751]"
                >
                  <span>Prepare &amp; Submit Consultation Request</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

