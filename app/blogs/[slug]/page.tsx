import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOGS, formatDate, getBlogBySlug } from "@/lib/blogs";
import { PlainTag } from "@/components/ui/Tag";
import { BlogBody } from "@/components/blog/BlogBody";

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata(props: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const blog = getBlogBySlug(slug);
  if (!blog) return {};
  return {
    title: `${blog.title} | Shubham Bhosale`,
    description: blog.summary,
    alternates: { canonical: `/blogs/${blog.slug}` },
    openGraph: {
      title: blog.title,
      description: blog.summary,
      type: "article",
      publishedTime: blog.date,
      authors: [blog.author],
      url: `/blogs/${blog.slug}`,
    },
  };
}

export default async function BlogPage(props: PageProps<"/blogs/[slug]">) {
  const { slug } = await props.params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();
  const next = BLOGS[BLOGS.findIndex((b) => b.slug === blog.slug) + 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.summary,
    datePublished: blog.date,
    author: { "@type": "Person", name: blog.author, jobTitle: blog.role },
  };

  return (
    <article className="mx-auto max-w-[740px] px-6 py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href="/blogs"
        className="mb-10 inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text"
      >
        <ArrowLeft size={14} />
        All blogs
      </Link>

      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {blog.number} / {formatDate(blog.date)} / {blog.readMinutes} min read
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-5xl sm:leading-[1.1]">
        {blog.title}
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-text-muted">{blog.summary}</p>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {blog.tags.map((t) => (
          <PlainTag key={t} label={t} />
        ))}
      </div>
      <p className="mt-6 text-sm text-text-muted">
        By <span className="font-medium text-text">{blog.author}</span>, {blog.role}
      </p>

      <nav
        aria-label="Levels"
        className="mt-10 grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-3"
      >
        {blog.levels.map((l) => (
          <a
            key={l.n}
            href={`#level-${l.n}`}
            className="rounded-xl p-3 transition-colors hover:bg-surface-hover"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Level {l.n}
            </p>
            <p className="mt-1 text-sm font-semibold text-text">{l.label}</p>
            <p className="mt-1 text-xs leading-snug text-text-muted">{l.gain}</p>
          </a>
        ))}
      </nav>

      <BlogBody blocks={blog.blocks} />

      <div className="mt-16 border-t border-border pt-8 text-sm text-text-muted">
        {next ? (
          <p>
            Next in the series:{" "}
            <Link href={`/blogs/${next.slug}`} className="text-accent underline underline-offset-4">
              {next.title}
            </Link>
          </p>
        ) : (
          <p>That is the last post in the series so far.</p>
        )}
      </div>
    </article>
  );
}
