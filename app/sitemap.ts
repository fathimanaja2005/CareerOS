import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://career-os-nu-kohl.vercel.app",
      lastModified: new Date(),
    },
  ];
}