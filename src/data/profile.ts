/**
 * Single Source of Truth — Extracted 100% faithfully from the 9-page
 * Smart Technologies (smaartvision.com) Company Profile PDF.
 */

export interface ServiceDiscipline {
  id: "telecom-it" | "energy-power" | "manpower";
  index: string;
  code: string;
  title: string;
  editorialPrefix: string;
  editorialItalic: string;
  href: string;
  image: string;
  imageCaption: string;
  shortSummary: string;
  fullIntro: string;
  highlights: { label: string; anchor: string }[];
  metrics: { value: string; label: string }[];
}

export const companyOverview = {
  lead: "Smart Technologies is a Jeddah-based services company. We deliver telecom and IT solutions, energy and power works, and skilled manpower for businesses and projects in Saudi Arabia.",
  serviceLinesNote:
    "Three service lines, available separately or together on one project.",
  mission: {
    title: "Our mission",
    body: "To provide the highest sustainable quality of service to the sectors we work in, keep customers satisfied, and create value for clients, partners and suppliers.",
  },
  vision: {
    title: "Our vision",
    body: "To be the first choice of customers for civil, maintenance and contracting services, while continuing to develop our workforce.",
  },
  howWeWork: [
    {
      step: "01",
      title: "Understanding",
      description:
        "We study your business and its needs until the obstacles and opportunities are clear.",
    },
    {
      step: "02",
      title: "Invested",
      description:
        "Our leadership backs each project, and the assigned team takes ownership of the result.",
    },
    {
      step: "03",
      title: "Tailored",
      description:
        "Our range of services can be shaped to your goals, your business or a single project.",
    },
  ],
  values: [
    {
      name: "Strong work ethic",
      detail: "Disciplined execution across demanding field, network, and civil schedules.",
    },
    {
      name: "Dependability",
      detail: "Consistent delivery for mission-critical telecom, power, and site operations.",
    },
    {
      name: "Responsibility",
      detail: "Direct accountability from project leadership through to on-site technicians.",
    },
    {
      name: "Positive attitude",
      detail: "Constructive problem-solving when navigating complex site constraints.",
    },
    {
      name: "Adaptability",
      detail: "Flexible scope alignment for single-site works or multi-region rollouts.",
    },
    {
      name: "Honesty & integrity",
      detail: "Transparent commercial terms, clear reporting, and long-term client trust.",
    },
  ],
  valuesRawStatement:
    "Strong work ethic, dependability, responsibility, a positive attitude, adaptability, honesty and integrity.",
};

