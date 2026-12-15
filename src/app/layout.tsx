import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { company, siteUrl } from "@/lib/site";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", axes: ["wdth"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", weight: ["400", "500"], display: "swap" });

const description =
  "Vector Dynamics Aeroworks is an Indian aerospace propulsion company developing mini jet engines (AS-100, 1,000 N class; AS-20, 190 N class) and engine control units for unmanned aircraft.";

export const viewport: Viewport = {
  themeColor: "#060a13",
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
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Vector Dynamics Aeroworks" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  alternateName: company.name,
  url: siteUrl,
  logo: siteUrl + "/brand/vda-mark-512.png",
  email: company.email,
  telephone: "+91-9835680146",
  description,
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
    areaServed: "Worldwide",
    availableLanguage: ["en", "hi"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={archivo.variable + " " + inter.variable + " " + mono.variable}>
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
