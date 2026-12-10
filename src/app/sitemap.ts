import type { MetadataRoute } from "next";
import { apps } from "@/data/apps";
import { serviceLinks } from "@/data/services";
import { site } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.domain}/`, changeFrequency: "monthly", priority: 1 },
    ...serviceLinks.map((s) => ({
      url: `${site.domain}/${s.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...apps.map((app) => ({
      // Trailing slash matches the static export (trailingSlash: true) and its canonicals.
      url: `${site.domain}/portfolio/${app.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
