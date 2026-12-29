import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

/**
 * Builds complete On-Page, Technical, Duplicate-Safe Canonical, OpenGraph, Twitter,
 * and Saudi Local Geo Metadata for every page to satisfy SEOSignalX & Google Search Console.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/brand/og-banner.jpg",
}: PageSeoInput): Metadata {
  const canonicalUrl =
    path === "/" ? siteConfig.siteUrl : `${siteConfig.siteUrl}${path}`;
  const ogImageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${siteConfig.siteUrl}${ogImage}`;

  return {
    title,
    description,
    keywords: [
      "Smart Technologies Jeddah",
      "Smart Vision Saudi Arabia",
      "smaartvision.com",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Smart Technologies",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${title} — Smart Technologies Jeddah, Saudi Arabia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    other: {
      "geo.region": "SA-02",
      "geo.placename": "Jeddah, Makkah Province, Saudi Arabia",
      "geo.position": "21.5433;39.1979",
      ICBM: "21.5433, 39.1979",
      "format-detection": "telephone=yes",
    },
  };
}

/**
 * Global Organization + LocalBusiness + WebSite Schema.org @graph
 */
export function buildGlobalGraphSchema() {
  const base = siteConfig.siteUrl;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: "Smart Technologies",
        alternateName: ["Smart Vision", "Smart Technologies Jeddah"],
        url: base,
        logo: {
          "@type": "ImageObject",
          url: `${base}/brand/logo-full.png`,
          width: 281,
          height: 325,
        },
        image: `${base}/brand/og-banner.jpg`,
        description:
          "Jeddah-based services company delivering telecom and IT solutions, solar and 380kV/110kV power infrastructure works, and skilled manpower across Saudi Arabia.",
        email: siteConfig.contact.email,
        telephone: "+966546646134",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Office No. 303, Al-Tadamun Business Center, 2812 Al-Tadamun Al-Arabi Street, Mishrifah District",
          addressLocality: "Jeddah",
          addressRegion: "Makkah Province",
          postalCode: "23335",
          addressCountry: "SA",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+966546646134",
            email: siteConfig.contact.email,
            contactType: "sales",
            areaServed: "SA",
            availableLanguage: ["English", "Arabic"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+966546646134",
            email: siteConfig.contact.email,
            contactType: "customer support",
            areaServed: "SA",
            availableLanguage: ["English", "Arabic"],
          },
        ],
        knowsAbout: [
          "Managed Network Services",
          "Structured Cabling & Fiber Optic Internet",
          "Microwave Point-to-Point (PTP) Connectivity",
          "CCTV Surveillance & Access Control Integration",
          "Cloud Design, Migration & Cloud Security",
          "Managed IT Services & Call Center Technology Consultancy",
          "On-Grid, Off-Grid & Hybrid Solar Energy Systems",
          "380 kV and 110 kV Electrical Substation Installation",
          "Power Transmission Lines & Underground Cable EPC",
          "Rural Electrification & Tower Painting",
          "Technical Manpower Supply, Engineering Recruitment & Workforce Outsourcing",
        ],
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${base}/#localbusiness`,
        name: "Smart Technologies — Jeddah Headquarters",
        parentOrganization: { "@id": `${base}/#organization` },
        url: base,
        image: `${base}/brand/og-banner.jpg`,
        logo: `${base}/brand/logo-emblem.png`,
        telephone: "+966546646134",
        email: siteConfig.contact.email,
        priceRange: "$$$",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Office No. 303, Al-Tadamun Business Center, 2812 Al-Tadamun Al-Arabi Street, Mishrifah District",
          addressLocality: "Jeddah",
          addressRegion: "Makkah Province",
          postalCode: "23335",
          addressCountry: "SA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 21.5433,
          longitude: 39.1979,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
            ],
            opens: "08:00",
            closes: "18:00",
          },
        ],
        areaServed: [
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "City", name: "Jeddah" },
          { "@type": "City", name: "Riyadh" },
          { "@type": "Place", name: "NEOM" },
          { "@type": "City", name: "Makkah" },
          { "@type": "City", name: "Madinah" },
          { "@type": "City", name: "Dammam" },
          { "@type": "City", name: "Al Khobar" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: "Smart Technologies",
        publisher: { "@id": `${base}/#organization` },
        inLanguage: "en",
      },
    ],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  const base = siteConfig.siteUrl;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? base : `${base}${item.path}`,
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  serviceType,
  offers,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers: string[];
}) {
  const base = siteConfig.siteUrl;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${base}${path}#service`,
    name,
    serviceType,
    description,
    url: `${base}${path}`,
    provider: {
      "@id": `${base}/#localbusiness`,
    },
    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${name} Scope Catalog`,
      itemListElement: offers.map((offerName) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: offerName,
        },
      })),
    },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

