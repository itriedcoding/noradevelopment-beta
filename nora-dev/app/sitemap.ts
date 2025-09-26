import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nora-dev.example.com";
  const paths = [
    "",
    "/services",
    "/services/discord-bots",
    "/services/websites",
    "/portfolio",
    "/pricing",
    "/about",
    "/contact",
  ];
  const now = new Date();
  return paths.map((p) => ({ url: base + p, lastModified: now }));
}
