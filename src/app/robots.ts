import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/admin/login"],
    },
    sitemap: "https://vervevector.digital/sitemap.xml",
  };
}