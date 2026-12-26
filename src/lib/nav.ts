export const SERVICES_NAV = [
  {
    label: "AI Platform",
    href: "https://mlforge.in",
    description: "Unified training and deployment for AI models",
  },
  {
    label: "SEO & AI CMO",
    href: "https://marlo.mlforge.in",
    description: "Hire an AI CMO for your SEO and GEO work",
  },
  {
    label: "Lead Management",
    href: "https://lead.mlforge.in",
    description: "Find, enrich and route new leads",
  },
] as const;

export const NAV = [
  { label: "Services", href: "#services", children: SERVICES_NAV },
  { label: "Company", href: "/company" },
  { label: "Support", href: "/support" },
  { label: "Resources", href: "/category/all" },
] as const;

/** Primary conversion target — a sales conversation, not a download. */
export const CONTACT_HREF = "/support#contact";
