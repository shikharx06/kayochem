import Image from "next/image";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-grid/60 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-56 w-full overflow-hidden bg-mist">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.classification && (
          <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
            {product.classification}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <h3 className="font-display text-lg font-bold text-navy">
            {product.name}
          </h3>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {product.code}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-ink/75">{product.summary}</p>
        <ul className="mt-1 space-y-1.5 text-sm text-ink/80">
          {product.bullets.slice(0, 3).map((b) => (
            <li key={b} className="flex gap-2">
              <span aria-hidden className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand" />
              {b}
            </li>
          ))}
        </ul>
        <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2 border-t border-grid/60 pt-4 text-xs">
          {product.colour && (
            <div>
              <dt className="font-semibold uppercase tracking-widest text-muted">Colour</dt>
              <dd className="mt-0.5 text-ink">{product.colour}</dd>
            </div>
          )}
          {product.pack && (
            <div>
              <dt className="font-semibold uppercase tracking-widest text-muted">Pack</dt>
              <dd className="mt-0.5 text-ink">{product.pack}</dd>
            </div>
          )}
          {product.coverage && (
            <div className="col-span-2">
              <dt className="font-semibold uppercase tracking-widest text-muted">Coverage</dt>
              <dd className="mt-0.5 text-ink">{product.coverage}</dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  );
}
