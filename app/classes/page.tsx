import type { Metadata } from "next";
import ClassesClient, { type ClassRow } from "@/components/ClassesClient";
import { getStudios } from "@/lib/queries";
import { CLASSES } from "@/lib/data/classes";

export const metadata: Metadata = {
  title: "Weekly classes · MoveBangkok",
  description: "A live weekly timetable of every bookable class across Bangkok — filter by day and discipline.",
};

export default function ClassesPage() {
  const nameBySlug = new Map(getStudios().map((s) => [s.slug, s.name]));
  const classes: ClassRow[] = CLASSES.map((c) => ({
    ...c,
    studioName: nameBySlug.get(c.studioSlug) ?? c.studioSlug,
  }));

  return (
    <div className="container-page py-12">
      <header className="max-w-2xl">
        <h1 className="section-title">This week in Bangkok</h1>
        <p className="mt-3 text-ink-600">
          Every class, every studio, one timetable. Pick a day, find your session, book with credits.
        </p>
      </header>
      <div className="mt-10">
        <ClassesClient classes={classes} />
      </div>
    </div>
  );
}
