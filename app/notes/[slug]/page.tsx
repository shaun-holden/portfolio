import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { notes, formatDate, LINKEDIN_PROFILE } from "@/lib/notes";

// Re-check hourly so a scheduled note appears once its time passes.
export const revalidate = 3600;

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

function findPublished(slug: string) {
  const n = notes.find((x) => x.slug === slug);
  return n && Date.parse(n.publishAt) <= Date.now() ? n : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = findPublished(slug);
  if (!n) return { title: "Note — DeShaun Holden" };
  return { title: `${n.title} — DeShaun Holden`, description: n.summary };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = findPublished(slug);
  if (!n) notFound();

  // Group "→ " lines into lists; everything else is a paragraph.
  const blocks: (string | string[])[] = [];
  for (const line of n.body) {
    if (line.startsWith("→ ")) {
      const last = blocks[blocks.length - 1];
      if (Array.isArray(last)) last.push(line.slice(2));
      else blocks.push([line.slice(2)]);
    } else blocks.push(line);
  }

  return (
    <main className="pt-16">
      <article className="bg-white px-6 py-24">
        <div className="mx-auto max-w-2xl">
          <Link href="/notes" className="text-sm font-semibold text-indigo-500 hover:text-indigo-700">← All notes</Link>
          <p className="mt-8 text-sm text-gray-400">{formatDate(n.publishAt)}</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">{n.title}</h1>

          <div className="mt-10 space-y-5 text-lg leading-relaxed text-gray-700">
            {blocks.map((b, i) =>
              Array.isArray(b) ? (
                <ul key={i} className="space-y-2 pl-1">
                  {b.map((li) => (
                    <li key={li} className="flex gap-3">
                      <span className="font-bold text-indigo-500">→</span>
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{b}</p>
              ),
            )}
          </div>

          <div className="mt-14 flex flex-wrap gap-3 border-t border-gray-100 pt-8">
            <a
              href={n.linkedinUrl ?? LINKEDIN_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
            >
              {n.linkedinUrl ? "Join the conversation on LinkedIn" : "Follow on LinkedIn"}
            </a>
            <Link
              href="/ai-teams"
              className="rounded-full border-2 border-indigo-500 px-6 py-[10px] text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
            >
              Want a team like this?
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
