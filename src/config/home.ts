export interface IndustryShowcaseItem {
  id: string;
  label: string;
  title: string;
  description: string;
  href: string;
  image?: string;
}

export interface KeyServiceItem {
  title: string;
  href: string;
}

export interface HighlightStat {
  id: "projects" | "countries" | "experience" | "professionals";
  value: string;
  label: string;
}

export interface FeaturedProjectItem {
  id: string;
  title: string;
  category: string;
  href: string;
  image?: string;
  accent: string;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  abbr: string;
  color: string;
  image?: string;
}

export interface FeaturedInItem {
  id: string;
  publication: string;
  title: string;
  excerpt: string;
  href: string;
  image?: string;
  tag: string;
}

export interface OfficeLocation {
  id: string;
  title: string;
  companyName: string;
  addressLines: readonly string[];
  phones: readonly string[];
  email: string;
}

export const industryShowcaseItems: readonly IndustryShowcaseItem[] = [
  {
    id: "building",
    label: "Building & Construction",
    title: "Building & Construction",
    description:
      "Finegrid Technologies delivers engineering analysis solutions supporting architects, MEP consultants, and contractors in high-performance building and infrastructure projects. Services cover CFD thermal comfort, smoke and evacuation modeling, car park and tunnel ventilation, chiller yard optimization, FEA analysis, structural fire analysis, pipe stress analysis, and acoustic control.",
    href: "/services#building",
    image: "/images/industries/building.jpg",
  },
  {
    id: "oil-gas",
    label: "Oil, Gas & Power",
    title: "Oil, Gas & Power",
    description:
      "Comprehensive simulation and mechanical integrity consulting for upstream, midstream, downstream, and power generation assets. Our engineering workflows address pipe stress and surge analysis, FIV/AIV screening, API 618/674/675 pulsation studies, root cause investigations, and equipment vibration control to ensure safe, reliable operation.",
    href: "/services#oil-gas",
    image: "/images/industries/oil-gas.jpg",
  },
  {
    id: "water",
    label: "Waste Water Treatment & Process Plant",
    title: "Waste Water Treatment & Process Plant",
    description:
      "Hydraulic, thermal, and structural analysis tailored for water transmission networks, treatment facilities, pumping stations, and industrial process plants. We optimize flow distribution, surge protection, pump intake design, piping flexibility, and structural reliability to minimize downtime and lifecycle costs.",
    href: "/services#water",
    image: "/images/industries/water.jpg",
  },
  {
    id: "data-center",
    label: "Data Center",
    title: "Data Center",
    description:
      "Mission-critical airflow, thermal management, and piping reliability engineering for hyperscale and enterprise data centers. From white-space CFD cooling optimization and generator yard exhaust dispersion to chilled-water piping stress and acoustic compliance, we help protect uptime and energy efficiency.",
    href: "/services#data-center",
    image: "/images/industries/data-center.jpg",
  },
] as const;

export const keyServices: readonly KeyServiceItem[] = [
  { title: "CFD Analysis", href: "/services#cfd-analysis" },
  { title: "FEA Analysis", href: "/services#fea-analysis" },
  { title: "Root Cause Analysis", href: "/services#root-cause-analysis" },
  {
    title: "API 618, API 674, API 675 Pulsation & Vibration Analysis",
    href: "/services#api-analysis",
  },
  { title: "Acoustic Analysis", href: "/services#acoustic-vibration" },
  { title: "Pipe Stress Analysis & Support Design", href: "/services#pipe-stress" },
] as const;

export const aboutContent = {
  heading: "About Us",
  description:
    "Finegrid Technologies is a specialized engineering simulation consultancy delivering advanced CFD modeling, finite element analysis, piping stress analysis, acoustic and vibration studies, FIV/AIV evaluation, flow assurance, and surge analysis. Our multidisciplinary team partners with owners, EPC contractors, consultants, and OEM suppliers across building, infrastructure, power, water, data center, and oil & gas sectors to solve complex engineering challenges with precision.",
  ctaLabel: "Read More",
  ctaHref: "/about",
  videoPosterTitle: "Driving Engineering Excellence",
  videoDuration: "5:32",
  videoSrc: "",
} as const;

export const highlightsContent = {
  heading: "Key Highlights",
  description:
    "Engineering Simulation Consultants for Advanced CFD, FEA, Piping, Vibration & Acoustic Analysis to Help Solve Complex Engineering Problems",
  stats: [
    { id: "projects", value: "1200+", label: "Projects Completed" },
    { id: "countries", value: "15+", label: "Countries Served" },
    { id: "experience", value: "10+", label: "Years of Experience" },
    { id: "professionals", value: "50+", label: "Professionals" },
  ] satisfies readonly HighlightStat[],
} as const;

