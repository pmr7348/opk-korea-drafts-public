import type { MetadataRoute } from "next";
import { allPages } from "@/content/site";
import { cases } from "@/content/misc";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://opk.co.kr";
  const paths = new Set(allPages.filter((p) => !p.soon && !p.path.includes("#") && !["/404-preview", "/search", "/quote/complete"].includes(p.path)).map((p) => p.path));
  cases.forEach((c) => paths.add(`/cases/${c.id}`));
  return [...paths].map((p) => ({ url: base + p, changeFrequency: "monthly", priority: p === "/" ? 1 : p.startsWith("/doors") ? 0.8 : 0.5 }));
}