export const serviceDisciplines: ServiceDiscipline[] = [
  {
    id: "telecom-it",
    index: "01",
    code: "SMART / TELECOM & IT",
    title: "Telecom and IT services",
    editorialPrefix: "Smart",
    editorialItalic: "Telecom & IT.",
    href: "/services/telecom-it",
    image: "/images/discipline-telecom.jpg",
    imageCaption: "STRUCTURED CABLING · MICROWAVE PTP · CLOUD & NOC",
    shortSummary:
      "Design, installation and support of the networks and systems a business runs on.",
    fullIntro:
      "We connect sites, run networks and keep IT systems available, from structured cabling inside a building to microwave links between locations — alongside the cloud, IT, and call center systems that sit on top of the network.",
    highlights: [
      { label: "Managed network services", anchor: "/services/telecom-it#managed-network" },
      { label: "Wireless & fiber solutions", anchor: "/services/telecom-it#wireless" },
      { label: "CCTV & access integration", anchor: "/services/telecom-it#cctv" },
      { label: "Managed IT & helpdesk", anchor: "/services/telecom-it#managed-it" },
      { label: "Cloud design, migration & security", anchor: "/services/telecom-it#cloud" },
      { label: "Call center technology consultancy", anchor: "/services/telecom-it#call-center" },
    ],
    metrics: [
      { value: "24/7", label: "Monitoring, recording & network care" },
      { value: "6", label: "Integrated network & IT practice areas" },
    ],
  },
  {
    id: "energy-power",
    index: "02",
    code: "SMART / ENERGY & POWER",
    title: "Energy and power",
    editorialPrefix: "Smart",
    editorialItalic: "Energy & Power.",
    href: "/services/energy-power",
    image: "/images/discipline-energy.jpg",
    imageCaption: "SOLAR WORLD PARTNERSHIP · 380 KV & 110 KV SUBSTATIONS · EPC",
    shortSummary:
      "Solar systems, plus electrical and civil works on power infrastructure.",
    fullIntro:
      "We provide solar energy systems for homes, businesses and industry in partnership with Solar World, and carry out medium and high voltage electrical and civil infrastructure works across Saudi Arabia.",
    highlights: [
      { label: "On-grid, off-grid & hybrid solar", anchor: "/services/energy-power#solar-solutions" },
      { label: "Substation works (380 kV & 110 kV)", anchor: "/services/energy-power#power-infrastructure" },
      { label: "Power transmission civil & electrical", anchor: "/services/energy-power#power-infrastructure" },
      { label: "Overhead lines & underground EPC", anchor: "/services/energy-power#power-infrastructure" },
      { label: "Power plant maintenance & tower painting", anchor: "/services/energy-power#power-infrastructure" },
      { label: "Rural electrification & T&D material", anchor: "/services/energy-power#power-infrastructure" },
    ],
    metrics: [
      { value: "380 kV", label: "& 110 kV substation installations" },
      { value: "EPC", label: "Overhead lines & underground cables" },
    ],
  },
  {
    id: "manpower",
    index: "03",
    code: "SMART / MANPOWER & STAFF",
    title: "Manpower and project staff",
    editorialPrefix: "Smart",
    editorialItalic: "Workforce.",
    href: "/services/manpower",
    image: "/images/discipline-manpower.jpg",
    imageCaption: "ENGINEERS · CONSTRUCTION MANAGERS · 12 INDUSTRY SECTORS",
    shortSummary:
      "Temporary and permanent staff, from skilled labor to construction managers.",
    fullIntro:
      "We supply temporary and permanent staff, and support clients with recruitment, outsourcing and consultancy across twelve key commercial, industrial and infrastructure sectors.",
    highlights: [
      { label: "Construction managers", anchor: "/services/manpower#roles" },
      { label: "Engineers & project managers", anchor: "/services/manpower#roles" },
      { label: "Site & technical supervisors", anchor: "/services/manpower#roles" },
      { label: "Skilled labor & technical staff", anchor: "/services/manpower#technical-staff" },
      { label: "12 staffed industry sectors", anchor: "/services/manpower#sectors" },
      { label: "Event organizers & operations staff", anchor: "/services/manpower#roles" },
    ],
    metrics: [
      { value: "12", label: "Core sectors staffed across KSA" },
      { value: "5", label: "Specialist leadership & field tiers" },
    ],
  },
];

