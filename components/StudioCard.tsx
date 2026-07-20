import Link from "next/link";
import type { Studio } from "@/lib/types";
import { disciplineMeta } from "@/lib/disciplines";
import { thb, stars } from "@/lib/utils";
import Thumb from "./Thumb";

export default function StudioCard({ studio }: { studio: Studio }) {
  return (
    <Link href={`/studios/${studio.slug}`} className="card group flex flex-col">
      <div className="relative">
        <Thumb disciplines={studio.disciplines} className="h-40 w-full" />
        {studio.partner ? (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-jade-700 shadow-sm">
            ✓ Partner
          </span>
        ) : (
          <span className="absolute right-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink-600 shadow-sm">
            Aggregated
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-bold text-ink-900 group-hover:text-sunset-600">
            {studio.name}
          </h3>
          <span className="whitespace-nowrap text-sm font-semibold text-amber-500" title={`${studio.rating} rating`}>
            {stars(studio.rating)}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-ink-500">
          {studio.neighborhood} · {studio.reviewCount} reviews
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {studio.disciplines.slice(0, 3).map((d) => {
            const m = disciplineMeta(d);
            return (
              <span key={d} className="chip">
                <span>{m.emoji}</span>
                {m.label}
              </span>
            );
          })}
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-sm text-ink-500">
            from <span className="font-bold text-ink-900">{thb(studio.priceFromThb)}</span>
          </span>
          <span className="text-sm font-semibold text-sunset-600 group-hover:underline">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
