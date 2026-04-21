import Link from "next/link";
import { Logo } from "./logo";

const nav = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Products" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-grid/60 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-9 w-auto" />
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-ink/70 transition hover:bg-mist hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/catalog"
            className="ml-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-dark"
          >
            View catalogue
          </Link>
        </nav>
      </div>
    </header>
  );
}
