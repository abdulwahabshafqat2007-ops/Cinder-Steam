import Link from "next/link";
import CartButton from "./CartButton";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-sm bg-bg/90 border-b border-bg-raised">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display italic text-xl tracking-tight">
          Cinder <span className="text-brass">&amp;</span> Steam
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-muted hover:text-ink transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/order"
            className="hidden sm:inline-block text-sm px-4 py-2 rounded-full bg-brass text-bg font-medium hover:bg-brass-dim transition-colors"
          >
            Order ahead
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}