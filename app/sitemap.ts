import type { MetadataRoute } from "next";
import { PRIMARY_SITE_URL } from "./seo/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: PRIMARY_SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${PRIMARY_SITE_URL}/CV.pdf`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${PRIMARY_SITE_URL}/llms.txt`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
