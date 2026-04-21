import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

const highlights = [
  {
    title: "Premium raw materials",
    body: "Every formulation starts with high-grade inputs so finished construction can outlast its environment.",
  },
  {
    title: "Strict supervision",
    body: "Manufactured under close oversight by skilled professionals, with batch-level quality control.",
  },
  {
    title: "Innovation is our motto",
    body: "We continuously integrate new technologies to raise the bar on durability, bond and workability.",
  },
];

const stats = [
  { k: "40+", v: "Epoxy grout shades" },
  { k: "C2TES2", v: "Highest adhesive class" },
  { k: "7", v: "Core product lines" },
  { k: "100%", v: "Made under supervision" },
];

const featured = ["primo-202", "kayo-epoxy-444", "stone-pro-404"]
  .map((slug) => products.find((p) => p.slug === slug))
  .filter(Boolean) as typeof products;

export default function Page() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep">
        <div className="absolute inset-0 overflow-hidden">
          <div className="anim-kenburns relative h-full w-full">
            <Image
              src="/images/hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-55"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/75 to-navy/20" />

        {/* blueprint scan-line — sweeps once on load */}
        <div
          aria-hidden
          className="anim-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky to-transparent"
        />

        {/* ambient engineering markers */}
        <div
          aria-hidden
          className="anim-pulse pointer-events-none absolute left-[8%] top-[18%] hidden h-16 w-16 rounded-full border border-sky/30 md:block"
        />
        <div
          aria-hidden
          className="anim-drift pointer-events-none absolute right-[12%] top-[22%] hidden h-24 w-24 md:block"
          style={{ animationDelay: "1.5s" }}
        >
          <div className="bg-grid-soft h-full w-full rounded-2xl opacity-25" />
        </div>
        <div
          aria-hidden
          className="anim-pulse pointer-events-none absolute bottom-[16%] right-[8%] hidden h-2 w-24 bg-gradient-to-r from-transparent via-sky/60 to-transparent md:block"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1.15fr_1fr] md:py-32">
          <div className="text-white">
            <p
              className="anim-reveal font-display text-xs font-semibold uppercase tracking-[0.32em] text-sky"
              style={{ animationDelay: "80ms" }}
            >
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="anim-pulse inline-block h-1.5 w-1.5 rounded-full bg-sky"
                />
                Kayochem Solutions
              </span>
            </p>
            <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.05] md:text-6xl">
              <span
                className="anim-fade block [animation-duration:1.2s]"
                style={{ animationDelay: "180ms" }}
              >
                Built for
              </span>
              <span
                className="anim-fade block [animation-duration:1.4s]"
                style={{ animationDelay: "480ms" }}
              >
                <span className="anim-sheen block bg-gradient-to-r from-sky via-white to-sky bg-clip-text text-transparent">
                  Strength &amp; Durability
                </span>
              </span>
            </h1>
            <p
              className="anim-reveal mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
              style={{ animationDelay: "480ms" }}
            >
              High-quality construction chemicals — tile and stone adhesives,
              epoxy grouts, stone &amp; marble solutions, and waterproofing
              systems. Formulated with premium raw materials and manufactured
              under strict supervision.
            </p>
            <div
              className="anim-reveal mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "620ms" }}
            >
              <Link
                href="/catalog"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy shadow-lg shadow-navy-deep/30 transition hover:bg-sky hover:text-navy-deep"
              >
                Explore the catalogue
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-sky hover:bg-white/10"
              >
                About Kayochem
              </Link>
            </div>
            <dl className="mt-14 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.v}
                  className="anim-reveal relative pl-3"
                  style={{ animationDelay: `${780 + i * 90}ms` }}
                >
                  <span
                    aria-hidden
                    className="absolute left-0 top-1 h-6 w-px bg-sky/60"
                  />
                  <dt
                    className="anim-tick font-display text-2xl font-extrabold text-white"
                    style={{ animationDelay: `${920 + i * 90}ms` }}
                  >
                    {s.k}
                  </dt>
                  <dd className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="hidden md:block" />
        </div>

        {/* hairline divider easing into next section */}
        <div
          aria-hidden
          className="anim-fade pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky/50 to-transparent"
          style={{ animationDelay: "1200ms" }}
        />
      </section>

      <section className="relative">
        <div className="wave-tint absolute inset-x-0 top-0 h-40" />
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                Product lines
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy md:text-4xl">
                A complete installation system, from substrate to finish.
              </h2>
              <p className="mt-4 text-ink/70">
                Four interlocking ranges built around a single promise: tiles,
                stones and waterproofing that stay put.
              </p>
            </div>
            <Link
              href="/catalog"
              className="text-sm font-semibold text-brand hover:text-brand-strong"
            >
              View all products →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/catalog#${c.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-grid/60 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/20 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4">
                    <h3 className="font-display text-lg font-bold text-white">
                      {c.title}
                    </h3>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm leading-relaxed text-ink/75">
                    {c.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    Browse range
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="relative">
            <div className="bg-grid-soft absolute -inset-6 rounded-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-grid/60 bg-white p-8 shadow-sm">
              <Image
                src="/images/drop.png"
                alt=""
                width={180}
                height={240}
                className="mx-auto"
              />
              <p className="mt-4 text-center font-display text-sm font-semibold uppercase tracking-[0.25em] text-navy">
                Innovation is our motto
              </p>
            </div>
          </div>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Why Kayochem
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy md:text-4xl">
              Engineered for the realities of Indian construction.
            </h2>
            <p className="mt-4 max-w-xl text-ink/75">
              Backed by deep expertise and industry experience, our mission is
              to deliver excellent customer satisfaction, reliable service and
              top-quality products at competitive prices.
            </p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {highlights.map((h) => (
                <li
                  key={h.title}
                  className="rounded-2xl border border-grid/60 bg-white p-5 shadow-sm"
                >
                  <h3 className="font-display text-base font-bold text-navy">
                    {h.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/70">{h.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Featured
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy md:text-4xl">
              Three products professionals ask for by name.
            </h2>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-semibold text-brand hover:text-brand-strong"
          >
            See every SKU →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="wave-tint absolute inset-0 opacity-40" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-16 text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky">
            Spec with confidence
          </p>
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">
            Ready to build something that lasts?
          </h2>
          <p className="max-w-2xl text-white/75">
            Talk to us about projects, distribution or technical data sheets —
            we&apos;ll match the right system to your substrate.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/catalog"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy shadow hover:bg-sky hover:text-navy-deep"
            >
              View catalogue
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
