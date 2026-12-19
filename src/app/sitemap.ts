import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const routes = [
  "",
  "/engines",
  "/engines/as-100",
  "/engines/as-20",
  "/ecu",
  "/engineering",
  "/partners",
  "/about",
  "/contact",
  "/privacy",
  "/legal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(process.env.BUILD_DATE ?? "2026-12-19");
  return routes.map((r) => ({
    url: siteUrl + r,
    lastModified,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : r.startsWith("/engines") || r === "/ecu" || r === "/partners" ? 0.8 : 0.5,
  }));
}
