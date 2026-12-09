import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    category: z.enum(["residential", "commercial", "graphic"]),
    subcategory: z
      .enum(["renovation", "hospitality", "offices", "stores", ""])
      .default(""),
    // Higher numbers appear first; a project without a number goes to the very top
    order: z.number().optional().default(Number.MAX_SAFE_INTEGER),
    // Info block shown in light italics above the description.
    // Line breaks and empty lines are kept exactly as typed.
    details: z.string().optional().default(""),
  }),
});

// Dutch text for a project: nl.md next to index.md, with the same fields.
// Title and details may be left out to keep the English ones.
const projectsNl = defineCollection({
  loader: glob({ pattern: "*/nl.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string().optional(),
    details: z.string().optional(),
  }),
});

export const collections = { projects, projectsNl };
