import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://openinvento.github.io/landingpage";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/privacy/`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
