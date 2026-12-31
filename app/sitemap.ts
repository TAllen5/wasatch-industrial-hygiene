import type { MetadataRoute } from "next";
import { services, servicePath } from "../lib/services";
import { siteUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Omit lastmod until actual per-page edit dates are available.
  return [
    "/",
    "/services",
    ...services.map(servicePath),
    "/industries",
    "/about",
    "/experience",
    "/capability",
    "/faq",
    "/contact",
    "/privacy",
  ].map((path) => ({ url: siteUrl(path) }));
}
