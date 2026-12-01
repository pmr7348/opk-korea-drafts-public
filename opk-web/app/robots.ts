import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/404-preview", "/quote/complete"] }, sitemap: "https://opk.co.kr/sitemap.xml" };
}
