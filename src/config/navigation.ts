export interface NavLinkItem {
  label: string;
  href: string;
  children?: readonly { label: string; href: string }[];
}

export const mainNavLinks: readonly NavLinkItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/our-team" },
    ],
  },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Clients", href: "/clients" },
  { label: "Resources", href: "/resources" },
] as const;

export const heroIndustries = [
  { id: "building", label: "Building & Construction", href: "/services#building" },
  { id: "oil-gas", label: "Oil, Gas & Power", href: "/services#oil-gas" },
  { id: "water", label: "Waste Water Treatment & Process Plant", href: "/services#water" },
  { id: "data-center", label: "Data Center", href: "/services#data-center" },
] as const;

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: readonly FooterLinkItem[];
}

export const footerSections: readonly FooterSection[] = [
  {
    title: "About Us",
    links: [
      { label: "Clients", href: "/clients" },
      { label: "Company", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Team", href: "/our-team" },
      { label: "Career", href: "/about#careers" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "CFD Analysis", href: "/services#cfd-analysis" },
      { label: "FEA Analysis", href: "/services#fea-analysis" },
      { label: "Root Cause Analysis", href: "/services#root-cause-analysis" },
      { label: "API 618, API 674 & API 675", href: "/services#api-analysis" },
      { label: "Acoustic Analysis & Vibration Control Services", href: "/services#acoustic-vibration" },
      { label: "Pipe Stress And Support Design", href: "/services#pipe-stress" },
    ],
  },
  {
    title: "Location",
    links: [
      { label: "India", href: "/contact#india" },
      { label: "UAE", href: "/contact#uae" },
      { label: "KSA", href: "/contact#ksa" },
      { label: "USA", href: "/contact#usa" },
    ],
  },
  {
    title: "Case Studies",
    links: [
      { label: "Building & Construction", href: "/case-studies#building" },
      { label: "Data Centers", href: "/case-studies#data-center" },
      { label: "Power, Oil & Gas", href: "/case-studies#oil-gas" },
      { label: "Waste Water & Process Plants", href: "/case-studies#water" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Best Practices Handbook", href: "/resources#handbook" },
    ],
  },
] as const;

export const footerLegalLinks: readonly FooterLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;