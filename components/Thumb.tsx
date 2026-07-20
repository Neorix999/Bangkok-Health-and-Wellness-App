import type { Discipline } from "@/lib/types";
import { disciplineMeta } from "@/lib/disciplines";
import { studioGradient } from "@/lib/utils";

/** Offline gradient "photo" placeholder keyed on a studio's disciplines. */
export default function Thumb({
  disciplines,
  className = "",
  label,
}: {
  disciplines: Discipline[];
  className?: string;
  label?: string;
}) {
  const primary = disciplines[0] ?? "movement";
  const meta = disciplineMeta(primary);
  return (
    <div
      className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: studioGradient(disciplines) }}
      aria-hidden={label ? undefined : true}
    >
      <span className="text-5xl drop-shadow-sm sm:text-6xl">{meta.emoji}</span>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
      {label ? (
        <span className="absolute bottom-2 left-3 text-xs font-semibold text-white/90">{label}</span>
      ) : null}
    </div>
  );
}
