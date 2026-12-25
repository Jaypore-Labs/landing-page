import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Last substantive revision (YYYY-MM-DD). Set only after real content changes. */
  updated?: string;
  author: string;
  category: string;
  tags: string[];
  image?: string;
  content: string;
  /** Hand-written key takeaways (3-4), shown under the intro. Optional. */
  takeaways?: string[];
  /** false = noindex,follow and left out of the sitemap. Default true. */
  index: boolean;
  readingTime: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Last substantive revision (YYYY-MM-DD). Set only after real content changes. */
  updated?: string;
  author: string;
  category: string;
  tags: string[];
  image?: string;
  /** Hand-written key takeaways (3-4), shown under the intro. Optional. */
  takeaways?: string[];
  /** false = noindex,follow and left out of the sitemap. Default true. */
  index: boolean;
  readingTime: string;
}

function calculateReadingTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        description: data.description || "",
        date: data.date || new Date().toISOString(),
        updated: data.updated,
        author: data.author || "Jaypore Labs",
        category: data.category || "General",
        tags: data.tags || [],
        image: data.image,
        takeaways: Array.isArray(data.takeaways) ? data.takeaways : undefined,
        index: data.index !== false,
        readingTime: calculateReadingTime(content),
      };
    });

  return allPostsData.sort((a, b) => (new Date(a.date) > new Date(b.date) ? -1 : 1));
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || slug,
      description: data.description || "",
      date: data.date || new Date().toISOString(),
      updated: data.updated,
      author: data.author || "Jaypore Labs",
      category: data.category || "General",
      tags: data.tags || [],
      image: data.image,
      takeaways: Array.isArray(data.takeaways) ? data.takeaways : undefined,
      index: data.index !== false,
      content,
      readingTime: calculateReadingTime(content),
    };
  } catch {
    return null;
  }
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => fileName.replace(/\.mdx$/, ""));
}

export function getPostsByCategory(category: string): BlogPostMeta[] {
  const allPosts = getAllPosts();
  return allPosts.filter(
    (post) => post.category.toLowerCase() === category.toLowerCase()
  );
}

export function getAllCategories(): string[] {
  const allPosts = getAllPosts();
  const categories = new Set(allPosts.map((post) => post.category));
  return Array.from(categories);
}

export function getAllTags(): string[] {
  const allPosts = getAllPosts();
  const tags = new Set(allPosts.flatMap((post) => post.tags));
  return Array.from(tags);
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getPostsByTag(tag: string): BlogPostMeta[] {
  const slug = slugify(tag);
  return getAllPosts().filter((p) =>
    p.tags.some((t) => slugify(t) === slug)
  );
}

/** Posts that should be in search: everything not marked `index: false`. */
export function getIndexablePosts(): BlogPostMeta[] {
  return getAllPosts().filter((p) => p.index);
}

export interface Heading {
  id: string;
  text: string;
}

type MdNode = { type: string; depth?: number; value?: string; children?: MdNode[]; data?: Record<string, unknown> };

function nodeText(node: MdNode): string {
  if (node.type === "text" || node.type === "inlineCode") return node.value ?? "";
  return (node.children ?? []).map(nodeText).join("");
}

/** Ids the article template already uses; headings never take these. */
const RESERVED_IDS = new Set(["key-takeaways", "on-this-page"]);

/**
 * Remark plugin: gives every H2 a stable, unique id (slugify of its text) and
 * records it in `collect`, so the "On this page" list links to the same ids.
 * Works on the parsed tree, so `##` lines inside code blocks are never headings.
 */
export function remarkHeadingIds({ collect }: { collect: Heading[] }) {
  return (tree: MdNode) => {
    const used = new Set<string>();
    const walk = (node: MdNode) => {
      if (node.type === "heading" && node.depth === 2) {
        const text = nodeText(node).trim();
        const base = slugify(text) || "section";
        let id = base;
        for (let n = 2; RESERVED_IDS.has(id) || used.has(id); n++) id = `${base}-${n}`;
        used.add(id);
        node.data = { ...(node.data ?? {}), hProperties: { id } };
        collect.push({ id, text });
        return;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
