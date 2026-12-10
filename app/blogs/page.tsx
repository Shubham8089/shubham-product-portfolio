import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOGS, formatDate } from "@/lib/blogs";
import { PlainTag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Blogs | Shubham Bhosale",
  description:
    "Notes on integrations, APIs and developer experience from a product manager, written in three levels of depth.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  return (
    <div className="mx-auto max-w-[820px] px-6 py-28">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Blogs</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
        Integrations and developer experience, from the PM seat
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-muted">
        Each post goes three levels deep. Read the first and you can talk about it. Read all three
        and you can build it into a spec.
      </p>

      <ul className="mt-14 space-y-5">
        {BLOGS.map((b) => (
          <li key={b.slug}>
            <Link
              href={`/blogs/${b.slug}`}
              className="group block rounded-2xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] transition-colors hover:border-accent/50"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {b.number} / {formatDate(b.date)} / {b.readMinutes} min
                </p>
                <ArrowUpRight
                  size={18}
                  className="text-text-faint transition-colors group-hover:text-accent"
                />
              </div>
              <h2 className="mt-3 text-xl font-bold tracking-tight text-text sm:text-2xl">
                {b.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-muted">{b.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {b.tags.map((t) => (
                  <PlainTag key={t} label={t} />
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
