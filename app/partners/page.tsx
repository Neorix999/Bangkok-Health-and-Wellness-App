import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "List your studio · MoveBangkok for Partners",
  description: "Fill off-peak classes, reach locals and tourists, and get paid on time. Zero upfront cost to list your Bangkok studio.",
};

const benefits = [
  { icon: "📈", t: "Fill your empty slots", d: "Turn off-peak and last-minute openings into paid visits from a pool of active members who’d never have found you otherwise." },
  { icon: "🌏", t: "Reach tourists & expats", d: "Get in front of thousands of travellers and newcomers searching in English — no ad budget required." },
  { icon: "💸", t: "Get paid reliably", d: "Automatic payouts to your PromptPay or bank every two weeks. No chasing, no cash reconciliation." },
  { icon: "🎛️", t: "Stay in control", d: "You set your schedule, your caps and your prices. Keep your walk-ins, your own app, and any other platform." },
];

const steps = [
  { n: "1", t: "Apply in 5 minutes", d: "Tell us your studio, disciplines and neighborhood." },
  { n: "2", t: "Sign a fair agreement", d: "Non-exclusive, 30-day exit, transparent rates. Reviewed by your lawyer." },
  { n: "3", t: "Sync your schedule", d: "We import your timetable (Mindbody/Google/manual) and shoot photos." },
  { n: "4", t: "Go live & get booked", d: "Members start booking. You get a simple dashboard and payouts." },
];

const rateRows = [
  ["Credit-pass visit (off-peak)", "You receive 45–55% of your drop-in rate per booked visit", "Members book with credits; we settle in THB"],
  ["Credit-pass visit (peak)", "You receive 55–65% of your drop-in rate", "Higher share for prime-time inventory you choose to release"],
  ["Direct drop-in booking", "You keep 80–85%; platform commission 15–20%", "Full-price bookings by non-members"],
  ["Studio SaaS tools (optional)", "฿0 / ฿1,490 / ฿3,900 per month", "Free listing, or add schedule/CRM/analytics tiers"],
];

const faqs = [
  { q: "Does it cost anything to list?", a: "No. Listing and the standard partner tier are free. You only share revenue on the visits we actually send you." },
  { q: "Do I have to leave Mindbody or ClassPass?", a: "No. MoveBangkok is non-exclusive. Keep every other channel and your own walk-ins — we simply add demand you don’t already have." },
  { q: "Will this cheapen my brand?", a: "You control which classes and how many spots you release, and you can cap discounted inventory to off-peak only. Your full-price direct bookings always take priority." },
  { q: "How and when do I get paid?", a: "Payouts run every two weeks (net-15) to PromptPay or a Thai bank account, in THB, with a clear per-visit statement." },
  { q: "What about my customer data?", a: "You co-own the customer relationship. We’re PDPA-compliant, and if you leave, your customers remain yours." },
];

export default function PartnersPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-jade-600 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: "radial-gradient(circle at 80% 10%, #ffffff55, transparent 40%)" }}
        />
        <div className="container-page relative py-20">
          <span className="chip border-white/25 bg-white/10 text-white">MoveBangkok for Studios</span>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            More members through your door — with zero upfront cost.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/90">
            Join the studios turning empty slots into paid visits from Bangkok’s locals, expats and
            travellers. Fair terms, on-time payouts, and you stay in control.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#apply" className="btn bg-white text-jade-700 hover:bg-jade-50">Become a partner</Link>
            <Link href="#pricing" className="btn border border-white/40 text-white hover:bg-white/10">See the terms</Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-page py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.t} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
              <div className="text-3xl">{b.icon}</div>
              <h3 className="mt-3 font-display text-lg font-bold text-ink-900">{b.t}</h3>
              <p className="mt-2 text-sm text-ink-600">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="border-y border-ink-100 bg-ink-50/60">
        <div className="container-page py-16">
          <h2 className="section-title">Onboarding in 4 steps</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-ink-100 bg-white p-6">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-jade-500 font-bold text-white">{s.n}</div>
                <h3 className="mt-4 font-display text-base font-bold text-ink-900">{s.t}</h3>
                <p className="mt-2 text-sm text-ink-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms */}
      <section id="pricing" className="container-page py-16">
        <h2 className="section-title">Transparent partner terms</h2>
        <p className="mt-2 max-w-2xl text-ink-600">
          No lock-in, no listing fee. Here’s exactly how revenue is shared. Full details live in the{" "}
          <span className="font-semibold">Studio Partner Agreement</span> (in <code className="rounded bg-ink-100 px-1">docs/partner-agreement.md</code>).
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse overflow-hidden rounded-2xl border border-ink-100 text-left text-sm">
            <thead className="bg-ink-900 text-white">
              <tr>
                <th className="p-4 font-semibold">Booking type</th>
                <th className="p-4 font-semibold">What the studio earns</th>
                <th className="p-4 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {rateRows.map((r, i) => (
                <tr key={r[0]} className={i % 2 ? "bg-ink-50/50" : "bg-white"}>
                  <td className="p-4 font-semibold text-ink-900">{r[0]}</td>
                  <td className="p-4 text-ink-700">{r[1]}</td>
                  <td className="p-4 text-ink-500">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-400">
          Illustrative rates for a prototype. Final rates are set per studio in a signed agreement and
          should be reviewed by a licensed Thai lawyer.
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-page pb-8">
        <h2 className="section-title">Studio FAQ</h2>
        <div className="mt-6 divide-y divide-ink-100 rounded-2xl border border-ink-100">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold text-ink-900 marker:hidden">
                <span className="mr-2 text-sunset-500 group-open:rotate-45 inline-block transition">+</span>
                {f.q}
              </summary>
              <p className="mt-2 pl-6 text-sm text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="container-page py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-ink-100 bg-white p-8 shadow-sm">
          <h2 className="font-display text-2xl font-extrabold text-ink-900">Apply to become a partner</h2>
          <p className="mt-2 text-sm text-ink-600">
            Tell us about your studio and we’ll be in touch within two business days.
          </p>
          <form className="mt-6 space-y-4">
            <Field label="Studio name" placeholder="e.g. Flow House Thonglor" />
            <Field label="Your name" placeholder="Contact person" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Neighborhood" placeholder="e.g. Ekkamai" />
              <Field label="Main discipline" placeholder="e.g. Reformer pilates" />
            </div>
            <Field label="Line ID or email" placeholder="How we reach you" />
            <button
              type="button"
              className="btn-primary w-full"
              aria-disabled
              title="Prototype — submission is disabled"
            >
              Submit application
            </button>
            <p className="text-center text-xs text-ink-400">
              Prototype form — no data is sent. Wire this to your CRM (HubSpot/Airtable) to go live.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink-700">{label}</span>
      <input
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-ink-200 px-4 py-2.5 text-sm outline-none focus:border-jade-400 focus:ring-2 focus:ring-jade-100"
      />
    </label>
  );
}
