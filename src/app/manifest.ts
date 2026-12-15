import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vector Dynamics Aeroworks",
    short_name: "Aeroworks",
    description: "Indian aerospace propulsion: mini jet engines and engine control units.",
    start_url: "/",
    display: "browser",
    background_color: "#050B16",
    theme_color: "#050B16",
    icons: [
      { src: "/brand/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
