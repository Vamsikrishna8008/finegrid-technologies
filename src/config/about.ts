export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  shortBio: string;
  fullBio: string[];
  specialties: readonly string[];
  image?: string;
  linkedin?: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export const aboutPageContent = {
  bannerTitle: "About Us",
  bannerImage: "/images/about/banner.jpg",
  organizationHeading: "Organization",
  organizationParagraphs: [
    "Finegrid Technologies is a specialized engineering simulation consultancy providing advanced services including CFD Modelling, Finite Element Analysis (FEA), Piping Stress Analysis, Acoustic Analysis, Vibration, FIV/AIV, Flow Assurance, and Surge Analysis.",
    "Our expertise spans multiple sectors including Building & Construction, Infrastructure, Power, Water & Wastewater, Data Centers, and Oil & Gas. We partner closely with owners, EPC contractors, MEP consultants, and OEM suppliers to solve complex engineering challenges with accuracy and reliability.",
    "Driven by a multidisciplinary team of engineers, we combine rigorous physics-based simulation with practical design insight to optimize safety, performance, and lifecycle efficiency across every project.",
  ],
  videoPosterTitle: "Driving Engineering Excellence",
  videoDuration: "5:32",
  videoSrc: "",
  pillars: [
    {
      title: "Our Mission",
      description:
        "To deliver dependable, physics-driven engineering simulations that help clients mitigate risk, accelerate delivery, and build safer, higher-performing assets.",
    },
    {
      title: "Our Vision",
      description:
        "To be a trusted global simulation partner recognized for technical depth, responsive collaboration, and measurable engineering outcomes.",
    },
    {
      title: "Our Approach",
      description:
        "Every engagement pairs international code compliance with transparent validation, clear documentation, and actionable design recommendations.",
    },
  ] satisfies readonly AboutPillar[],
} as const;

export const teamPageContent = {
  bannerTitle: "Our Team",
  bannerImage: "/images/about/banner.jpg",
  intro:
    "Meet the engineering leaders and simulation specialists driving technical excellence at Finegrid Technologies. Replace these placeholder profiles in src/config/about.ts with your team details and photos.",
  members: [
    {
      id: "member-1",
      name: "Leadership Member 01",
      role: "Founder, Engineering Director",
      initials: "L1",
      shortBio:
        "Brings extensive experience in mechanical engineering, specializing in CFD, thermal systems, and industrial simulation strategy...",
      fullBio: [
        "Replace this placeholder biography with your actual Engineering Director's background, academic credentials, and years of industry experience.",
        "Highlight core technical domains such as computational fluid dynamics, multiphase flow, piping integrity, or major landmark projects led.",
      ],
      specialties: ["CFD Analysis", "Thermal Systems", "Technical Strategy"],
      image: "/images/team/member-1.jpg",
    },
    {
      id: "member-2",
      name: "Leadership Member 02",
      role: "Chief Executive Officer",
      initials: "L2",
      shortBio:
        "An engineering leader with a strong passion for solving complex industrial challenges through simulation-led design and client partnership...",
      fullBio: [
        "Replace this placeholder biography with your CEO's background, leadership experience, and vision for Finegrid Technologies.",
        "Include key achievements in client delivery, international expansion, and building multidisciplinary simulation teams.",
      ],
      specialties: ["Project Delivery", "EPC Advisory", "Business Growth"],
      image: "/images/team/member-2.jpg",
    },
    {
      id: "member-3",
      name: "Leadership Member 03",
      role: "Principal Piping & Vibration Engineer",
      initials: "L3",
      shortBio:
        "Leads pipe stress analysis, support design, FIV/AIV screening, and pulsation studies across power, water, and oil & gas projects...",
      fullBio: [
        "Replace this placeholder biography with your principal piping/vibration engineer's qualifications and code expertise (ASME B31.3, API 618/674/675, etc.).",
        "Add notable root cause investigations or complex troubleshooting engagements.",
      ],
      specialties: ["Pipe Stress", "FIV / AIV", "API 618 & 674"],
      image: "/images/team/member-3.jpg",
    },
    {
      id: "member-4",
      name: "Leadership Member 04",
      role: "Head of CFD & Acoustic Simulation",
      initials: "L4",
      shortBio:
        "Directs data center cooling studies, smoke evacuation modeling, chiller yard optimization, and environmental acoustic control...",
      fullBio: [
        "Replace this placeholder biography with your CFD and acoustics lead's background, publications, and project portfolio.",
        "Include specialization areas across buildings, infrastructure, and mission-critical data center facilities.",
      ],
      specialties: ["Data Center CFD", "Smoke Modeling", "Acoustics"],
      image: "/images/team/member-4.jpg",
    },
  ] satisfies readonly TeamMember[],
} as const;
