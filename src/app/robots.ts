import type { MetadataRoute } from "next";
import { empresa } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${empresa.url}/sitemap.xml`,
  };
}
