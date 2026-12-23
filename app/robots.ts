import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const domain = "random-hub-five.vercel.app";
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${domain}/sitemap.xml`,
  };
}
