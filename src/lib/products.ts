export type Category = {
  slug: string;
  title: string;
  tagline: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  code: string;
  category: Category["slug"];
  classification?: string;
  colour?: string;
  pack?: string;
  summary: string;
  bullets: string[];
  applications: string[];
  coverage?: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "adhesives",
    title: "Tile & Stone Adhesives",
    tagline: "Polymer-modified thin-set systems for ceramic, vitrified, porcelain and natural stone.",
    image: "/images/cat-adhesives.jpg",
  },
  {
    slug: "grouts",
    title: "Epoxy Grouts",
    tagline: "Hard-wearing, stain-free epoxy grouts — acid, chemical and impact resistant.",
    image: "/images/cat-grouts.jpg",
  },
  {
    slug: "stone",
    title: "Stone & Marble Products",
    tagline: "Transparent gels, fillers and finishing systems for marble and natural stone.",
    image: "/images/cat-stone.jpg",
  },
  {
    slug: "waterproofing",
    title: "Waterproofing Systems",
    tagline: "Protective systems built for wet areas, showers, terraces and submerged zones.",
    image: "/images/cat-waterproofing.jpg",
  },
];

export const products: Product[] = [
  {
    slug: "eco-101",
    name: "ECO 101",
    code: "Type 1, C1TE",
    category: "adhesives",
    classification: "Type 1 · C1TE",
    colour: "Grey",
    pack: "20 kg",
    summary:
      "Polymer-modified cementitious thinset adhesive for ceramic and vitrified tiles in interior and dry areas.",
    bullets: [
      "Designed for interior applications",
      "Suitable for floors and dry areas",
      "Tile-on-tile and wet-on-wet compatible",
      "Single component, easy to apply",
    ],
    applications: ["Floors", "Walls", "Tile on Tile", "Dry areas", "Work tops"],
    image: "/products/eco101.jpg",
  },
  {
    slug: "primo-202",
    name: "PRIMO 202",
    code: "Type 2, C2TE",
    category: "adhesives",
    classification: "Type 2 · C2TE",
    colour: "Grey, White",
    pack: "20 kg",
    summary:
      "Highly resilient, advanced polymer-modified cementitious adhesive for large format tiles and stones, interior & exterior.",
    bullets: [
      "High performance, deformable with extended open time",
      "No vertical slip — interior and exterior",
      "Extended open time, slip resistant",
      "High tensile strength",
    ],
    applications: [
      "Walls",
      "Floors",
      "Showers",
      "Damp areas",
      "Swimming pools",
      "Shallow submerged areas",
    ],
    coverage: "30–50 sq. ft. per 20 kg bag @3–5 mm",
    image: "/products/primo202.jpg",
  },
  {
    slug: "flexo-303",
    name: "FLEXO 303",
    code: "Type 3, C2TES1",
    category: "adhesives",
    classification: "Type 3 · C2TES1",
    colour: "Grey, White",
    pack: "20 kg",
    summary:
      "Fibre-reinforced, flexible polymer-modified adhesive for large format tiles and natural stone, interior & exterior.",
    bullets: [
      "Specially suitable for large porcelain tiles & natural stones",
      "Good underwater shear bonding",
      "Extended open time, slip resistant",
      "Absorbs high loads",
    ],
    applications: [
      "Walls",
      "Floors",
      "Showers",
      "Swimming pools",
      "Wet applications",
      "Work tops",
    ],
    coverage: "30–50 sq. ft. per 20 kg bag @3–5 mm",
    image: "/products/flexo303.jpg",
  },
  {
    slug: "stone-pro-404",
    name: "STONE PRO 404",
    code: "Type 4, C2TES2",
    category: "adhesives",
    classification: "Type 4 · C2TES2",
    colour: "Grey, White",
    pack: "20 kg",
    summary:
      "High-flexibility, high-performance cement-based adhesive for demanding interior and exterior installations.",
    bullets: [
      "High performance, deformable",
      "No vertical slip, extended open time",
      "Suitable for under-floor heating, facades, swimming pools",
      "Large format tiles without added latex",
    ],
    applications: [
      "Waterproofed boards",
      "External facades",
      "Swimming pools",
      "Balconies",
      "Heavy traffic floors",
    ],
    coverage: "30–50 sq. ft. per 20 kg bag @3–5 mm",
    image: "/products/stonepro404.jpg",
  },
  {
    slug: "kayo-flex",
    name: "KAYO FLEX",
    code: "2K PU-modified",
    category: "adhesives",
    classification: "PU-modified Epoxy Resin",
    pack: "5 kg",
    summary:
      "Two-component PU-modified epoxy adhesive with high adhesion strength for tiles, stones and deformable substrates.",
    bullets: [
      "Strong adhesion to metal, wood, cement, rubber, linoleum",
      "Thixotropic — ideal for vertical surfaces",
      "High adhesion on deformable substrates",
      "Resistant to ageing, no vertical slips",
    ],
    applications: ["Walls", "Floors", "Damp areas", "Tile on Tile", "Work tops"],
    coverage: "20–25 sq. ft. per 5 kg pack @3–4 mm",
    image: "/products/kayoflex.jpg",
  },
  {
    slug: "kayo-epoxy-444",
    name: "KAYOCHEM EPOXY GROUT",
    code: "KAYO EPOXY 444",
    category: "grouts",
    classification: "C2TE S1 · Type 5",
    colour: "40 attractive shades",
    pack: "1 kg & 5 kg bucket",
    summary:
      "Hygienic, hard-wearing, impervious epoxy grout — resistant to water, stains, abrasion, acids and chemicals.",
    bullets: [
      "Stain resistant, washable, non-cracking",
      "Acid- and chemical-resistant",
      "Color fast, hard wearing, impervious",
      "Recommended for kitchens and washrooms",
    ],
    applications: [
      "Walls",
      "Floors",
      "Showers",
      "Damp areas",
      "Swimming pools",
      "Heavy traffic",
    ],
    image: "/products/epoxygrout.jpg",
  },
  {
    slug: "diamond-gel-150g",
    name: "KAYOCHEM DIAMOND GEL",
    code: "150 G",
    category: "stone",
    classification: "Polyester Thixotropic Gel",
    pack: "150 g",
    summary:
      "Transparent, high-viscosity polyester paste for gluing and fixing marbles, stones and tiles with seamless finish.",
    bullets: [
      "Fast setting and curing",
      "Good UV stability, polishable and grindable",
      "Minimum shrinkage, excellent gloss after polish",
      "Colors can be mixed as desired",
    ],
    applications: ["Walls", "Floors", "Showers", "Dry areas", "Work tops"],
    image: "/products/diamondgel.jpg",
  },
];

export function productsByCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
