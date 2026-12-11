import type { MetadataRoute } from "next";
import { getAllNotes } from "@/data/notes";
import { SITE_URL } from "@/data/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const notes = getAllNotes();
  const latestNoteDate = notes[0]?.publishedAt
    ? new Date(`${notes[0].publishedAt}T00:00:00.000Z`)
    : new Date();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: latestNoteDate,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...notes.map((note) => ({
      url: `${SITE_URL}/notes/${note.slug}/`,
      lastModified: new Date(`${note.publishedAt}T00:00:00.000Z`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
