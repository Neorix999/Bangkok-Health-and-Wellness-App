import type { MembershipPlan } from "@/lib/types";

// ---------------------------------------------------------------------------
// MoveBangkok membership plans. Hybrid model: buy credits, spend them across
// any partner studio; MoveBangkok takes a commission on each booking.
// ---------------------------------------------------------------------------

export const PLANS: MembershipPlan[] = [
  {
    id: "bangkok-7-day-explorer",
    name: "Bangkok 7-Day Explorer",
    audience: "tourist",
    priceThb: 1490,
    cadence: "one-time",
    credits: 15,
    perks: [
      "15 credits valid for 7 days",
      "Book across every partner studio",
      "Free mat & towel rental where available",
      "English-speaking concierge chat",
      "No sign-up or cancellation fee",
    ],
    note: "Perfect for a week of yoga, Muay Thai and pole while you're in town.",
  },
  {
    id: "bangkok-14-day-voyager",
    name: "Bangkok 14-Day Voyager",
    audience: "tourist",
    priceThb: 2690,
    cadence: "one-time",
    credits: 30,
    perks: [
      "30 credits valid for 14 days",
      "Book across every partner studio",
      "Free mat & towel rental where available",
      "One complimentary sound-healing session",
      "Priority booking for popular evening classes",
      "English-speaking concierge chat",
    ],
    note: "Our best value for longer stays and slow travellers.",
  },
  {
    id: "local-starter-monthly",
    name: "Local Starter",
    audience: "local",
    priceThb: 990,
    cadence: "monthly",
    credits: 8,
    perks: [
      "8 credits every month",
      "Roll over up to 4 unused credits",
      "Member-only class discounts",
      "Cancel anytime",
    ],
    note: "A relaxed 1–2 classes a week to build the habit.",
  },
  {
    id: "local-regular-monthly",
    name: "Local Regular",
    audience: "local",
    priceThb: 1990,
    cadence: "monthly",
    credits: 20,
    perks: [
      "20 credits every month",
      "Roll over up to 8 unused credits",
      "Bring-a-friend guest pass each month",
      "10% off retail and workshops",
      "Priority booking window",
      "Cancel anytime",
    ],
    highlight: true,
    note: "Our most popular plan — ideal for 4–5 classes a week.",
  },
  {
    id: "unlimited-monthly",
    name: "Unlimited",
    audience: "unlimited",
    priceThb: 3900,
    cadence: "monthly",
    credits: "unlimited",
    perks: [
      "Unlimited classes across all partner studios",
      "Book up to 3 classes per day",
      "Two guest passes every month",
      "15% off retail, workshops and retreats",
      "Dedicated member concierge",
      "Freeze your plan for up to 30 days a year",
    ],
    note: "For the daily movers who want it all.",
  },
];
