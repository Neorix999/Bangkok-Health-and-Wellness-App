import Link from "next/link";
import StudioCard from "@/components/StudioCard";
import { DISCIPLINE_LIST } from "@/lib/disciplines";
import { getFeaturedStudios, marketplaceStats, countByDiscipline } from "@/lib/queries";
import { disciplineMeta } from "@/lib/disciplines";

export default function HomePage() {
  const stats = marketplaceStats();
  const featured = getFeaturedStudios(6);
  const counts = new Map(countByDiscipline().map((c) => [c.discipline, c.count]));

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 15% 20%, #ff5a0f55, transparent 45%), radial-gradient(circle at 85% 30%, #04c7b155, transparent 45%), radial-gradient(circle at 50% 100%, #8b5cf655, transparent 55%)",
          }}
        />
        <div className="container-page relative py-20 sm:py-28">
          <span className="chip border-white/20 bg-white/10 text-white">
            🇹🇭 Bangkok · one pass, every studio
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Find your movement in <span className="text-sunset-400">Bangkok</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-200">
            Dance, pole, pilates, yoga, muay thai, aerial, music and acting — every studio in the
            city, bookable with a single pass. Built for locals and travellers alike.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/discover" className="btn-primary">
              Explore studios
            </Link>
            <Link href="/pricing" className="btn bg-white text-ink-900 hover:bg-ink-100">
              See passes
            </Link>
            <Link href="/partners" className="btn border border-white/25 text-white hover:bg-white/10">
              List your studio
            </Link>
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { k: `${stats.studios}+`, v: "Studios" },
              { k: `${stats.disciplines}`, v: "Disciplines" },
              { k: `${stats.neighborhoods}`, v: "Neighborhoods" },
              { k: `${stats.classes}+`, v: "Weekly classes" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl font-extrabold text-white">{s.k}</dt>
                <dd className="text-sm text-ink-300">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Disciplines */}
      <section className="container-page py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Browse by discipline</h2>
            <p className="mt-2 text-ink-600">From your first sun salutation to your first drop split.</p>
          </div>
          <Link href="/discover" className="hidden text-sm font-semibold text-sunset-600 hover:underline sm:block">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {DISCIPLINE_LIST.map((d) => {
            const m = disciplineMeta(d.id);
            return (
              <Link
                key={d.id}
                href={`/discover?d=${d.id}`}
                className="group relative overflow-hidden rounded-2xl p-5 text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                style={{ background: `linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})` }}
              >
                <div className="text-3xl">{m.emoji}</div>
                <div className="mt-6 font-display text-lg font-bold">{d.label}</div>
                <div className="text-xs text-white/85">{counts.get(d.id) ?? 0} studios</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="container-page py-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="section-title">Featured this week</h2>
          <Link href="/discover" className="text-sm font-semibold text-sunset-600 hover:underline">
            See all studios →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s) => (
            <StudioCard key={s.slug} studio={s} />
          ))}
        </div>
      </section>

      {/* Two audiences */}
      <section className="container-page py-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-ink-100 bg-sunset-50 p-8">
            <div className="text-3xl">🧳</div>
            <h3 className="mt-3 font-display text-xl font-bold text-ink-900">Just visiting?</h3>
            <p className="mt-2 text-ink-600">
              Grab a 7- or 14-day Explorer pass and drop into any studio in the city — no membership,
              no Thai phone number, no fuss. Book a sunrise yoga in Thonglor and a muay thai session
              the same day.
            </p>
            <Link href="/pricing" className="btn-primary mt-6">Get an Explorer pass</Link>
          </div>
          <div className="rounded-3xl border border-ink-100 bg-jade-50 p-8">
            <div className="text-3xl">🏙️</div>
            <h3 className="mt-3 font-display text-xl font-bold text-ink-900">Living here?</h3>
            <p className="mt-2 text-ink-600">
              One monthly membership, credits that work across hundreds of studios. Try reformer on
              Monday, pole on Wednesday, and sound healing on Sunday — all on the same pass.
            </p>
            <Link href="/pricing" className="btn-dark mt-6">See monthly plans</Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-ink-100 bg-ink-50/60">
        <div className="container-page py-16">
          <h2 className="section-title">How MoveBangkok works</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { n: "1", t: "Pick a pass", d: "Choose a tourist Explorer pass or a monthly membership. Every plan is a pool of credits." },
              { n: "2", t: "Book anything", d: "Spend credits across every partner studio and discipline in the city — one checkout, one account." },
              { n: "3", t: "Just show up", d: "Show your booking at the door. Studios get paid automatically; you keep moving." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-ink-100 bg-white p-6">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-sunset-500 font-bold text-white">
                  {s.n}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{s.t}</h3>
                <p className="mt-2 text-sm text-ink-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio CTA */}
      <section className="container-page py-16">
        <div className="overflow-hidden rounded-3xl bg-ink-900 p-10 text-white sm:p-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold">Run a studio in Bangkok?</h2>
            <p className="mt-3 text-ink-200">
              Fill your off-peak classes, reach thousands of locals and travellers, and get paid on
              time — with zero upfront cost. You stay in control of your schedule, your prices and
              your brand.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/partners" className="btn-primary">Become a partner</Link>
              <Link href="/partners#pricing" className="btn border border-white/25 text-white hover:bg-white/10">
                See partner terms
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
