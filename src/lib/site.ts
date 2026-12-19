export const company = {
  name: "Vector Dynamics Aeroworks",
  legalName: "Vector Dynamics Aeroworks Private Limited",
  email: "contact@vdaeroworks.com",
  founderEmail: "aditya@vdaeroworks.com",
  phoneDisplay: "+91 9835680146",
  phoneHref: "tel:+919835680146",
  address: {
    line1: "B-402, Suprabhat Apartment",
    line2: "South Office Para, Doranda",
    city: "Ranchi",
    region: "Jharkhand",
    country: "India",
  },
  philosophy: ["Big vision.", "Precise engineering.", "Honest product claims."],
} as const;

export const addressLines = [
  company.address.line1,
  company.address.line2,
  company.address.city + ", " + company.address.region,
  company.address.country,
];

/**
 * Canonical origin used for metadata, sitemap, robots and JSON-LD.
 * Order: NEXT_PUBLIC_SITE_URL -> VERCEL_PROJECT_PRODUCTION_URL (production alias on Vercel)
 * -> VERCEL_URL (preview deployments). localhost is only used in local development;
 * a production build without any of these logs a loud warning.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (process.env.VERCEL_URL) return "https://" + process.env.VERCEL_URL;
  if (process.env.NODE_ENV === "production") {
    console.warn(
      "[site] WARNING: NEXT_PUBLIC_SITE_URL is not set and no Vercel URL is available. Canonical URLs will point at http://localhost:3000. Set NEXT_PUBLIC_SITE_URL for production builds.",
    );
  }
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const mainNav = [
  { index: "01", href: "/engines", label: "Engines" },
  { index: "02", href: "/ecu", label: "Engine Control" },
  { index: "03", href: "/engineering", label: "Engineering" },
  { index: "04", href: "/about", label: "About" },
  { index: "05", href: "/about#founders", label: "Founders" },
] as const;
