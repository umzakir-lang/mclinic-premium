import { MetadataRoute } from "next";

const BASE_URL = "https://mclinic.kz";
const LOCALES = ["ru", "kk", "en"];

const PAGES = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/uslugi", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/vrachi", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/kontakty", priority: 0.8, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const page of PAGES) {
      entries.push({
        url: `${BASE_URL}/${locale}${page.path}`,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
      });
    }
  }

  return entries;
}
