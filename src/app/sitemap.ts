import { MetadataRoute } from "next";
import { getIndexablePosts, getAllCategories, slugify, type BlogPostMeta } from "@/lib/blog";
import { siteConfig } from "@/data/site";
import { caseStudies } from "@/data/case-studies";
import { industries } from "@/data/industries";

// Minimum posts required for a category page to be worth indexing.
// Tag pages are noindex and stay out of the sitemap entirely.
const MIN_POSTS_FOR_INDEX_HUB = 5;

/**
 * The day each fixed page last changed in a way a reader would notice.
 * Google only trusts `lastmod` when it is consistently accurate, so these are
 * real dates, edited by hand when the page really changes. Never use the
 * build time here.
 */
const changed = {
  home: "2026-11-23",
  solutions: "2026-12-26",
  services: "2026-12-26",
  portfolio: "2026-12-26",
  about: "2026-12-26",
  contact: "2026-12-26",
  privacy: "2026-12-26",
  terms: "2026-11-23",
  industries: "2026-12-26",
  industryPages: "2026-12-26",
} as const;

/** Case studies, by slug. */
const caseStudyChanged: Record<string, string> = {
  "clinic-management-platform": "2026-11-23",
  "clinical-documentation-platform": "2026-12-26",
  "workplace-wellbeing-desktop-app": "2026-12-26",
  "voice-driven-clinical-workflow": "2026-12-26",
  "research-data-analysis-tool": "2026-11-23",
  "medical-audit-analytics": "2026-11-23",
  "meeting-documentation-platform": "2026-12-26",
};

const lastChange = (p: BlogPostMeta) => p.updated ?? p.date;
const newest = (posts: BlogPostMeta[]) =>
  posts.reduce<string | undefined>((max, p) => (!max || lastChange(p) > max ? lastChange(p) : max), undefined);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const posts = getIndexablePosts();

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: changed.home },
    { url: `${baseUrl}/solutions`, lastModified: changed.solutions },
    { url: `${baseUrl}/services`, lastModified: changed.services },
    { url: `${baseUrl}/portfolio`, lastModified: changed.portfolio },
    { url: `${baseUrl}/about`, lastModified: changed.about },
    { url: `${baseUrl}/contact`, lastModified: changed.contact },
    { url: `${baseUrl}/blog`, lastModified: newest(posts) },
    { url: `${baseUrl}/privacy`, lastModified: changed.privacy },
    { url: `${baseUrl}/terms`, lastModified: changed.terms },
    { url: `${baseUrl}/industries`, lastModified: changed.industries },
    ...industries.map((i) => ({ url: `${baseUrl}/industries/${i.slug}`, lastModified: changed.industryPages })),
    ...caseStudies.map((c) => {
      const lastModified = caseStudyChanged[c.slug];
      if (!lastModified) throw new Error(`sitemap: add a real change date for case study "${c.slug}"`);
      return { url: `${baseUrl}/portfolio/${c.slug}`, lastModified };
    }),
  ];

  // Articles: the frontmatter date, or `updated` after a real revision.
  // Articles marked `index: false` are noindex and left out.
  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: lastChange(post),
  }));

  // Category pages: the newest indexable article in them.
  const categoryPages: MetadataRoute.Sitemap = getAllCategories().flatMap((c) => {
    const inCategory = posts.filter((p) => p.category.toLowerCase() === c.toLowerCase());
    if (inCategory.length < MIN_POSTS_FOR_INDEX_HUB) return [];
    return [{ url: `${baseUrl}/category/${slugify(c)}`, lastModified: newest(inCategory) }];
  });

  return [...staticPages, ...blogPages, ...categoryPages];
}
