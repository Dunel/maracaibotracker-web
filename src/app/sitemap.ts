import type { MetadataRoute } from "next";
import { empresa } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: empresa.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
