import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Placeholder case studies are excluded until approved (they are also noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", "/services", "/studio", "/contact"];
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
