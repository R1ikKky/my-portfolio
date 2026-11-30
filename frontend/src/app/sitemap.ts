import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  return ["/", "/projects", "/contact"].map((path) => ({ url: new URL(path, siteOrigin).href }));
}
