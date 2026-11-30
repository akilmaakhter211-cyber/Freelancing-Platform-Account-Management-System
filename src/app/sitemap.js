import { siteUrl } from "@/lib/seo";

export default function sitemap() {
  return [
    {
      url: new URL("/", `${siteUrl}/`).toString(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: new URL("/marketplace", `${siteUrl}/`).toString(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: new URL("/services", `${siteUrl}/`).toString(),
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];
}
