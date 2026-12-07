import type { MetadataRoute } from "next";
import { SERVICES_DATA, SITE_URL } from "@/lib/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...SERVICES_DATA.map((service) => ({
      url: `${SITE_URL}${service.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
