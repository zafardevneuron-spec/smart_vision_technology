/**
 * Domain, Routing & Deployment Configuration
 * Supports standalone domain deployment today and seamless merge/cutover with smaartvision.com.
 */
export const siteConfig = {
  brandName: "Smart Technologies",
  parentEntity: "Smart Vision",
  tagline: "Telecom and IT, energy and power, and manpower services",
  locationShort: "Jeddah, Saudi Arabia",
  domain: process.env.NEXT_PUBLIC_SITE_DOMAIN || "smarttechnolgy.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://smarttechnolgy.com",
  contact: {
    phone: "+966 54 664 6134",
    phoneHref: "tel:+966546646134",
    whatsappHref: "https://wa.me/966546646134",
    email: "admin@smaartvision.com",
    emailHref: "mailto:admin@smaartvision.com",
    website: "smarttechnolgy.com",
    officeLines: [
      "Office No. 303, Al-Tadamun Business Center",
      "2812 Al-Tadamun Al-Arabi Street",
      "Mishrifah District, Jeddah, Saudi Arabia",
    ],
    officeFull:
      "Office No. 303, Al-Tadamun Business Center, 2812 Al-Tadamun Al-Arabi Street, Mishrifah District, Jeddah, Saudi Arabia",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "What We Do",
      href: "/services",
      children: [
        {
          index: "01",
          label: "Telecom & IT Services",
          shortLabel: "Telecom & IT",
          subtitle: "Networks, wireless, CCTV, cloud, managed IT & call centers",
          href: "/services/telecom-it",
        },
        {
          index: "02",
          label: "Energy & Power",
          shortLabel: "Energy & Power",
          subtitle: "Solar World systems & 380kV / 110kV power infrastructure",
          href: "/services/energy-power",
        },
        {
          index: "03",
          label: "Manpower & Technical Staff",
          shortLabel: "Manpower & Staff",
          subtitle: "Engineers, managers, supervisors & skilled labor across 12 sectors",
          href: "/services/manpower",
        },
      ],
    },
    { label: "Partners & Customers", href: "/partners-customers" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

