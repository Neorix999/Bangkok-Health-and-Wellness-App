import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[50vh] place-items-center py-20 text-center">
      <div>
        <div className="text-5xl">🧭</div>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900">Lost the beat</h1>
        <p className="mt-2 text-ink-600">We couldn’t find that page or studio.</p>
        <Link href="/discover" className="btn-primary mt-6">Back to discover</Link>
      </div>
    </div>
  );
}
