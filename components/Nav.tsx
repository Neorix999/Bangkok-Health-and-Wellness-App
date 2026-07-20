import Link from "next/link";

const links = [
  { href: "/discover", label: "Discover" },
  { href: "/classes", label: "Classes" },
  { href: "/pricing", label: "Passes" },
  { href: "/partners", label: "For Studios" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/85 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-sunset-500 text-lg font-black text-white">
            M
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-ink-900">
            Move<span className="text-sunset-500">Bangkok</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-600 transition hover:text-ink-900"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/pricing" className="btn-primary hidden sm:inline-flex">
            Get a pass
          </Link>
          <Link href="/partners" className="btn-ghost">
            List your studio
          </Link>
        </div>
      </nav>
    </header>
  );
}
