import { getAllPosts } from "@/lib/blog";
import { InsightCard } from "@/components/sections/insights";
import { SectionHeader, Wrap } from "@/components/ui/primitives";

type Props = {
  slugs: readonly string[];
  title: string;
  eyebrow?: string;
  className?: string;
};

/** A row of hand-picked articles for a service or industry page. */
export function RelatedInsights({ slugs, title, eyebrow = "Insights", className = "border-b border-line" }: Props) {
  const all = getAllPosts();
  const posts = slugs.map((s) => {
    const p = all.find((x) => x.slug === s);
    if (!p) throw new Error(`RelatedInsights: no blog post "${s}"`);
    if (!p.index) throw new Error(`RelatedInsights: "${s}" is index: false; link an indexed article`);
    return p;
  });
  if (!posts.length) return null;
  return (
    <section className={className}>
      <Wrap className="py-20 md:py-24">
        <SectionHeader eyebrow={eyebrow} title={title} action={{ href: "/blog", label: "All insights" }} />
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {posts.map((p) => (
            <li key={p.slug}>
              <InsightCard post={p} />
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
