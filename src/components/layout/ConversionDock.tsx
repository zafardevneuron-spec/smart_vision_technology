"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * High-conversion Call & Lead Dock + Back-to-Top Control:
 * - Mobile (<md): Fixed bottom 3-action bar (1-Tap Call, WhatsApp Desk, Request Quote).
 * - Desktop (>=md): Sleek bottom-right Back-to-Top button + Direct Phone Call + WhatsApp Desk.
 */
export function ConversionDock() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Mobile Sticky Bottom Call & WhatsApp Bar */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="fixed bottom-0 inset-x-0 z-50 grid grid-cols-3 border-t border-[#194760] bg-[#021622] md:hidden shadow-[0_-10px_30px_rgba(0,0,0,0.45)]"
      >
        <a
          href={siteConfig.contact.phoneHref}
          className="flex h-13 items-center justify-center gap-2 bg-[#42885d] px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" />
          <span>Call Now</span>
        </a>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-13 items-center justify-center gap-2 border-x border-[#194760] bg-[#003751] px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white"
        >
          <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#66c289]" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/contact"
          className="flex h-13 items-center justify-center gap-1.5 bg-[#021622] px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#e9f3f7]"
        >
          <span>Get Quote</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#66c289]" />
        </Link>
      </div>

      {/* Desktop Bottom-Right Back-to-Top + Dual Call & WhatsApp Conversion Bar */}
      <div className="fixed bottom-5 right-5 z-40 hidden md:flex items-center shadow-[0_16px_42px_rgba(2,22,34,0.5)]">
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 border-r-0 bg-[#021622] text-[#adc3d1] transition-colors hover:bg-[#003751] hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
        <a
          href={siteConfig.contact.phoneHref}
          aria-label={`Call Smart Technologies Jeddah at ${siteConfig.contact.phone}`}
          className="inline-flex h-11 items-center gap-2 border border-white/20 border-r-0 bg-[#003751] px-4 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#022638]"
        >
          <Phone className="h-3.5 w-3.5 text-[#66c289]" />
          <span>{siteConfig.contact.phone}</span>
        </a>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Smart Technologies Jeddah on WhatsApp"
          className="inline-flex h-11 items-center gap-2 border border-white/20 bg-[#42885d] px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#35724c]"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>WhatsApp Desk</span>
        </a>
      </div>
    </>
  );
}
