import fs from "fs";
import path from "path";
import matter from "gray-matter";

// All markdown posts live here. Drop a `*.md` file in this folder with the
// frontmatter shown in content/blog/README.md and it shows up automatically —
// Jekyll / Hugo style.
export const POSTS_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  date: string; // ISO string, e.g. "2026-06-01"
  excerpt: string;
  tags: string[];
  cover: string | null; // optional path under /public, e.g. "/covers/foo.jpg"
  readingTime: string; // e.g. "4 min read"
}

export interface Post extends PostMeta {
  content: string; // raw markdown body
}

function estimateReadingTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function ensureDir(): boolean {
  return fs.existsSync(POSTS_DIR);
}

/** All `.md` slugs (filename without extension). */
export function getPostSlugs(): string[] {
  if (!ensureDir()) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx?$/, ""));
}

/** Full post (metadata + raw markdown body) for a single slug. */
export function getPostBySlug(slug: string): Post {
  const realSlug = slug.replace(/\.mdx?$/, "");
  const mdPath = path.join(POSTS_DIR, `${realSlug}.md`);
  const mdxPath = path.join(POSTS_DIR, `${realSlug}.mdx`);
  const fullPath = fs.existsSync(mdPath) ? mdPath : mdxPath;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    title: data.title ?? realSlug,
    date: data.date ? new Date(data.date).toISOString().slice(0, 10) : "",
    excerpt: data.excerpt ?? data.description ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    cover: data.cover ?? null,
    readingTime: estimateReadingTime(content),
    content,
  };
}

/** All posts' metadata, newest first. Body is omitted to keep payloads small. */
export function getAllPostsMeta(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => {
      const { content, ...meta } = getPostBySlug(slug);
      return meta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
