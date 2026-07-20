import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink-100 bg-ink-900 text-ink-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-sunset-500 text-base font-black text-white">
              M
            </span>
            <span className="font-display text-lg font-extrabold text-white">MoveBangkok</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-ink-300">
            One pass to every studio in Bangkok — dance, pole, pilates, yoga, muay thai, music,
            acting and more. Built for locals and travellers.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-300">
            <li><Link href="/discover" className="hover:text-white">Discover studios</Link></li>
            <li><Link href="/classes" className="hover:text-white">Weekly classes</Link></li>
            <li><Link href="/pricing" className="hover:text-white">Passes &amp; pricing</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Studios</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-300">
            <li><Link href="/partners" className="hover:text-white">List your studio</Link></li>
            <li><Link href="/partners#pricing" className="hover:text-white">Partner terms</Link></li>
            <li><Link href="/partners#faq" className="hover:text-white">How payouts work</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Bangkok</h4>
          <p className="mt-4 text-sm text-ink-300">
            Made in Krung Thep. Pay with card, PromptPay or Line Pay. Thai &amp; English support.
          </p>
        </div>
      </div>
      <div className="border-t border-ink-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-ink-400 sm:flex-row">
          <span>© {new Date().getFullYear()} MoveBangkok. Demo marketplace.</span>
          <span>Prototype — not a live booking service.</span>
        </div>
      </div>
    </footer>
  );
}
