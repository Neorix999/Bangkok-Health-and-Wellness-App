import { STUDIOS } from "./data/studios";
import { CLASSES } from "./data/classes";
import { PLANS } from "./data/plans";
import type { ClassSession, Discipline, Studio, Weekday } from "./types";

export const WEEKDAYS: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function getStudios(): Studio[] {
  return STUDIOS;
}

export function getFeaturedStudios(limit = 6): Studio[] {
  const featured = STUDIOS.filter((s) => s.featured);
  const pool = featured.length >= limit ? featured : STUDIOS;
  return pool.slice(0, limit);
}

export function getStudioBySlug(slug: string): Studio | undefined {
  return STUDIOS.find((s) => s.slug === slug);
}

export function filterStudios(opts: {
  discipline?: Discipline | "all";
  neighborhood?: string | "all";
  query?: string;
}): Studio[] {
  const q = (opts.query ?? "").trim().toLowerCase();
  return STUDIOS.filter((s) => {
    if (opts.discipline && opts.discipline !== "all" && !s.disciplines.includes(opts.discipline)) return false;
    if (opts.neighborhood && opts.neighborhood !== "all" && s.neighborhood !== opts.neighborhood) return false;
    if (q) {
      const hay = `${s.name} ${s.neighborhood} ${s.description} ${s.disciplines.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function getNeighborhoods(): string[] {
  return Array.from(new Set(STUDIOS.map((s) => s.neighborhood))).sort();
}

export function getClassesForStudio(slug: string): ClassSession[] {
  return CLASSES.filter((c) => c.studioSlug === slug);
}

export function getWeeklySchedule(): Record<Weekday, ClassSession[]> {
  const map = Object.fromEntries(WEEKDAYS.map((d) => [d, [] as ClassSession[]])) as Record<Weekday, ClassSession[]>;
  for (const c of CLASSES) map[c.day]?.push(c);
  for (const d of WEEKDAYS) map[d].sort((a, b) => a.time.localeCompare(b.time));
  return map;
}

export function getPlans() {
  return PLANS;
}

export function countByDiscipline(): { discipline: Discipline; count: number }[] {
  const counts = new Map<Discipline, number>();
  for (const s of STUDIOS) for (const d of s.disciplines) counts.set(d, (counts.get(d) ?? 0) + 1);
  return Array.from(counts.entries()).map(([discipline, count]) => ({ discipline, count }));
}

export function marketplaceStats() {
  const disciplines = new Set<Discipline>();
  const neighborhoods = new Set<string>();
  for (const s of STUDIOS) {
    s.disciplines.forEach((d) => disciplines.add(d));
    neighborhoods.add(s.neighborhood);
  }
  return {
    studios: STUDIOS.length,
    classes: CLASSES.length,
    disciplines: disciplines.size,
    neighborhoods: neighborhoods.size,
  };
}
