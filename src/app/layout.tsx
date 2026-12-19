import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { company, siteUrl } from "@/lib/site";
import { founders } from "@/lib/founders";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const description =
  "Vector Dynamics Aeroworks is an Indian aerospace propulsion company developing mini jet engines (AS-100, 1,000 N class; AS-20, 190 N class) and engine control units for unmanned aircraft.";

export const viewport: Viewport = {
  themeColor: "#050B16",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vector Dynamics Aeroworks | Indian Drone Propulsion & Engine Control",
    template: "%s | Vector Dynamics Aeroworks",
  },
  description,
  applicationName: company.name,
  keywords: [
    "mini jet engine India",
    "drone jet engine",
    "UAV propulsion India",
    "micro turbine engine",
    "engine control unit",
    "ECU for jet engine",
    "indigenous aerospace propulsion",
    "Vector Dynamics Aeroworks",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_IN",
    url: "/",
    title: "Vector Dynamics Aeroworks | Indian Drone Propulsion & Engine Control",
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vector Dynamics Aeroworks — Indian aerospace propulsion" }],
  },
  twitter: { card: "summary_large_image", images: [{ url: "/og-image.png", alt: "Vector Dynamics Aeroworks — Indian aerospace propulsion" }] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  alternateName: company.name,
  url: siteUrl,
  logo: siteUrl + "/brand/icon-512.png",
  email: company.email,
  telephone: "+91-9835680146",
  description,
  founder: founders.map((f) => ({
    "@type": "Person",
    name: f.name,
    jobTitle: f.role,
    email: f.email,
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.line1 + ", " + company.address.line2,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: company.email,
    telephone: "+91-9835680146",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={sans.variable + " " + mono.variable}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
        />
      </body>
    </html>
  );
}
