import type { MetadataRoute } from "next";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  if (!base) return [];

  return navigation.map(({ href }) => ({ url: new URL(href, base).href }));
}
