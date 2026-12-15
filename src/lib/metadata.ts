import type { Metadata } from "next";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Vector Dynamics Aeroworks",
      locale: "en_IN",
      url: path,
      title: title + " | Vector Dynamics Aeroworks",
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vector Dynamics Aeroworks — Indian aerospace propulsion" }],
    },
    twitter: {
      card: "summary_large_image",
      title: title + " | Vector Dynamics Aeroworks",
      description,
      images: [{ url: "/og-image.png", alt: "Vector Dynamics Aeroworks — Indian aerospace propulsion" }],
    },
  };
}
