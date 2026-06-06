import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://plottedapp.com",
      lastModified: new Date("2026-06-06"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://plottedapp.com/privacy",
      lastModified: new Date("2026-06-06"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://plottedapp.com/terms",
      lastModified: new Date("2026-06-06"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