/* Page 4 & 5 — Telecom, Cloud, IT & Call Centers Detailed Data */
export const telecomPageData = {
  networkIntro:
    "We connect sites, run networks and keep IT systems available, from structured cabling inside a building to microwave links between locations.",
  systemsIntro:
    "The systems that sit on top of the network, planned, moved and supported by one team.",
  networkServices: [
    {
      id: "managed-network",
      index: "01",
      title: "Managed network services",
      summary:
        "The wired foundation: cabling, equipment and day-to-day operation of your network.",
      capabilities: [
        "Structured cabling",
        "Routing and switching",
        "Network operations",
        "Cabling and networking works",
      ],
    },
    {
      id: "wireless",
      index: "02",
      title: "Wireless solutions",
      summary:
        "Connectivity within and between sites, including places where cable is not practical.",
      capabilities: [
        "Wireless solutions",
        "Fiber optic internet",
        "Microwave connectivity",
        "Point-to-point (PTP) links",
        "Network security solutions",
      ],
    },
    {
      id: "cctv",
      index: "03",
      title: "CCTV surveillance",
      summary:
        "Camera systems that can be watched live, reviewed later and tied to door access.",
      capabilities: [
        "Remote viewing on mobile devices",
        "24/7 monitoring and recording",
        "Cloud storage and retrieval of footage",
        "Integration with access control systems",
      ],
    },
  ],
  itCloudServices: [
    {
      id: "managed-it",
      index: "04",
      title: "Managed IT service",
      summary:
        "Ongoing care of your IT systems, with support for the people who use them.",
      capabilities: [
        "Proactive monitoring and maintenance",
        "Helpdesk support",
        "Data backup and disaster recovery",
        "IT consulting and strategic planning",
        "Compliance and regulatory adherence",
      ],
    },
    {
      id: "cloud",
      index: "05",
      title: "Cloud solutions",
      summary: "Support at each stage of a move to the cloud.",
      capabilities: ["Cloud design", "Cloud migration", "Cloud security"],
    },
    {
      id: "call-center",
      index: "06",
      title: "Call center technology consultancy",
      summary:
        "A review of how your call center technology performs today and what to change.",
      capabilities: [
        "Assessment of current technology infrastructure",
        "Identification of areas to improve and optimize",
      ],
    },
  ],
};

/* Page 6 — Energy and Power Detailed Data */
export const energyPageData = {
  intro:
    "We provide solar energy systems for homes, businesses and industry, and carry out medium and high voltage works.",
  solarPartnership: "Offered in partnership with Solar World.",
  solarSolutions: [
    "On-grid solar systems",
    "Off-grid and hybrid solar systems",
    "Solar flood and street lights",
    "Solar water pumping for farms and industry",
    "Off-grid solar with road cameras",
  ],
  installationSitesIntro: "Solar for a range of sites and structures.",
  installationSites: [
    "Rooftops",
    "Ground surfaces",
    "Telecom towers",
    "Single-axis trackers",
    "Sign boards",
    "Traffic signals",
  ],
  powerInfrastructureWorks: [
    {
      code: "01",
      scope: "Substation works",
      specification: "Electrical installation at 380 kV and 110 kV",
      tag: "HIGH VOLTAGE",
    },
    {
      code: "02",
      scope: "Power transmission lines",
      specification: "Civil and electrical works",
      tag: "CIVIL & ELECTRICAL",
    },
    {
      code: "03",
      scope: "Overhead lines and underground cables",
      specification: "Engineering, procurement and construction (EPC)",
      tag: "TURNKEY EPC",
    },
    {
      code: "04",
      scope: "Power plants",
      specification: "Cleaning and maintenance",
      tag: "OPERATIONS & O&M",
    },
    {
      code: "05",
      scope: "Towers",
      specification: "Tower painting",
      tag: "ASSET PROTECTION",
    },
    {
      code: "06",
      scope: "Rural electrification",
      specification: "Electrification works in rural areas",
      tag: "GRID EXPANSION",
    },
    {
      code: "07",
      scope: "Material supply",
      specification: "Trading in transmission and distribution material",
      tag: "T&D SUPPLY",
    },
  ],
};

