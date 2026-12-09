import { getCollection } from "astro:content";
import { entrySlug } from "../lib/projects";

// List of every page, so Google and other search engines find them all.
export async function GET() {
  const site = "https://boja.studio";
  const pages = ["/", "/about/", "/services/", "/contact/", "/residential/"];
  // "/commercial/" and "/graphic/" are left out until they have projects.
  const projects = await getCollection("projects");
  const english = [...pages, ...projects.map((p) => `/${entrySlug(p.id)}/`)];
  // every page also exists in Dutch, under /nl/
  const all = [...english, ...english.map((path) => `/nl${path}`)];
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    all.map((path) => `  <url><loc>${site}${path}</loc></url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
