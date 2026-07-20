"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ClassSession, Discipline, Weekday } from "@/lib/types";
import { DISCIPLINE_LIST, disciplineMeta } from "@/lib/disciplines";
import { thb } from "@/lib/utils";

const WEEKDAYS: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export type ClassRow = ClassSession & { studioName: string };

export default function ClassesClient({ classes }: { classes: ClassRow[] }) {
  const [day, setDay] = useState<Weekday>("Mon");
  const [discipline, setDiscipline] = useState<Discipline | "all">("all");

  const availableDisciplines = useMemo(() => {
    const present = new Set<Discipline>(classes.map((c) => c.discipline));
    return DISCIPLINE_LIST.filter((d) => present.has(d.id));
  }, [classes]);

  const rows = useMemo(
    () =>
      classes
        .filter((c) => c.day === day && (discipline === "all" || c.discipline === discipline))
        .sort((a, b) => a.time.localeCompare(b.time)),
    [classes, day, discipline]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {WEEKDAYS.map((d) => (
          <button
            key={d}
            onClick={() => setDay(d)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              day === d ? "bg-ink-900 text-white" : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setDiscipline("all")}
          className={`chip ${discipline === "all" ? "border-sunset-500 bg-sunset-50 text-sunset-700" : ""}`}
        >
          All
        </button>
        {availableDisciplines.map((d) => (
          <button
            key={d.id}
            onClick={() => setDiscipline(d.id === discipline ? "all" : d.id)}
            className={`chip ${discipline === d.id ? "border-sunset-500 bg-sunset-50 text-sunset-700" : ""}`}
          >
            <span>{d.emoji}</span>
            {d.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-ink-500">
        {rows.length} class{rows.length === 1 ? "" : "es"} on {day}
      </p>

      {rows.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-ink-200 p-12 text-center text-ink-500">
          Nothing scheduled for this filter. Try another day or discipline.
        </div>
      ) : (
        <div className="mt-4 divide-y divide-ink-100 rounded-2xl border border-ink-100">
          {rows.map((c) => {
            const m = disciplineMeta(c.discipline);
            return (
              <div key={c.id} className="flex flex-wrap items-center gap-4 p-4">
                <div className="w-16 font-mono text-sm font-semibold text-ink-900">{c.time}</div>
                <div className="flex-1 min-w-[14rem]">
                  <div className="font-semibold text-ink-900">
                    {m.emoji} {c.title}
                  </div>
                  <Link href={`/studios/${c.studioSlug}`} className="text-xs text-sunset-600 hover:underline">
                    {c.studioName}
                  </Link>
                  <span className="text-xs text-ink-500"> · {c.instructor} · {c.durationMin} min · {c.level}</span>
                </div>
                <div className="text-sm text-ink-600">
                  {c.credits} credit{c.credits === 1 ? "" : "s"} · {thb(c.priceThb)}
                </div>
                <Link href={`/studios/${c.studioSlug}`} className="btn-ghost px-4 py-1.5 text-xs">
                  Book
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