/* Page 7 — Manpower and Technical Staff Detailed Data */
export const manpowerPageData = {
  intro:
    "We supply temporary and permanent staff, and support clients with recruitment, outsourcing and consultancy.",
  engagementModes: [
    {
      code: "01",
      title: "Temporary & Project Mobilization",
      detail: "Rapid deployment of site-ready personnel matched to project milestones.",
    },
    {
      code: "02",
      title: "Permanent Recruitment",
      detail: "Vetted engineering, supervisory, and operational hires for long-term roles.",
    },
    {
      code: "03",
      title: "Workforce Outsourcing",
      detail: "Managed staffing operations reducing administrative and compliance overhead.",
    },
    {
      code: "04",
      title: "Workforce Consultancy",
      detail: "Technical staffing strategy, team structuring, and resource planning.",
    },
  ],
  sectors: [
    "Construction",
    "Maintenance",
    "Manufacturing",
    "Transportation",
    "Healthcare",
    "Hospitality",
    "Food and beverages",
    "Retail",
    "Trading",
    "Packaging",
    "Cleaning",
    "Events and parties",
  ],
  roles: [
    {
      code: "01",
      role: "Construction managers",
      description: "Managers for construction projects",
    },
    {
      code: "02",
      role: "Engineers and managers",
      description: "Technical and project positions",
    },
    {
      code: "03",
      role: "Supervisors",
      description: "Supervision of site and technical teams",
    },
    {
      code: "04",
      role: "Skilled labor",
      description: "Construction workers and technical staff",
    },
    {
      code: "05",
      role: "Event organizers",
      description: "Staff for events and parties",
    },
  ],
  technicalStaffSpotlight: {
    heading: "What our technical staff do",
    description:
      "They develop new applications and systems, carry out research, analysis and testing, and plan ways to improve the technical side of a project.",
    pillars: [
      "Application & system development",
      "Technical research & analysis",
      "Rigorous system testing",
      "Project technical optimization",
    ],
  },
};

/* Page 8 — Partners and Customers Detailed Data */
export interface EcosystemOrg {
  name: string;
  sector: string;
  monogram: string;
}

export const ecosystemData = {
  intro:
    "Organizations we work with across telecom, technology, construction, retail and hospitality.",
  partners: [
    { name: "stc", sector: "Telecom Operator", monogram: "stc" },
    { name: "Mobily", sector: "Telecom & Digital Infrastructure", monogram: "MB" },
    { name: "GO Telecom", sector: "Etihad Atheeb Telecom", monogram: "GO" },
    { name: "Cisco", sector: "Enterprise Networking & Security", monogram: "CS" },
    { name: "Cyberia", sector: "Internet & Managed Connectivity", monogram: "CY" },
    { name: "Smart Networks", sector: "Network Infrastructure", monogram: "SN" },
    { name: "Evamp & Saanga", sector: "Digital & Telecom Solutions", monogram: "E&S" },
    { name: "LEBA", sector: "Technology & Contracting Partner", monogram: "LB" },
    { name: "Sohoby", sector: "Cloud & Enterprise IT", monogram: "SH" },
    { name: "Koraspond", sector: "Technology & Communications", monogram: "KR" },
    { name: "Khazana Enterprise", sector: "Enterprise Solutions", monogram: "KE" },
  ] as EcosystemOrg[],
  customers: [
    { name: "NEOM", sector: "Giga-Project & Regional Development", monogram: "NEOM" },
    { name: "Larsen & Toubro", sector: "EPC & Heavy Infrastructure", monogram: "L&T" },
    { name: "Al Bawani", sector: "Construction & Contracting", monogram: "AB" },
    { name: "BinDawood", sector: "Retail & Hypermarkets", monogram: "BD" },
    { name: "Jamjoom Pharma", sector: "Pharmaceutical Manufacturing", monogram: "JP" },
    { name: "Fakieh", sector: "Hospitality, Leisure & Enterprise", monogram: "FK" },
    { name: "Mövenpick", sector: "International Hospitality", monogram: "MP" },
    { name: "Almaviva", sector: "Digital Innovation & IT Services", monogram: "AV" },
    { name: "Freyssinet Saudi Arabia", sector: "Specialized Civil Engineering", monogram: "FSA" },
    { name: "Amjad Investments", sector: "Investment & Real Estate", monogram: "AI" },
    { name: "Super Connexion", sector: "Communications & Technical Services", monogram: "SC" },
    {
      name: "King Abdullah bin Abdulaziz Endowment for His Parents",
      sector: "Institutional & Endowment Projects",
      monogram: "KAE",
    },
  ] as EcosystemOrg[],
};

