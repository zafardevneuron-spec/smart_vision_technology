import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ArchButton, SectionKicker } from "@/components/ui/MotionPrimitives";

export function Footer() {
  return (
    <footer className="border-t border-[#194760] bg-[#021622] text-[#adc3d1]">
      {/* Tier 1 — SAICOMM-Style Pre-Footer Executive CTA Strip */}
      <div className="border-b border-[#194760]">
        <div className="sv-container py-16 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <SectionKicker label="LET'S DISCUSS YOUR SCOPE" />
            <h2 className="mt-5 sv-heading-lg text-[clamp(34px,4.4vw,60px)] text-white">
              Your next network, power or staffing decision{" "}
              <em className="font-normal italic text-[#9fd3b3]">starts here.</em>
            </h2>
          </div>
          <div className="shrink-0">
            <ArchButton href="/contact" variant="emerald">
              Discuss Your Project
            </ArchButton>
          </div>
        </div>
      </div>

      {/* Tier 2 — 5-Column Enterprise Sitemap */}
      <div className="sv-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Jeddah Headquarters */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="max-w-sm text-[14.5px] leading-[1.8] text-[#9bb4c4]">
              Smart Technologies — a{" "}
              <a
                href="https://smaartvision.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline underline-offset-4 hover:text-[#66c289]"
              >
                Smart Vision
              </a>{" "}
              company based in Jeddah, delivering telecom &amp; IT solutions,
              energy &amp; power works, and skilled manpower across Saudi Arabia.
            </p>

            <address className="not-italic space-y-2.5 pt-1 text-[13.5px]">
              <div>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#66c289]"
                >
                  <span>{siteConfig.contact.phone}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#66c289]" />
                </a>
              </div>
              <div>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-1.5 text-[#c6dbe7] transition-colors hover:text-[#66c289]"
                >
                  <span>{siteConfig.contact.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#66c289]" />
                </a>
              </div>
              <div className="pt-2 text-[12.5px] leading-relaxed text-[#7e9cb0]">
                {siteConfig.contact.officeLines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </address>
          </div>

          {/* Column 2: 01 Telecom & IT */}
          <div className="lg:col-span-2 space-y-4">
            <div className="sv-eyebrow text-[#66c289]">01 / Telecom &amp; IT</div>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  href="/services/telecom-it#managed-network"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Managed Network Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/telecom-it#wireless"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Wireless &amp; Fiber Optic
                </Link>
              </li>
              <li>
                <Link
                  href="/services/telecom-it#cctv"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  CCTV &amp; Access Control
                </Link>
              </li>
              <li>
                <Link
                  href="/services/telecom-it#managed-it"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Managed IT Service
                </Link>
              </li>
              <li>
                <Link
                  href="/services/telecom-it#cloud"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Cloud Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/services/telecom-it#call-center"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Call Center Consultancy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: 02 Energy & Power */}
          <div className="lg:col-span-2 space-y-4">
            <div className="sv-eyebrow text-[#66c289]">02 / Energy &amp; Power</div>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  href="/services/energy-power#solar-solutions"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Solar World Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/services/energy-power#installation-sites"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Tower &amp; Site Solar
                </Link>
              </li>
              <li>
                <Link
                  href="/services/energy-power#power-infrastructure"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  380 kV &amp; 110 kV Substations
                </Link>
              </li>
              <li>
                <Link
                  href="/services/energy-power#power-infrastructure"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Transmission Lines &amp; EPC
                </Link>
              </li>
              <li>
                <Link
                  href="/services/energy-power#power-infrastructure"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Power Plants &amp; Tower Painting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/energy-power#power-infrastructure"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Rural Electrification
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: 03 Manpower & Staff */}
          <div className="lg:col-span-2 space-y-4">
            <div className="sv-eyebrow text-[#66c289]">03 / Manpower</div>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  href="/services/manpower#roles"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Construction Managers
                </Link>
              </li>
              <li>
                <Link
                  href="/services/manpower#roles"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Engineers &amp; Supervisors
                </Link>
              </li>
              <li>
                <Link
                  href="/services/manpower#technical-staff"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Technical Staff &amp; R&amp;D
                </Link>
              </li>
              <li>
                <Link
                  href="/services/manpower#roles"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Skilled Field Labor
                </Link>
              </li>
              <li>
                <Link
                  href="/services/manpower#sectors"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  12 Staffed Sectors
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Company & Governance */}
          <div className="lg:col-span-2 space-y-4">
            <div className="sv-eyebrow text-[#66c289]">Company &amp; Trust</div>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  What We Do
                </Link>
              </li>
              <li>
                <Link
                  href="/partners-customers"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Partners &amp; Customers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/editorial-policy"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/html-sitemap"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  HTML Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tier 3 — Legal, Parent Entity & Domain Bar */}
      <div className="border-t border-[#194760] bg-[#01111b]">
        <div className="sv-container py-6 pb-20 md:pb-6 md:pr-80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#7997aa]">
          <div>
            © 2026 Smart Technologies — A Smart Vision (smaartvision.com)
            Company. All rights reserved.
          </div>
          <div className="hidden md:block tracking-[0.16em] uppercase text-[10.5px] text-[#9bb4c4]">
            Understanding · Invested · Tailored
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/html-sitemap" className="hover:text-white">
              Sitemap
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

