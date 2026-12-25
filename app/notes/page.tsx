import type { Metadata } from "next";
import Link from "next/link";
import { publishedNotes, upcomingNote, formatDate, LINKEDIN_PROFILE } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes — DeShaun Holden",
  description: "Short weekly notes on running a team of AI coding agents, from an elite gymnastics coach who builds software at night.",
};

// Re-check hourly so each Tuesday's note appears without a redeploy.
export const revalidate = 3600;

export default function NotesPage() {
  const list = publishedNotes();
  const next = upcomingNote();

  return (
    <main className="pt-16">
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-500">Notes</p>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Running a team of AI coding agents
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            A short note every Tuesday on what I&apos;m learning building software with AI agents, and what coaching
            gymnastics taught me about it.
          </p>

          <div className="mt-14 space-y-6">
            {list.map((n) => (
              <Link
                key={n.slug}
                href={`/notes/${n.slug}`}
                className="group block rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <p className="text-sm text-gray-400">{formatDate(n.publishAt)}</p>
                <h2 className="mt-1 text-xl font-bold text-gray-900 group-hover:text-indigo-600">{n.title}</h2>
                <p className="mt-2 text-gray-500">{n.summary}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-indigo-500">Read note →</span>
              </Link>
            ))}

            {list.length === 0 && (
              <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 p-8 text-center">
                <p className="text-lg font-semibold text-gray-900">The first note goes up soon.</p>
                {next && <p className="mt-1 text-gray-500">Coming {formatDate(next.publishAt)}.</p>}
              </div>
            )}
          </div>

          <a
            href={LINKEDIN_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-2 rounded-full border-2 border-indigo-500 px-6 py-3 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
          >
            Follow along on LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}
