import type { Metadata } from "next";
import DiscoverClient from "@/components/DiscoverClient";
import { getStudios, getNeighborhoods } from "@/lib/queries";
import { DISCIPLINES } from "@/lib/disciplines";
import type { Discipline } from "@/lib/types";

export const metadata: Metadata = {
  title: "Discover studios · MoveBangkok",
  description: "Browse every movement, wellness and creative studio in Bangkok by discipline and neighborhood.",
};

export default function DiscoverPage({
  searchParams,
}: {
  searchParams: { d?: string };
}) {
  const studios = getStudios();
  const neighborhoods = getNeighborhoods();
  const d = searchParams?.d;
  const initialDiscipline: Discipline | "all" =
    d && d in DISCIPLINES ? (d as Discipline) : "all";

  return (
    <div className="container-page py-12">
      <header className="max-w-2xl">
        <h1 className="section-title">Discover Bangkok’s movement scene</h1>
        <p className="mt-3 text-ink-600">
          Every dance floor, reformer bed, pole room, ring and stage in the city — in one place.
          Filter by what moves you.
        </p>
      </header>
      <div className="mt-10">
        <DiscoverClient
          studios={studios}
          neighborhoods={neighborhoods}
          initialDiscipline={initialDiscipline}
        />
      </div>
    </div>
  );
}
