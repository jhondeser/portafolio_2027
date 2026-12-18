import type { MetadataRoute } from "next";
import { site } from "@/data/servicios";

export default function robots(): MetadataRoute.Robots {
  return {
    // /planes-pdf no se bloquea aquí: lleva "noindex" y Google tiene que poder leerlo.
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.baseUrl}/sitemap.xml`,
  };
}
