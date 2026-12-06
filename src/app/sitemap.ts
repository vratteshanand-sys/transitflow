import { siteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";


const routes = ["", "/trips", "/map", "/alerts", "/profile"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "hourly",
    priority: route === "" ? 1 : 0.7,
  }));
}
