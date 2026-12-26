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
  {
    label: "Resources",
    href: "https://marlo.mlforge.in/marlo/data/personal-site-seo",
  },
] as const;

/** Primary conversion target — a sales conversation, not a download. */
export const CONTACT_HREF = "/support#contact";

export const WHATSAPP_HREF = `https://wa.me/918190099614?text=${encodeURIComponent(
  "Hi MLForge Studio, I would like to talk about a project.",
)}`;

export const BLOG_HREF =
  "https://marlo.mlforge.in/marlo/data/personal-site-seo";
