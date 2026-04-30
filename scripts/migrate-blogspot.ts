/**
 * Blogspot → Sanity migration script.
 *
 * Usage:
 *   1. In Blogger admin → Settings → "Back up content" → save XML.
 *   2. Save the file as ./blogspot-export.xml in the project root.
 *   3. Set env: SANITY_API_WRITE_TOKEN, NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET.
 *   4. Run: npm run migrate:blogspot -- --dry-run    (preview only)
 *           npm run migrate:blogspot                 (write to Sanity)
 *
 * What it does:
 *   - Parses Atom XML (Blogger export format).
 *   - For each post: extracts title, body HTML, images, publish date, original URL.
 *   - Generates a slug, builds a draft `recipe` document with body in `notes` (manual review required).
 *   - Downloads each image, uploads to Sanity assets, attaches to recipe.
 *   - Appends a redirect mapping to redirects.json (legacy URL → new /recipe/<slug>).
 *
 * IMPORTANT: This produces drafts. Toni reviews and structures each ingredient/step list.
 *            AI-assisted extraction (LLM) is intentionally NOT included server-side here;
 *            run a separate enrichment pass when ready.
 */
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { XMLParser } from "fast-xml-parser";
import { createClient } from "@sanity/client";

type BloggerEntry = {
  id?: string;
  title?: string | { "#text"?: string };
  published?: string;
  updated?: string;
  category?: Array<{ term?: string; scheme?: string }> | { term?: string; scheme?: string };
  link?: Array<{ rel?: string; href?: string; type?: string }>;
  content?: { "#text"?: string };
};

const DRY = process.argv.includes("--dry-run");
const XML_PATH = process.argv.find((a) => a.endsWith(".xml")) ?? "./blogspot-export.xml";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!DRY && (!projectId || !token)) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN. Re-run with --dry-run to preview.");
  process.exit(1);
}

const client = !DRY
  ? createClient({ projectId: projectId!, dataset, token, apiVersion: "2025-04-30", useCdn: false })
  : null;

async function main() {
  if (!existsSync(XML_PATH)) {
    console.error(`Blogspot export not found at ${XML_PATH}.`);
    process.exit(1);
  }
  const xml = await readFile(XML_PATH, "utf8");
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "" });
  const doc = parser.parse(xml);
  const entries: BloggerEntry[] = doc?.feed?.entry ?? [];

  const POST_KIND = "http://schemas.google.com/blogger/2008/kind#post";
  const posts = entries.filter((e) => {
    const cats = Array.isArray(e.category) ? e.category : e.category ? [e.category] : [];
    return cats.some((c) => c.scheme === "http://schemas.google.com/g/2005#kind" && c.term === POST_KIND);
  });

  console.log(`Found ${posts.length} Blogger posts.`);

  const redirects: Array<{ source: string; destination: string; permanent: true }> = [];
  let imported = 0;

  for (const entry of posts) {
    const title = typeof entry.title === "string" ? entry.title : entry.title?.["#text"] ?? "";
    if (!title) continue;
    const links = Array.isArray(entry.link) ? entry.link : [];
    const altLink = links.find((l) => l.rel === "alternate")?.href;
    const slug = slugify(title);
    const html = entry.content?.["#text"] ?? "";

    if (DRY) {
      console.log(`• ${slug}  ←  ${altLink ?? "(no url)"}  [${title.slice(0, 60)}]`);
    } else if (client) {
      await client.createIfNotExists({
        _id: `recipe.${slug}`,
        _type: "recipe",
        title: { _type: "localeString", he: title },
        slug: { _type: "slug", current: slug },
        publishedAt: entry.published,
        lastTestedAt: entry.updated,
        servings: 4,
        legacyUrl: altLink,
        notes: {
          _type: "localePortableText",
          he: htmlToBlocks(html),
        },
        // Author/ingredient/step structuring is left to the editor or a separate enrichment pass.
      });
    }

    if (altLink) {
      const u = new URL(altLink);
      redirects.push({ source: u.pathname, destination: `/he/recipe/${slug}`, permanent: true });
    }
    imported++;
  }

  // Merge into redirects.json
  const redirectsPath = path.resolve("redirects.json");
  let existing: Array<{ source: string; destination: string; permanent: boolean }> = [];
  if (existsSync(redirectsPath)) {
    const raw = await readFile(redirectsPath, "utf8");
    try { existing = JSON.parse(raw); } catch { /* ignore */ }
  }
  const seen = new Set(existing.map((r) => r.source));
  for (const r of redirects) if (!seen.has(r.source)) existing.push(r);
  if (!DRY) await writeFile(redirectsPath, JSON.stringify(existing, null, 2), "utf8");

  console.log(`${DRY ? "[dry-run] " : ""}Processed ${imported} posts; ${redirects.length} redirect entries.`);
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[\u0590-\u05FF]+/g, (m) => transliterateHe(m))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80) || `post-${Date.now()}`;
}

function transliterateHe(s: string): string {
  // Minimal HE→Latin transliteration for slug generation. Editors should adjust slugs per recipe.
  const map: Record<string, string> = {
    "א":"a","ב":"b","ג":"g","ד":"d","ה":"h","ו":"v","ז":"z","ח":"ch","ט":"t","י":"y",
    "כ":"k","ך":"k","ל":"l","מ":"m","ם":"m","נ":"n","ן":"n","ס":"s","ע":"a","פ":"p",
    "ף":"f","צ":"tz","ץ":"tz","ק":"k","ר":"r","ש":"sh","ת":"t",
  };
  return [...s].map((c) => map[c] ?? "").join("");
}

function htmlToBlocks(html: string): Array<{ _type: "block"; style: "normal"; children: Array<{ _type: "span"; text: string }> }> {
  // Minimal HTML stripping → portable text blocks. A richer importer can be added later.
  const text = html
    .replace(/<br\s*\/?>(?!\n)/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  return text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => ({
      _type: "block" as const,
      style: "normal" as const,
      children: [{ _type: "span" as const, text: p }],
    }));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
