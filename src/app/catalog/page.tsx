import Image from "next/image";
import Link from "next/link";
import {
  categories,
  products,
  productsByCategory,
} from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export const metadata = {
  title: "Product Catalogue",
  description:
    "Kayochem product catalogue — tile and stone adhesives, epoxy grouts, stone & marble products and waterproofing systems.",
};

export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <div className="wave-tint absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.4fr_1fr] md:items-center md:py-24">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky">
              Product catalogue
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl">
              Installation systems for stone, tile and water.
            </h1>
            <p className="mt-5 max-w-xl text-white/75">
              {products.length} products across {categories.length} interlocking
              ranges — from C1TE thinsets up to C2TES2 high-flex adhesives, plus
              epoxy grouts, polyester fillers and waterproofing.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((c) => (
                <a
                  key={c.slug}
                  href={`#${c.slug}`}
                  className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-sky hover:bg-white/10"
                >
                  {c.title}
                </a>
              ))}
            </div>
          </div>
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 shadow-xl md:block">
            <Image
              src="/images/cat-stone.jpg"
              alt="Natural stone in hand"
              fill
              sizes="400px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {categories.map((cat, idx) => {
        const items = productsByCategory(cat.slug);
        return (
          <section
            key={cat.slug}
            id={cat.slug}
            className={`${idx % 2 ? "bg-mist" : "bg-white"} scroll-mt-24`}
          >
            <div className="mx-auto max-w-6xl px-6 py-20">
              <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:items-center">
                <div className="relative h-56 overflow-hidden rounded-2xl border border-grid/60 shadow-sm md:h-64">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-navy-deep/70 via-navy-deep/10 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-navy">
                    Range · {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                    {items.length} product{items.length === 1 ? "" : "s"}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold text-navy md:text-4xl">
                    {cat.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-ink/75">{cat.tagline}</p>
                </div>
              </div>
              {items.length > 0 ? (
                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
                </div>
              ) : (
                <div className="mt-12 rounded-2xl border border-dashed border-grid/80 bg-white/60 p-10 text-center">
                  <p className="font-display text-sm font-semibold text-navy">
                    Coming soon
                  </p>
                  <p className="mt-2 text-sm text-ink/70">
                    Products in this range are being added to the catalogue.
                    Contact us for data sheets.
                  </p>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="overflow-hidden rounded-3xl border border-grid/60 bg-white shadow-sm">
          <div className="grid gap-10 p-10 md:grid-cols-[1.2fr_1fr] md:p-14">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                Technical data
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy md:text-4xl">
                Need the full spec sheet?
              </h2>
              <p className="mt-4 text-ink/75">
                Coverage figures depend on tile size, substrate smoothness and
                evenness — we&apos;ll send full TDS and application notes for
                any product listed above.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-dark"
                >
                  Talk to Kayochem
                </Link>
                <Link
                  href="/"
                  className="rounded-full border border-grid px-6 py-3 text-sm font-semibold text-navy hover:border-navy"
                >
                  Back to home
                </Link>
              </div>
            </div>
            <ul className="grid gap-4 text-sm">
              {[
                "Type 1 (C1TE) through Type 4 (C2TES2) cement adhesives",
                "Two-component PU-modified epoxy adhesives",
                "Epoxy grouts in 40 shades — acid and chemical resistant",
                "Polyester thixotropic gels for seamless stone finish",
              ].map((t) => (
                <li
                  key={t}
                  className="flex gap-3 rounded-2xl border border-grid/60 bg-mist/60 p-4"
                >
                  <span
                    aria-hidden
                    className="mt-1 h-2 w-2 flex-none rounded-full bg-brand"
                  />
                  <span className="text-ink/80">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
