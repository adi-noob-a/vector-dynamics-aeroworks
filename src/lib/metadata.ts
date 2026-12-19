import type { Metadata } from "next";

export function pageMetadata({
  title,
  description,
  path,
  appendBrand = true,
}: {
  title: string;
  description: string;
  path: string;
  appendBrand?: boolean;
}): Metadata {
  const socialTitle = appendBrand ? title + " | Vector Dynamics Aeroworks" : title;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Vector Dynamics Aeroworks",
      locale: "en_IN",
      url: path,
      title: socialTitle,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vector Dynamics Aeroworks — Indian aerospace propulsion" }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: "/og-image.png", alt: "Vector Dynamics Aeroworks — Indian aerospace propulsion" }],
    },
  };
}
