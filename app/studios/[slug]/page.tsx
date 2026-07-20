import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Thumb from "@/components/Thumb";
import { disciplineMeta } from "@/lib/disciplines";
import { getStudioBySlug, getStudios, getClassesForStudio, WEEKDAYS } from "@/lib/queries";
import { thb, stars } from "@/lib/utils";

export function generateStaticParams() {
  return getStudios().map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const studio = getStudioBySlug(params.slug);
  if (!studio) return { title: "Studio not found · MoveBangkok" };
  return {
    title: `${studio.name} · MoveBangkok`,
    description: studio.description,
  };
}

export default function StudioPage({ params }: { params: { slug: string } }) {
  const studio = getStudioBySlug(params.slug);
  if (!studio) notFound();

  const classes = getClassesForStudio(studio.slug);
  const byDay = WEEKDAYS.map((day) => ({
    day,
    sessions: classes.filter((c) => c.day === day).sort((a, b) => a.time.localeCompare(b.time)),
  })).filter((d) => d.sessions.length > 0);

  return (
    <div>
      <div className="container-page pt-6 text-sm">
        <Link href="/discover" className="text-ink-500 hover:text-ink-900">← Back to discover</Link>
      </div>

      {/* Header */}
      <section className="container-page py-6">
        <div className="overflow-hidden rounded-3xl border border-ink-100">
          <Thumb disciplines={studio.disciplines} className="h-56 w-full sm:h-72" />
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="font-display text-3xl font-extrabold text-ink-900">{studio.name}</h1>
                  {studio.partner ? (
                    <span className="rounded-full bg-jade-100 px-3 py-1 text-xs font-bold text-jade-700">✓ Verified partner</span>
                  ) : (
                    <span className="rounded-full bg-ink-100 px-3 py-1 text-xs font-medium text-ink-600">Aggregated listing</span>
                  )}
                </div>
                <p className="mt-1 text-ink-500">
                  <span className="font-semibold text-amber-500">{stars(studio.rating)}</span>{" "}
                  {studio.rating.toFixed(1)} · {studio.reviewCount} reviews · {studio.neighborhood}
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm text-ink-500">Drop-in from</div>
                <div className="font-display text-2xl font-extrabold text-ink-900">{thb(studio.priceFromThb)}</div>
                <Link href="/pricing" className="btn-primary mt-2">Book with a pass</Link>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-ink-700">{studio.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {studio.disciplines.map((d) => {
                const m = disciplineMeta(d);
                return (
                  <Link key={d} href={`/discover?d=${d}`} className="chip hover:border-sunset-400">
                    <span>{m.emoji}</span>
                    {m.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 grid gap-6 border-t border-ink-100 pt-6 sm:grid-cols-3">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wide text-ink-400">Amenities</h4>
                <ul className="mt-2 space-y-1 text-sm text-ink-700">
                  {studio.amenities.map((a) => <li key={a}>· {a}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wide text-ink-400">Languages</h4>
                <p className="mt-2 text-sm text-ink-700">{studio.languages.join(", ")}</p>
                <h4 className="mt-4 text-xs font-bold uppercase tracking-wide text-ink-400">Address</h4>
                <p className="mt-2 text-sm text-ink-700">{studio.address}</p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wide text-ink-400">Find them</h4>
                <ul className="mt-2 space-y-1 text-sm text-sunset-600">
                  {studio.instagram ? <li>Instagram: @{studio.instagram}</li> : null}
                  {studio.website ? <li>{studio.website}</li> : null}
                  <li className="text-ink-400">Listed via {studio.source}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="container-page pb-16">
        <h2 className="section-title">This week’s schedule</h2>
        {byDay.length === 0 ? (
          <p className="mt-4 text-ink-500">No classes are synced for this studio yet. Check back soon.</p>
        ) : (
          <div className="mt-6 space-y-6">
            {byDay.map(({ day, sessions }) => (
              <div key={day}>
                <h3 className="font-display text-lg font-bold text-ink-900">{day}</h3>
                <div className="mt-3 divide-y divide-ink-100 rounded-2xl border border-ink-100">
                  {sessions.map((c) => {
                    const m = disciplineMeta(c.discipline);
                    return (
                      <div key={c.id} className="flex flex-wrap items-center gap-4 p-4">
                        <div className="w-16 font-mono text-sm font-semibold text-ink-900">{c.time}</div>
                        <div className="flex-1 min-w-[12rem]">
                          <div className="font-semibold text-ink-900">
                            {m.emoji} {c.title}
                          </div>
                          <div className="text-xs text-ink-500">
                            {c.instructor} · {c.durationMin} min · {c.level}
                          </div>
                        </div>
                        <div className="text-sm text-ink-600">
                          {c.credits} credit{c.credits === 1 ? "" : "s"} · {thb(c.priceThb)}
                        </div>
                        <div className="w-24 text-right">
                          {c.spotsLeft > 0 ? (
                            <span className="text-xs font-semibold text-jade-600">{c.spotsLeft} spots</span>
                          ) : (
                            <span className="text-xs font-semibold text-ink-400">Waitlist</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
