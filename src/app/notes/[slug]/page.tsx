import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllNotes, getNoteBySlug } from "@/data/notes";
import { formatIsoDate } from "@/lib/format";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ArrowLeftIcon } from "@/components/StudioIcons";

export function generateStaticParams() {
  return getAllNotes().map((note) => ({
    slug: note.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) {
    return {
      title: "未找到笔记",
    };
  }
  return {
    title: note.title,
    description: note.summary,
    openGraph: {
      title: `${note.title} · LJB.DEV`,
      description: note.summary,
      type: "article",
      locale: "zh_CN",
      publishedTime: note.publishedAt,
      images: [
        {
          url: "/images/og-cover.jpg",
          width: 1200,
          height: 630,
          alt: note.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${note.title} · LJB.DEV`,
      description: note.summary,
      images: ["/images/og-cover.jpg"],
    },
  };
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const allNotes = getAllNotes();
  const currentIndex = allNotes.findIndex((item) => item.slug === note.slug);
  const otherNotes = allNotes.filter((_, index) => index !== currentIndex);

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[840px] flex-1 px-4 pt-8 pb-6 sm:px-6 sm:pt-10"
      >
        <div className="mb-6">
          <Link
            href="/#notes"
            className="studio-btn studio-btn-secondary px-3.5 py-1.5 text-xs font-medium"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>返回工程笔记列表</span>
          </Link>
        </div>

        <article className="bento-card p-6 sm:p-10">
          <header className="border-b border-[var(--border-divider)] pb-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
              <span className="rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-blue)]">
                工程笔记
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={note.publishedAt}>
                {formatIsoDate(note.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>约 {note.readingMinutes} 分钟阅读</span>
            </div>

            <h1 className="mt-4 text-2xl font-bold leading-snug tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[32px]">
              {note.title}
            </h1>

            <p className="mt-3 text-[15.5px] leading-[1.75] text-[var(--ink-secondary)] sm:text-base">
              {note.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {note.tags.map((tag) => (
                <span key={tag} translate="no" className="studio-pill">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="mt-8 space-y-9">
            {note.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[68ch] text-[15.5px] leading-[1.85] text-[var(--ink-primary)] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.codeBlock ? (
                  <figure className="my-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)]">
                    <figcaption className="border-b border-[var(--border-divider)] px-4 py-2.5 font-mono text-xs text-[var(--ink-muted)]">
                      {section.codeBlock.caption}
                    </figcaption>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]">
                      <code translate="no">{section.codeBlock.code}</code>
                    </pre>
                  </figure>
                ) : null}

                {section.bullets ? (
                  <ul className="space-y-2.5 pt-1 text-[15.5px] leading-[1.82] text-[var(--ink-primary)] sm:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-[10px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            {/* Key Takeaways */}
            <aside className="rounded-xl border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] p-5">
              <h2 className="font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                核心要点
              </h2>
              <ul className="mt-3 space-y-2 text-[15px] leading-[1.78] text-[var(--ink-primary)]">
                {note.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex items-start gap-2.5">
                    <span
                      className="mt-[10px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-emerald)]"
                      aria-hidden="true"
                    />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </article>

        {/* Related Notes */}
        <section aria-labelledby="more-notes-heading" className="mt-10">
          <h2
            id="more-notes-heading"
            className="text-sm font-semibold text-[var(--ink-secondary)]"
          >
            继续阅读其他笔记
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherNotes.map((related) => (
              <Link
                key={related.slug}
                href={`/notes/${related.slug}/`}
                className="bento-card-interactive block p-5"
              >
                <time
                  dateTime={related.publishedAt}
                  className="font-mono text-xs tabular-nums text-[var(--ink-muted)]"
                >
                  {formatIsoDate(related.publishedAt)}
                </time>
                <p className="mt-1.5 text-[15px] font-bold leading-snug text-[var(--ink-primary)]">
                  {related.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
