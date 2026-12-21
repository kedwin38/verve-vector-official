import { MetadataRoute } from "next";

const baseUrl = "https://vervevector.digital";

const staticRoutes = [
  "",
  "/services",
  "/services/custom-software",
  "/services/business-systems",
  "/services/web-solutions",
  "/services/ai-automation",
  "/services/cloud-solutions",
  "/services/integrations",
  "/industries",
  "/industries/retail-commerce",
  "/industries/financial-technology",
  "/industries/healthcare",
  "/industries/education",
  "/industries/workforce",
  "/industries/enterprise",
  "/portfolio",
  "/about",
  "/insights",
  "/contact",
  "/project-payment-lifecycle",
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  return routes;
}