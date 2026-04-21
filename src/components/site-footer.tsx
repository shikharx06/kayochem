import Link from "next/link";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-grid/60 bg-navy-deep text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="rounded-xl bg-white/5 p-4 inline-flex">
            <Logo className="h-10 w-auto [&_*]:!text-white" />
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
            Kayochem is an emerging name in the construction chemicals industry,
            backed by deep expertise and manufactured under strict supervision
            by skilled professionals.
          </p>
          <p className="mt-4 font-display text-sm italic tracking-wide text-sky">
            Built for Strength &amp; Durability
          </p>
        </div>
        <div>
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.28em] text-white">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="hover:text-white">
                Product catalogue
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.28em] text-white">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>info@kayochem.com</li>
            <li>+91 00000 00000</li>
            <li>India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Kayochem Solutions. All rights reserved.
      </div>
    </footer>
  );
}
