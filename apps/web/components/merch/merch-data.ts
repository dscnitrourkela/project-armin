export type GarmentKind =
  | "tshirt"
  | "oversized"
  | "hoodie"
  | "zipper"
  | "sweatshirt"
  | "tote";

export type MerchColor = {
  name: string;
  hex: string;
  accent: string;
};

export type MerchItem = {
  id: string;
  name: string;
  category: string;
  kind: GarmentKind;
  price: number;
  gsm: string;
  fit: string;
  description: string;
  /** Poster card surface color on the spiral stage. */
  cardColor: string;
  ink: "dark" | "light";
  sizes: readonly string[];
  colors: readonly MerchColor[];
  badge?: string;
};

/** Set this to the official merch checkout/form URL when orders open. */
export const MERCH_ORDER_URL: string | null = null;

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: "classic-tshirt",
    name: "T-Shirt",
    category: "Classic Tee",
    kind: "tshirt",
    price: 499,
    gsm: "240 GSM Combed Cotton",
    fit: "Regular Fit",
    description:
      "Breathable heavyweight crew-neck featuring the official NITRUTSAV ’27 emblem and Indian Maximalism back print.",
    cardColor: "#ffbd35",
    ink: "dark",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Royal Maroon", hex: "#6b1522", accent: "#f2b632" },
      { name: "Parchment Cream", hex: "#f4e6c7", accent: "#6b1522" },
      { name: "Jet Charcoal", hex: "#231d1c", accent: "#f2b632" },
    ],
    badge: "Bestseller",
  },
  {
    id: "oversized-tee",
    name: "Oversized",
    category: "Drop-Shoulder Tee",
    kind: "oversized",
    price: 649,
    gsm: "280 GSM Heavy Cotton",
    fit: "Relaxed Boxy Fit",
    description:
      "Dropped shoulders, thicker ribbed collar, and oversized festival graphic built for three days of campus energy.",
    cardColor: "#e76832",
    ink: "dark",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Sandstone", hex: "#d8b482", accent: "#4a0d10" },
      { name: "Deep Wine", hex: "#4a0d10", accent: "#ffd56a" },
      { name: "Midnight Ink", hex: "#1b2432", accent: "#ffbd35" },
    ],
  },
  {
    id: "pullover-hoodie",
    name: "Hoodie",
    category: "Pullover Fleece",
    kind: "hoodie",
    price: 1199,
    gsm: "380 GSM Brushed Fleece",
    fit: "Unisex Comfort Fit",
    description:
      "Plush double-lined hood with kangaroo pocket, gold drawstrings, and embroidered NITRUTSAV ’27 chest crest.",
    cardColor: "#57409a",
    ink: "light",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Heritage Wine", hex: "#5a0e18", accent: "#e8b23a" },
      { name: "Obsidian Black", hex: "#1c191a", accent: "#f2b632" },
      { name: "Temple Teal", hex: "#14534d", accent: "#f5d374" },
    ],
    badge: "Limited Drop",
  },
  {
    id: "zipper-hoodie",
    name: "Zipper",
    category: "Full-Zip Hoodie",
    kind: "zipper",
    price: 1399,
    gsm: "380 GSM Fleece · YKK Zip",
    fit: "Layered Regular Fit",
    description:
      "Brushed-fleece full-zip jacket with antique-brass metal zipper, split pockets, and bold sleeve detailing.",
    cardColor: "#0e6b62",
    ink: "light",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Deep Crimson", hex: "#6e131e", accent: "#e8b23a" },
      { name: "Slate Charcoal", hex: "#2f2c2b", accent: "#f2b632" },
      { name: "Espresso Brown", hex: "#43281d", accent: "#ffd56a" },
    ],
    badge: "New",
  },
  {
    id: "varsity-sweatshirt",
    name: "Sweatshirt",
    category: "Crewneck Fleece",
    kind: "sweatshirt",
    price: 999,
    gsm: "340 GSM French Terry",
    fit: "Slightly Relaxed Fit",
    description:
      "Soft mid-weight crewneck with contrast cuffs and varsity-arched NITRUTSAV ’27 appliqué across the chest.",
    cardColor: "#d9425a",
    ink: "light",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Fest Ivory", hex: "#f5e6c4", accent: "#6b1522" },
      { name: "Royal Burgundy", hex: "#6b1522", accent: "#f5d374" },
    ],
  },
  {
    id: "fest-tote",
    name: "Tote Bag",
    category: "Canvas Carryall",
    kind: "tote",
    price: 299,
    gsm: "12 oz Heavy Canvas",
    fit: "16\" × 14\" Gusseted",
    description:
      "Durable screen-printed festival tote built for water bottles, passes, and everything collected around SAC Lawn.",
    cardColor: "#3a2564",
    ink: "light",
    sizes: ["One Size"],
    colors: [
      { name: "Natural Ecru", hex: "#efe0bd", accent: "#6b1522" },
      { name: "Fest Maroon", hex: "#6b1522", accent: "#f2b632" },
    ],
  },
];

export const formatInr = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;
