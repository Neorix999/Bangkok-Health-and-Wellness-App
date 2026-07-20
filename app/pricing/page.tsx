import type { Metadata } from "next";
import Link from "next/link";
import { getPlans } from "@/lib/queries";
import { thb } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Passes & pricing · MoveBangkok",
  description: "Tourist Explorer passes and local monthly memberships — one pool of credits across every studio in Bangkok.",
};

export default function PricingPage() {
  const plans = getPlans();
  const tourist = plans.filter((p) => p.audience === "tourist");
  const local = plans.filter((p) => p.audience !== "tourist");

  return (
    <div className="container-page py-14">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="section-title">One pass. Every studio.</h1>
        <p className="mt-3 text-ink-600">
          Credits work across every discipline and neighborhood. Premium classes (reformer, aerial)
          cost a few more credits; most classes are 1–2.
        </p>
      </header>

      {tourist.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-ink-900">🧳 Visiting Bangkok</h2>
          <p className="text-sm text-ink-500">One-time passes — no subscription, activate when you land.</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tourist.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-14">
        <h2 className="font-display text-xl font-bold text-ink-900">🏙️ Living in Bangkok</h2>
        <p className="text-sm text-ink-500">Monthly memberships — cancel anytime, credits refresh each month.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {local.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </section>

      <p className="mx-auto mt-12 max-w-2xl text-center text-xs text-ink-400">
        Illustrative pricing for a prototype. Pay with card, PromptPay or Line Pay. Studios are paid a
        wholesale rate per visit; see the <Link href="/partners" className="underline">partner terms</Link>.
      </p>
    </div>
  );
}

function PlanCard({ plan }: { plan: ReturnType<typeof getPlans>[number] }) {
  return (
    <div
      className={`relative flex flex-col rounded-3xl border p-6 ${
        plan.highlight ? "border-sunset-500 shadow-lg ring-1 ring-sunset-200" : "border-ink-100 shadow-sm"
      }`}
    >
      {plan.highlight && (
        <span className="absolute -top-3 left-6 rounded-full bg-sunset-500 px-3 py-1 text-xs font-bold text-white">
          Most popular
        </span>
      )}
      <h3 className="font-display text-lg font-bold text-ink-900">{plan.name}</h3>
      <div className="mt-3 flex items-end gap-1">
        <span className="font-display text-3xl font-extrabold text-ink-900">{thb(plan.priceThb)}</span>
        <span className="pb-1 text-sm text-ink-500">
          {plan.cadence === "monthly" ? "/mo" : "one-time"}
        </span>
      </div>
      <div className="mt-2 text-sm font-semibold text-jade-700">
        {plan.credits === "unlimited" ? "Unlimited credits" : `${plan.credits} credits`}
      </div>
      <ul className="mt-5 flex-1 space-y-2 text-sm text-ink-700">
        {plan.perks.map((perk) => (
          <li key={perk} className="flex gap-2">
            <span className="text-jade-500">✓</span>
            {perk}
          </li>
        ))}
      </ul>
      {plan.note && <p className="mt-4 text-xs text-ink-400">{plan.note}</p>}
      <button className={`mt-6 ${plan.highlight ? "btn-primary" : "btn-dark"}`}>Choose {plan.name}</button>
    </div>
  );
}
