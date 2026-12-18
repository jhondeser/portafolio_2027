import type { MetadataRoute } from "next";
import { site } from "@/data/servicios";

// /planes-pdf queda fuera a propósito: es solo para compartir a mano.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.baseUrl, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.baseUrl}/proyectos`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.baseUrl}/servicios`, lastModified: now, changeFrequency: "monthly", priority: 1 },
  ];
}
