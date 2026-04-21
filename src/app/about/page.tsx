import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About us",
  description:
    "Kayochem is an emerging name in the construction chemicals industry, delivering high-quality solutions built for strength and durability.",
};

const values = [
  {
    title: "Quality first",
    body: "Premium raw materials, strict supervision, and batch-level quality checks — before anything leaves the factory.",
  },
  {
    title: "Built for durability",
    body: "Systems engineered for the real conditions of Indian construction — wet areas, thermal movement, heavy traffic.",
  },
  {
    title: "Customer satisfaction",
    body: "Reliable service and responsive technical support, backed by competitive pricing across the range.",
  },
  {
    title: "Innovation",
    body: "We continuously integrate the latest technologies to advance product performance and set new industry benchmarks.",
  },
];

const pillars = [
  {
    head: "Tile & Stone Fixing Adhesives",
    sub: "C1TE through C2TES2 cementitious and PU-modified systems.",
  },
  {
    head: "Tile Joint Fillers",
    sub: "Cementitious and epoxy grouts in 40 shades.",
  },
  {
    head: "Stone & Marble Solutions",
    sub: "Polyester gels, transparent fillers and finishing aids.",
  },
  {
    head: "Waterproofing Systems",
    sub: "Protective systems for terraces, wet areas and submerged zones.",
  },
];

export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div className="bg-grid-soft absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:items-center md:py-28">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              About Kayochem
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-navy md:text-5xl">
              An emerging name in construction chemicals,{" "}
              <span className="text-brand">built on expertise.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
              Kayochem is backed by deep industry experience. We deliver
              high-quality construction solutions using premium raw materials,
              manufactured under strict supervision by skilled professionals.
            </p>
            <p className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.3em] text-navy/70">
              Built for Strength &amp; Durability
            </p>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-grid/60 bg-mist shadow-sm">
            <Image
              src="/images/drop.png"
              alt="Kayochem water drop emblem"
              fill
              sizes="500px"
              className="object-contain p-10"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-navy/95 p-5 text-white backdrop-blur">
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.3em] text-sky">
                Innovation is our motto
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                We continuously integrate new technologies to develop advanced
                products and set new industry benchmarks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky">
                Our mission
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold md:text-4xl">
                Deliver excellence — every bag, every bucket, every site.
              </h2>
            </div>
            <p className="text-white/80 md:text-lg">
              Our mission is to deliver excellent customer satisfaction,
              reliable service and top-quality products at competitive prices —
              building long relationships with contractors, specifiers and
              distributors across the country.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            What we make
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy md:text-4xl">
            Four product pillars, one integrated installation system.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <div
              key={p.head}
              className="flex flex-col rounded-2xl border border-grid/60 bg-white p-6 shadow-sm"
            >
              <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-navy">
                {p.head}
              </h3>
              <p className="mt-2 text-sm text-ink/70">{p.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-3xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Our values
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy md:text-4xl">
              What we hold ourselves to.
            </h2>
          </div>
          <dl className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-grid/60 bg-white p-6 shadow-sm"
              >
                <dt className="font-display text-lg font-bold text-navy">
                  {v.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink/70">
                  {v.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy-dark to-navy-deep p-10 text-white md:p-14">
          <div className="wave-tint absolute inset-0 opacity-60" />
          <div className="relative grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky">
                Work with us
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold md:text-4xl">
                Projects, distribution, specification — let&apos;s talk.
              </h2>
              <p className="mt-4 max-w-xl text-white/80">
                Whether you&apos;re specifying a system for a new build or
                looking to stock Kayochem in your territory, reach out and
                we&apos;ll come back quickly.
              </p>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between gap-6 border-b border-white/15 pb-3">
                <span className="font-semibold uppercase tracking-[0.2em] text-white/60">
                  Email
                </span>
                <span>info@kayochem.com</span>
              </li>
              <li className="flex justify-between gap-6 border-b border-white/15 pb-3">
                <span className="font-semibold uppercase tracking-[0.2em] text-white/60">
                  Phone
                </span>
                <span>+91 00000 00000</span>
              </li>
              <li className="flex justify-between gap-6">
                <span className="font-semibold uppercase tracking-[0.2em] text-white/60">
                  Region
                </span>
                <span>India</span>
              </li>
            </ul>
          </div>
          <div className="relative mt-10 flex flex-wrap gap-3">
            <Link
              href="/catalog"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-sky hover:text-navy-deep"
            >
              View the catalogue
            </Link>
            <Link
              href="/"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
