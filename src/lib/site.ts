export const company = {
  name: "Vector Dynamics Aeroworks",
  legalName: "Vector Dynamics Aeroworks Private Limited",
  email: "jhaadityakumar367@gmail.com",
  phoneDisplay: "+91 98356 80146",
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

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (process.env.VERCEL_URL) return "https://" + process.env.VERCEL_URL;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const mainNav = [
  { href: "/engines", label: "Engines" },
  { href: "/ecu", label: "Engine Control" },
  { href: "/engineering", label: "Engineering" },
  { href: "/about", label: "About" },
] as const;
