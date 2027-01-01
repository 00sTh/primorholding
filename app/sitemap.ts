import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/contato", "/privacidade", "/termos"].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
