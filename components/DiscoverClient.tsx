"use client";

import { useMemo, useState } from "react";
import type { Discipline, Studio } from "@/lib/types";
import { DISCIPLINE_LIST } from "@/lib/disciplines";
import StudioCard from "./StudioCard";

export default function DiscoverClient({
  studios,
  neighborhoods,
  initialDiscipline = "all",
}: {
  studios: Studio[];
  neighborhoods: string[];
  initialDiscipline?: Discipline | "all";
}) {
  const [discipline, setDiscipline] = useState<Discipline | "all">(initialDiscipline);
  const [neighborhood, setNeighborhood] = useState<string>("all");
  const [query, setQuery] = useState("");

  // Only show discipline chips that actually have studios.
  const availableDisciplines = useMemo(() => {
    const present = new Set<Discipline>();
    studios.forEach((s) => s.disciplines.forEach((d) => present.add(d)));
    return DISCIPLINE_LIST.filter((d) => present.has(d.id));
  }, [studios]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studios.filter((s) => {
      if (discipline !== "all" && !s.disciplines.includes(discipline)) return false;
      if (neighborhood !== "all" && s.neighborhood !== neighborhood) return false;
      if (q) {
        const hay = `${s.name} ${s.neighborhood} ${s.description} ${s.disciplines.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [studios, discipline, neighborhood, query]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search studios, disciplines, neighborhoods…"
            className="w-full rounded-full border border-ink-200 px-5 py-3 text-sm outline-none focus:border-sunset-400 focus:ring-2 focus:ring-sunset-100"
          />
          <select
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            className="rounded-full border border-ink-200 px-4 py-3 text-sm outline-none focus:border-sunset-400 sm:w-56"
          >
            <option value="all">All neighborhoods</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>

        <div className="-mx-1 flex flex-wrap gap-2">
          <button
            onClick={() => setDiscipline("all")}
            className={`chip transition ${discipline === "all" ? "border-sunset-500 bg-sunset-50 text-sunset-700" : ""}`}
          >
            All disciplines
          </button>
          {availableDisciplines.map((d) => (
            <button
              key={d.id}
              onClick={() => setDiscipline(d.id === discipline ? "all" : d.id)}
              className={`chip transition ${discipline === d.id ? "border-sunset-500 bg-sunset-50 text-sunset-700" : ""}`}
            >
              <span>{d.emoji}</span>
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-500">
        {results.length} studio{results.length === 1 ? "" : "s"}
        {discipline !== "all" ? ` · ${discipline}` : ""}
        {neighborhood !== "all" ? ` · ${neighborhood}` : ""}
      </p>

      {results.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-ink-200 p-12 text-center text-ink-500">
          No studios match those filters yet — try widening your search.
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((s) => (
            <StudioCard key={s.slug} studio={s} />
          ))}
        </div>
      )}
    </div>
  );
}
