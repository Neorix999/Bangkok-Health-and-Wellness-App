// ---------------------------------------------------------------------------
// Core domain types for the MoveBangkok marketplace.
// Both the UI and the seed data conform to these shapes.
// ---------------------------------------------------------------------------

export type Discipline =
  | "yoga"
  | "pilates"
  | "pole"
  | "dance"
  | "aerial"
  | "barre"
  | "movement"
  | "martial-arts"
  | "muay-thai"
  | "boxing"
  | "meditation"
  | "sound-healing"
  | "music"
  | "acting"
  | "climbing"
  | "fitness";

export interface DisciplineMeta {
  id: Discipline;
  label: string;
  emoji: string;
  /** Two Tailwind color stops used to build the gradient thumbnail. */
  gradient: [string, string];
  blurb: string;
}

export interface Studio {
  slug: string;
  name: string;
  disciplines: Discipline[];
  /** Bangkok neighborhood, e.g. "Thonglor", "Ari", "Sathorn". */
  neighborhood: string;
  address: string;
  description: string;
  /** Lowest drop-in price in Thai Baht. */
  priceFromThb: number;
  /** Average rating, 0–5. */
  rating: number;
  reviewCount: number;
  amenities: string[];
  languages: string[];
  /** Whether the studio is verified / hosted directly (a signed partner). */
  partner: boolean;
  featured?: boolean;
  instagram?: string;
  website?: string;
  /** Origin of the listing — helps show "aggregated from" provenance. */
  source: "movebangkok" | "mindbody" | "classpass" | "eventpop" | "direct";
}

export type ClassLevel = "all" | "beginner" | "intermediate" | "advanced";
export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface ClassSession {
  id: string;
  studioSlug: string;
  title: string;
  discipline: Discipline;
  instructor: string;
  day: Weekday;
  /** 24h start time, e.g. "18:30". */
  time: string;
  durationMin: number;
  level: ClassLevel;
  /** Credit cost when booked with a MoveBangkok pass. */
  credits: number;
  /** Drop-in price in Thai Baht for a direct booking. */
  priceThb: number;
  spotsLeft: number;
}

export interface MembershipPlan {
  id: string;
  name: string;
  /** Who the plan targets. */
  audience: "tourist" | "local" | "unlimited";
  priceThb: number;
  /** Billing cadence. */
  cadence: "one-time" | "monthly";
  credits: number | "unlimited";
  perks: string[];
  highlight?: boolean;
  note?: string;
}
