export type VantaCategory = "Tops" | "Outerwear" | "Bottoms" | "Accessories";

export type VantaBrandMark = {
  x: number;
  y: number;
  tone: "light" | "dark";
};

export type VantaProductImage = {
  src: string;
  alt: string;
  brandMark?: VantaBrandMark;
};

export type VantaColor = {
  name: string;
  hex: string;
  tint?: string;
  blend?: "screen" | "multiply";
  threshold?: number;
  maskFloor?: number;
  imageIndex?: number;
};

export type VantaProduct = {
  slug: string;
  name: string;
  category: VantaCategory;
  price: number;
  images: [VantaProductImage, ...VantaProductImage[]];
  colors: [VantaColor, ...VantaColor[]];
  description: string;
  sizes: string[];
  quickAddSize: string;
  note: string;
};

export const vantaProducts: VantaProduct[] = [
  {
    slug: "essential-oversized-tee",
    name: "VANTA Essential Oversized Tee",
    category: "Tops",
    price: 690,
    images: [
      {
        src: "/images/vanta/essential-oversized-tee-01.webp",
        alt: "Illustrative studio photograph of an oversized black T-shirt on a model.",
        brandMark: { x: 52, y: 51, tone: "light" },
      },
      {
        src: "/images/vanta/essential-oversized-tee-02.webp",
        alt: "Close-up portrait of a model wearing a plain black crew-neck T-shirt.",
        brandMark: { x: 50, y: 50, tone: "light" },
      },
    ],
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Stone", hex: "#b9ad99", tint: "#b9ad99", blend: "screen" },
    ],
    description:
      "A washed-black staple imagined with dropped shoulders, a relaxed crew neck and an easy oversized shape.",
    sizes: ["XS", "S", "M", "L", "XL"],
    quickAddSize: "M",
    note: "Washed black · oversized cut",
  },
  {
    slug: "heavyweight-hoodie",
    name: "VANTA Heavyweight Hoodie",
    category: "Outerwear",
    price: 1490,
    images: [
      {
        src: "/images/vanta/heavyweight-hoodie-01.webp",
        alt: "Model seated in a plain black pullover hoodie against a pale studio backdrop.",
        brandMark: { x: 53, y: 65, tone: "light" },
      },
      {
        src: "/images/vanta/heavyweight-hoodie-02.webp",
        alt: "Model wearing a plain black hooded sweatshirt in warm outdoor light.",
        brandMark: { x: 52, y: 67, tone: "light" },
      },
    ],
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Ash", hex: "#96948f", tint: "#96948f", blend: "screen" },
    ],
    description:
      "A heavyweight pullover concept with a generous hood, roomy front pocket and relaxed proportions.",
    sizes: ["XS", "S", "M", "L", "XL"],
    quickAddSize: "M",
    note: "Charcoal · relaxed fit",
  },
  {
    slug: "relaxed-fit-sweatpants",
    name: "VANTA Relaxed Fit Sweatpants",
    category: "Bottoms",
    price: 1190,
    images: [
      {
        src: "/images/vanta/relaxed-fit-sweatpants-02.webp",
        alt: "Front view of a model wearing grey relaxed-fit sweatpants and white sneakers.",
        brandMark: { x: 52, y: 25, tone: "dark" },
      },
      {
        src: "/images/vanta/relaxed-fit-sweatpants-01.webp",
        alt: "Model wearing relaxed grey sweatpants against a bright studio background.",
        brandMark: { x: 54, y: 56, tone: "dark" },
      },
    ],
    colors: [
      { name: "Heather grey", hex: "#aaa9a5" },
      {
        name: "Charcoal",
        hex: "#4b4c49",
        tint: "#4b4c49",
        blend: "multiply",
        threshold: 0.92,
        maskFloor: 0.55,
      },
    ],
    description:
      "Soft heather-grey sweats imagined with an elastic waist, an easy straight leg and a restrained finish.",
    sizes: ["XS", "S", "M", "L", "XL"],
    quickAddSize: "M",
    note: "Elasticated waist · relaxed leg",
  },
  {
    slug: "signature-zip-hoodie",
    name: "VANTA Signature Zip Hoodie",
    category: "Outerwear",
    price: 1690,
    images: [
      {
        src: "/images/vanta/signature-zip-hoodie-02.webp",
        alt: "Model wearing a black zip-up hoodie against a pale studio background.",
        brandMark: { x: 51, y: 54, tone: "light" },
      },
      {
        src: "/images/vanta/signature-zip-hoodie-01.webp",
        alt: "Model wearing a plain black zip-up hoodie in a warm outdoor portrait.",
        brandMark: { x: 53, y: 64, tone: "light" },
      },
    ],
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Oat", hex: "#c5baa7", tint: "#c5baa7", blend: "screen" },
    ],
    description:
      "A full-zip layer concept with a clean profile, generous hood and an easy oversized shape.",
    sizes: ["XS", "S", "M", "L", "XL"],
    quickAddSize: "M",
    note: "Washed black · full zip",
  },
  {
    slug: "core-long-sleeve",
    name: "VANTA Core Long Sleeve",
    category: "Tops",
    price: 790,
    images: [
      {
        src: "/images/vanta/core-long-sleeve-01.webp",
        alt: "Model wearing a plain black long-sleeved shirt against a white background.",
        brandMark: { x: 52, y: 67, tone: "light" },
      },
      {
        src: "/images/vanta/core-long-sleeve-02.webp",
        alt: "Model wearing a plain black long-sleeved shirt with jeans against a neutral wall.",
        brandMark: { x: 52, y: 57, tone: "light" },
      },
    ],
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Off white", hex: "#e5e2d9", tint: "#e5e2d9", blend: "screen" },
    ],
    description:
      "A considered base layer imagined with a clean crew neck, long sleeves and a versatile close fit.",
    sizes: ["S", "M", "L", "XL"],
    quickAddSize: "M",
    note: "Ribbed crew neck · easy fit",
  },
  {
    slug: "essential-cap",
    name: "VANTA Essential Cap",
    category: "Accessories",
    price: 490,
    images: [
      {
        src: "/images/vanta/essential-cap-01.webp",
        alt: "Minimal white baseball cap photographed against a soft grey studio background.",
        brandMark: { x: 50, y: 56, tone: "dark" },
      },
      {
        src: "/images/vanta/essential-cap-02.webp",
        alt: "Model wearing a plain black baseball cap and white shirt against a dark background.",
        brandMark: { x: 58, y: 29, tone: "light" },
      },
    ],
    colors: [
      { name: "Chalk", hex: "#f1f0eb", imageIndex: 0 },
      { name: "Black", hex: "#171717", imageIndex: 1 },
    ],
    description:
      "A low-profile six-panel cap concept with a curved brim and a restrained tonal finish.",
    sizes: ["One size"],
    quickAddSize: "One size",
    note: "Six-panel · curved brim",
  },
];

export function formatZar(amount: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(amount);
}
