import type { Discipline, DisciplineMeta } from "./types";
import { disciplineMeta } from "./disciplines";

export function thb(amount: number): string {
  return "฿" + amount.toLocaleString("en-US");
}

/** Deterministic CSS linear-gradient string for a discipline (offline thumbnails). */
export function gradientFor(discipline: Discipline): string {
  const meta: DisciplineMeta = disciplineMeta(discipline);
  return `linear-gradient(135deg, ${meta.gradient[0]}, ${meta.gradient[1]})`;
}

/** Blend gradient for a studio with multiple disciplines. */
export function studioGradient(disciplines: Discipline[]): string {
  const first = disciplines[0] ?? "movement";
  const second = disciplines[1] ?? disciplines[0] ?? "movement";
  const a = disciplineMeta(first).gradient[0];
  const b = disciplineMeta(second).gradient[1];
  return `linear-gradient(135deg, ${a}, ${b})`;
}

export function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function stars(rating: number): string {
  const full = Math.round(rating);
  return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
}
