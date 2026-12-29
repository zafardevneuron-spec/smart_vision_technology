# Smart Technologies (`smaartvision.com`) — Web Platform

Modern, clean-architecture corporate website for **Smart Technologies** (Jeddah, Saudi Arabia), engineered on **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion**.

## Design & Architecture Principles
- **Smart Vision Core Palette**: Deep Prussian Teal (`#003751` / `#021622`), Smart Vision Forest Emerald (`#42885d`), Slate (`#425c68`), and high-contrast pure white (`#FFFFFF`) & ice-slate (`#F2F6F8`) architectural surfaces.
- **Swiss / Editorial Enterprise UI**: Sharp `0px` architectural corners, `1px` hairline grid dividers, sequential dossier indexing (`/ 01` .. `/ 05`), `Manrope` + `DM Sans` editorial typography, and full-bleed 50/50 discipline splits.
- **Single Source of Truth Data Layer**: All 9 pages of the official **Smart Technologies Company Profile PDF** are structured cleanly in `src/data/profile.ts` and `src/config/site.ts`.
- **Legacy `smaartvision.com` Redirects**: Pre-configured in `next.config.ts` (`/our-services`, `/service`, `/telecom-services`, `/energies-solution`, `/activities`, `/manpower`, `/technical-staff`) for zero-downtime SEO preservation upon domain merge/cutover.

## Routes
- `/` — Executive Home Overview
- `/about` — About Us, Mission, Vision, How We Work & Values
- `/services` — What We Do (3 Integrated Service Lines)
- `/services/telecom-it` — Telecom, Wireless, CCTV, Cloud, Managed IT & Call Centers
- `/services/energy-power` — Solar World Solutions & 380kV/110kV Power Infrastructure Works
- `/services/manpower` — Manpower & Technical Staffing across 12 Sectors
- `/partners-customers` — 11 Partners & 12 Enterprise Customers (NEOM, stc, Cisco, L&T, etc.)
- `/contact` — Jeddah Headquarters & Project Consultation Desk

## Local Development & Production Build

```bash
npm install
npm run dev      # Start local dev server on http://localhost:3000
npm run build    # Verify full production build & route prerendering
npm run start    # Serve production build
```

## Custom Domain & Merge Configuration
Set environment variables when deploying to a standalone domain or cutting over `smaartvision.com`:

```env
NEXT_PUBLIC_SITE_DOMAIN=your-domain.com
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```
