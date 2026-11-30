import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  return ["/", "/projects"].map((path) => ({ url: new URL(path, siteOrigin).href }));
}
