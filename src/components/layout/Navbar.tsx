"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [servicesMenuPath, setServicesMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = mobileMenuPath === pathname;
  const servicesOpen = servicesMenuPath === pathname;

  const toggleMobile = () => {
    setMobileMenuPath((prev) => (prev === pathname ? null : pathname));
  };

  const openServices = () => setServicesMenuPath(pathname);
  const closeServices = () => setServicesMenuPath(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Tier 1 — Dark Prussian Utility Bar (SAICOMM Enterprise Pacing) */}
      <div className="border-b border-[#153f59] bg-[#021622] text-[11px] text-[#adc3d1]">
        <div className="sv-container flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 text-[#f3f8fb] font-medium">
              <MapPin className="h-3 w-3 text-[#66c289]" />
              {siteConfig.locationShort}
            </span>
            <span className="hidden md:inline text-[#1d4e6b]">|</span>
            <span className="hidden md:inline truncate text-[#9ab4c4]">
              Telecom &amp; IT · Energy &amp; Power · Technical Manpower
            </span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <a
              href={siteConfig.contact.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#adc3d1] transition-colors hover:text-white"
            >
              <Mail className="h-3 w-3 text-[#66c289]" />
              <span>{siteConfig.contact.email}</span>
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#66c289]"
            >
              <Phone className="h-3 w-3 text-[#66c289]" />
              <span>{siteConfig.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2 — Crisp Pure-White Architectural Main Navigation Bar */}
      <div
        className={`border-b border-[#003751]/20 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_12px_36px_rgba(2,22,34,0.14)]" : ""
        }`}
      >
        <div className="sv-container flex h-[84px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Smart Technologies Home"
            className="shrink-0 focus:outline-none"
          >
            <BrandLogo variant="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);

              if ("children" in item && item.children) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={openServices}
                    onMouseLeave={closeServices}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className={`inline-flex h-10 items-center gap-1.5 px-4 font-display text-[13.5px] font-semibold tracking-[-0.01em] transition-colors ${
                          active || servicesOpen
                            ? "bg-[#003751] text-white"
                            : "text-[#003751] hover:bg-[#003751] hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </Link>
                    </div>

                    {/* Architectural Mega-Dropdown (0px radius, crisp 1px rules) */}
                    {servicesOpen && (
                      <div className="absolute left-0 top-full pt-3 w-[440px] z-50">
                        <div className="border border-[#003751]/20 bg-white shadow-[0_24px_64px_rgba(2,22,34,0.22)]">
                          <div className="border-b border-[#cfdce3] bg-[#f2f6f8] px-5 py-3 flex items-center justify-between">
                            <span className="sv-eyebrow text-[#003751]">
                              Three Integrated Service Lines
                            </span>
                            <Link
                              href="/services"
                              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#42885d] hover:text-[#003751]"
                            >
                              All Services
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>

                          <div className="divide-y divide-[#e2ecef]">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className="group flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#003751]"
                              >
                                <div className="flex items-start gap-3.5">
                                  <span className="mt-0.5 font-mono text-[11px] font-bold text-[#42885d] group-hover:text-[#66c289]">
                                    {sub.index}
                                  </span>
                                  <div>
                                    <div className="font-display text-[14.5px] font-bold text-[#003751] group-hover:text-white">
                                      {sub.label}
                                    </div>
                                    <p className="mt-0.5 text-[12px] leading-snug text-[#425c68] group-hover:text-[#c7dae5]">
                                      {sub.subtitle}
                                    </p>
                                  </div>
                                </div>
                                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#003751]/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#66c289]" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex h-10 items-center px-4 font-display text-[13.5px] font-semibold tracking-[-0.01em] transition-colors ${
                    active
                      ? "bg-[#003751] text-white"
                      : "text-[#003751] hover:bg-[#003751] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Drawer Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="group hidden sm:inline-flex h-11 items-center gap-3 rounded-none border-2 border-[#42885d] bg-[#42885d] px-5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:border-[#003751] hover:bg-[#003751]"
            >
              <span>Request Proposal</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={toggleMobile}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#003751]/25 text-[#003751] transition-colors hover:bg-[#003751] hover:text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Architectural Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#cfdce3] bg-white lg:hidden">
            <div className="sv-container py-6 space-y-2">
              {siteConfig.navigation.map((item) => (
                <div key={item.href} className="border-b border-[#e5eef2] pb-2">
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between py-2.5 font-display text-[16px] font-bold ${
                      isActive(item.href) ? "text-[#42885d]" : "text-[#003751]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {"children" in item && item.children && (
                    <div className="mt-1 mb-2 space-y-1.5 border-l-2 border-[#42885d] pl-4">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="flex items-center justify-between py-1.5 text-[13.5px] font-semibold text-[#425c68] hover:text-[#003751]"
                        >
                          <span>
                            <span className="mr-2 font-mono text-[11px] text-[#42885d]">
                              {sub.index}
                            </span>
                            {sub.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-between bg-[#42885d] px-5 text-[12px] font-bold uppercase tracking-[0.14em] text-white"
                >
                  <span>Discuss Your Site or Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <div className="text-[12px] text-[#425c68]">
                  Jeddah Office: {siteConfig.contact.phone} · {siteConfig.contact.email}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
