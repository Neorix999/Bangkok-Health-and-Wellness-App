import type { Discipline, DisciplineMeta } from "./types";

// Canonical catalog of disciplines the marketplace covers, with display metadata.
export const DISCIPLINES: Record<Discipline, DisciplineMeta> = {
  yoga: { id: "yoga", label: "Yoga", emoji: "🧘", gradient: ["#04c7b1", "#058075"], blurb: "Vinyasa, hatha, yin & hot yoga across the city." },
  pilates: { id: "pilates", label: "Pilates", emoji: "🤸", gradient: ["#ff7a36", "#f03d05"], blurb: "Reformer & mat pilates studios." },
  pole: { id: "pole", label: "Pole", emoji: "💃", gradient: ["#e0459e", "#7f210e"], blurb: "Pole fitness, exotic & spin." },
  dance: { id: "dance", label: "Dance", emoji: "🕺", gradient: ["#8b5cf6", "#f03d05"], blurb: "Hip-hop, contemporary, K-pop, ballet & more." },
  aerial: { id: "aerial", label: "Aerial", emoji: "🎪", gradient: ["#1de4ca", "#8b5cf6"], blurb: "Silks, hoop & aerial hammock." },
  barre: { id: "barre", label: "Barre", emoji: "🩰", gradient: ["#ffa870", "#e0459e"], blurb: "Ballet-inspired barre sculpting." },
  movement: { id: "movement", label: "Movement", emoji: "🌀", gradient: ["#51f7dc", "#00a091"], blurb: "Animal flow, mobility & somatic movement." },
  "martial-arts": { id: "martial-arts", label: "Martial Arts", emoji: "🥋", gradient: ["#4d4e5a", "#161619"], blurb: "BJJ, karate, capoeira & self-defense." },
  "muay-thai": { id: "muay-thai", label: "Muay Thai", emoji: "🥊", gradient: ["#ff5a0f", "#7f210e"], blurb: "Authentic Thai boxing camps & gyms." },
  boxing: { id: "boxing", label: "Boxing", emoji: "🥊", gradient: ["#f03d05", "#26262d"], blurb: "Boxing & HIIT boxing studios." },
  meditation: { id: "meditation", label: "Meditation", emoji: "🪷", gradient: ["#90ffe9", "#058075"], blurb: "Guided, breathwork & mindfulness." },
  "sound-healing": { id: "sound-healing", label: "Sound Healing", emoji: "🔔", gradient: ["#c7fff4", "#00a091"], blurb: "Sound baths & singing bowls." },
  music: { id: "music", label: "Music", emoji: "🎶", gradient: ["#8b5cf6", "#04c7b1"], blurb: "Vocal, piano, guitar & production lessons." },
  acting: { id: "acting", label: "Acting", emoji: "🎭", gradient: ["#ffa870", "#c72c06"], blurb: "Drama, improv & screen acting workshops." },
  climbing: { id: "climbing", label: "Climbing", emoji: "🧗", gradient: ["#1de4ca", "#0d544f"], blurb: "Bouldering & rope climbing gyms." },
  fitness: { id: "fitness", label: "Fitness", emoji: "💪", gradient: ["#ff7a36", "#00a091"], blurb: "Functional training, HIIT & strength." },
};

export const DISCIPLINE_LIST: DisciplineMeta[] = Object.values(DISCIPLINES);

export function disciplineMeta(id: Discipline): DisciplineMeta {
  return DISCIPLINES[id];
}
