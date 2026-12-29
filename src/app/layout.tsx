import type { Metadata, Viewport } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { buildGlobalGraphSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ConversionDock } from "@/components/layout/ConversionDock";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#003751",
  width: "device-width",
  initialScale: 1,
};

const baseMeta = buildPageMetadata({
  title:
    "Smart Technologies Jeddah | Telecom & IT, Solar & 380kV Power, Manpower KSA",
  description:
    "Jeddah-based contractor for Telecom & IT networks, Solar World & 380kV/110kV power works, and skilled manpower across Saudi Arabia. Call +966 54 664 6134.",
  path: "/",
  keywords: [
    "Telecom and IT contractor Jeddah",
    "380 kV substation contractor Saudi Arabia",
    "Solar energy installation Jeddah KSA",
    "Technical manpower supply Saudi Arabia",
    "Structured cabling and CCTV Jeddah",
  ],
});

export const metadata: Metadata = {
  ...baseMeta,
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default:
      "Smart Technologies Jeddah | Telecom & IT, Solar & 380kV Power, Manpower KSA",
    template: "%s | Smart Technologies KSA",
  },
  applicationName: "Smart Technologies",
  authors: [{ name: "Smart Technologies", url: siteConfig.siteUrl }],
  creator: "Smart Technologies",
  publisher: "Smart Technologies",
  category: "Engineering, Telecommunications, Energy & Technical Staffing",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#021622] text-[#f3f8fb]">
        {/* Skip-to-content accessibility & Technical SEO landmark */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#42885d] focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-white"
        >
          Skip to main content
        </a>

        {/* Global Organization + LocalBusiness + WebSite Structured Data */}
        <JsonLd data={buildGlobalGraphSchema()} />

        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ConversionDock />
      </body>
    </html>
  );
}