export const featuredProjects: readonly FeaturedProjectItem[] = [
  {
    id: "data-center-cooling",
    title: "Hyperscale Data Center CFD",
    category: "Data Center",
    href: "/case-studies#data-center",
    accent: "from-slate-800 via-sky-950 to-slate-950",
  },
  {
    id: "hydro-intake",
    title: "Hydro Power Intake Study",
    category: "Power & Water",
    href: "/case-studies#water",
    accent: "from-emerald-950 via-teal-900 to-slate-950",
  },
  {
    id: "offshore-piping",
    title: "Offshore Platform Piping",
    category: "Oil & Gas",
    href: "/case-studies#oil-gas",
    accent: "from-sky-950 via-blue-950 to-slate-950",
  },
  {
    id: "iconic-tower",
    title: "Landmark Tower Ventilation",
    category: "Building & Construction",
    href: "/case-studies#building",
    accent: "from-teal-900/90 via-slate-900 to-slate-950",
  },
  {
    id: "modular-dc",
    title: "Modular Data Center Yard",
    category: "Data Center",
    href: "/case-studies#data-center",
    accent: "from-zinc-800 via-slate-900 to-black",
  },
  {
    id: "water-plant",
    title: "Wastewater Treatment Plant",
    category: "Water & Process",
    href: "/case-studies#water",
    accent: "from-cyan-950 via-slate-900 to-slate-950",
  },
  {
    id: "industrial-terminal",
    title: "Process Terminal Surge Study",
    category: "Oil & Gas",
    href: "/case-studies#oil-gas",
    accent: "from-blue-950 via-slate-900 to-slate-950",
  },
] as const;

export const clientLogos: readonly ClientLogoItem[] = [
  { id: "c1", name: "Energy Partner 01", abbr: "EP1", color: "text-blue-700" },
  { id: "c2", name: "Industrial Group 02", abbr: "IG2", color: "text-emerald-700" },
  { id: "c3", name: "Infrastructure Corp 03", abbr: "IC3", color: "text-orange-600" },
  { id: "c4", name: "Water Systems 04", abbr: "WS4", color: "text-cyan-700" },
  { id: "c5", name: "Global EPC 05", abbr: "GE5", color: "text-slate-900" },
  { id: "c6", name: "MEP Advisors 06", abbr: "MA6", color: "text-zinc-800" },
  { id: "c7", name: "Design Partners 07", abbr: "DP7", color: "text-neutral-900" },
  { id: "c8", name: "Power Utilities 08", abbr: "PU8", color: "text-indigo-800" },
  { id: "c9", name: "Data Infra 09", abbr: "DI9", color: "text-lime-700" },
  { id: "c10", name: "Tech Campus 10", abbr: "TC10", color: "text-sky-700" },
  { id: "c11", name: "Process Works 11", abbr: "PW11", color: "text-rose-700" },
  { id: "c12", name: "Marine Energy 12", abbr: "ME12", color: "text-violet-700" },
  { id: "c13", name: "Hydro Solutions 13", abbr: "HS13", color: "text-teal-700" },
  { id: "c14", name: "Cooling Systems 14", abbr: "CS14", color: "text-blue-800" },
  { id: "c15", name: "Refinery Ops 15", abbr: "RO15", color: "text-amber-700" },
  { id: "c16", name: "BuildTech 16", abbr: "BT16", color: "text-slate-800" },
] as const;

export const featuredInItems: readonly FeaturedInItem[] = [
  {
    id: "feature-1",
    publication: "MEP Review",
    tag: "FEATURED ARTICLE",
    title: "Engineering excellence: Unraveling the power of CFD in modern facilities",
    excerpt:
      "An inside look at how Finegrid Technologies leverages advanced CFD and numerical simulation techniques to resolve thermal, ventilation, and piping challenges across complex projects.",
    href: "/resources#mep-feature",
  },
  {
    id: "feature-2",
    publication: "FIV / AIV Forum",
    tag: "CONFERENCE PAPER",
    title: "Preventing piping fatigue through coupled FIV and AIV screening",
    excerpt:
      "Key engineering findings presented by our simulation team on eliminating high-frequency vibration risks in petrochemical and power piping networks.",
    href: "/resources#fiv-aiv-forum",
  },
  {
    id: "feature-3",
    publication: "Data Center Digest",
    tag: "CASE HIGHLIGHT",
    title: "Designing resilient airflow architectures for high-density data halls",
    excerpt:
      "How transient CFD modeling validates cooling redundancy during power outages and optimizes PUE before commissioning begins.",
    href: "/resources#dc-digest",
  },
] as const;

export const officeLocations: readonly OfficeLocation[] = [
  {
    id: "global-hq",
    title: "Global Sales Office",
    companyName: "Finegrid Technologies Private Limited",
    addressLines: [
      "Update your office street address",
      "City, State / Region, Postal Code",
    ],
    phones: ["+91 00000 00000"],
    email: "info@finegridtechnologies.com",
  },
  {
    id: "india-office",
    title: "India Engineering Center",
    companyName: "Finegrid Technologies Private Limited",
    addressLines: [
      "Update your engineering center address",
      "Hyderabad / Bengaluru / NCR, India",
    ],
    phones: ["+91 00000 00000"],
    email: "info@finegridtechnologies.com",
  },
] as const;
