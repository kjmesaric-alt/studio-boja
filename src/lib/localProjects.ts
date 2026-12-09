import { getCollection, type CollectionEntry } from "astro:content";
import { entrySlug } from "./projects";
import type { Lang } from "./i18n";

// A project in one language. The Dutch text comes from the project's nl.md;
// a project without nl.md shows its English text on the Dutch site.
export interface LocalProject {
  id: string;
  slug: string;
  data: CollectionEntry<"projects">["data"];
  body: string;
  /** the text file to show on the project page */
  entry: CollectionEntry<"projects"> | CollectionEntry<"projectsNl">;
}

export async function getLocalProjects(lang: Lang): Promise<LocalProject[]> {
  const projects = await getCollection("projects");
  const dutch = lang === "nl" ? await getCollection("projectsNl") : [];
  return projects.map((p) => {
    const slug = entrySlug(p.id);
    const nl = dutch.find((d) => d.id.replace(/\/nl(\.md)?$/, "") === slug);
    return {
      id: p.id,
      slug,
      data: {
        ...p.data,
        title: nl?.data.title || p.data.title,
        details: nl?.data.details || p.data.details,
      },
      body: (nl ?? p).body ?? "",
      entry: nl ?? p,
    };
  });
}
