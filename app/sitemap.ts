import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { articleList } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/about", "/skills", "/experience", "/projects", "/writing", "/contact"].map((p) => ({ url: site.url + p })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
    ...articleList().map((a) => ({ url: `${site.url}/writing/${a.slug}`, lastModified: a.date })),
  ];
}
