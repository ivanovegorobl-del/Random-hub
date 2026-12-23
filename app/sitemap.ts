import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://random-hub-five.vercel.app";
  return [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/wheel`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/contest`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/movie`, lastModified: new Date(), priority: 0.8 },
  ];
}
