import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllNotes, getNoteBySlug } from "@/data/notes";
import { formatIsoDate } from "@/lib/format";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PixelArrowLeftIcon } from "@/components/PixelIcons";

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
      title: `${note.title} · 乐锦波 LeJinBo`,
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
      title: `${note.title} · 乐锦波 LeJinBo`,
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

      {/* Compact Scenic Pixel Horizon Strip for visual continuity */}
      <div
        aria-hidden="true"
        className="relative h-28 w-full overflow-hidden border-b-2 border-[var(--border-strong)] sm:h-36"
      >
        <img
          src="/images/hero-bg-light.jpg"
          alt=""
          width={2720}
          height={1530}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[50%_76%] dark:hidden"
        />
        <img
          src="/images/hero-bg-dark.jpg"
          alt=""
          width={2720}
          height={1530}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-cover object-[50%_72%] dark:block"
        />
        <div className="notes-horizon-fade pointer-events-none absolute inset-0" />
      </div>

      <main
        id="main-content"
        className="mx-auto -mt-12 w-full max-w-[820px] flex-1 px-4 pb-12 sm:-mt-16 sm:px-8 sm:pb-16"
      >
        <div className="relative z-10 mb-6">
          <Link
            href="/#notes"
            className="pixel-btn pixel-btn-secondary px-3 py-1.5 text-xs font-medium"
          >
            <PixelArrowLeftIcon className="h-3.5 w-3.5" />
            <span>返回工程笔记列表</span>
          </Link>
        </div>

        <article className="pixel-card relative z-10 p-6 sm:p-10">
          <header className="border-b-2 border-[var(--border-strong)] pb-6">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums text-[var(--ink-secondary)]">
              <span className="font-[family-name:var(--font-pixel)] text-[11px] text-[var(--accent-primary)]">
                FIELD NOTE
              </span>
              <span>·</span>
              <time dateTime={note.publishedAt}>
                {formatIsoDate(note.publishedAt)}
              </time>
              <span>·</span>
              <span>约 {note.readingMinutes} 分钟阅读</span>
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-snug text-[var(--ink-primary)] sm:text-3xl">
              {note.title}
            </h1>

            <p className="mt-3 text-base leading-[1.82] text-[var(--ink-secondary)] sm:text-[17px]">
              {note.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <span key={tag} translate="no" className="pixel-badge">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="mt-8 space-y-9">
            {note.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-bold text-[var(--ink-primary)]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[68ch] text-base leading-[1.95] text-[var(--ink-primary)] sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.codeBlock ? (
                  <figure className="my-5 overflow-hidden border-2 border-[var(--border-strong)] bg-[var(--bg-surface-muted)]">
                    <figcaption className="border-b border-[var(--border-subtle)] px-4 py-2 font-mono text-xs text-[var(--ink-secondary)]">
                      {section.codeBlock.caption}
                    </figcaption>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]">
                      <code translate="no">{section.codeBlock.code}</code>
                    </pre>
                  </figure>
                ) : null}

                {section.bullets ? (
                  <ul className="space-y-2.5 pt-1 text-base leading-[1.9] text-[var(--ink-primary)] sm:text-[17px]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]"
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
            <aside className="border-2 border-[var(--border-strong)] bg-[var(--accent-primary-soft)] p-5">
              <h2 className="font-[family-name:var(--font-pixel)] text-xs text-[var(--accent-primary)]">
                KEY TAKEAWAYS
              </h2>
              <ul className="mt-3 space-y-2 text-[15px] leading-[1.85] text-[var(--ink-primary)] sm:text-base">
                {note.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]"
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
        <section aria-labelledby="more-notes-heading" className="mt-12">
          <h2
            id="more-notes-heading"
            className="font-mono text-sm font-semibold text-[var(--ink-secondary)]"
          >
            继续阅读其他笔记
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherNotes.map((related) => (
              <Link
                key={related.slug}
                href={`/notes/${related.slug}/`}
                className="pixel-card-interactive block p-4"
              >
                <time
                  dateTime={related.publishedAt}
                  className="font-mono text-xs tabular-nums text-[var(--ink-secondary)]"
                >
                  {formatIsoDate(related.publishedAt)}
                </time>
                <p className="mt-1.5 text-sm font-bold leading-snug text-[var(--ink-primary)]">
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
