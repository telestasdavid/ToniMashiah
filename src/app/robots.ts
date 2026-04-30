import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/studio/", "/*/search"] },
      // Block aggressive AI scrapers from training on the proprietary recipes.
      { userAgent: ["GPTBot", "CCBot", "ClaudeBot", "Bytespider"], disallow: "/" },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
