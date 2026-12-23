
export type ProductCategory =
  | "Toothpaste Tablets"
  | "Toothbrushes"
  | "Tongue Scrapers"
  | "Bundles";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;

  price: number | null;
  originalPrice: number | null;

  available: boolean;
  featured: boolean;
  newArrival: boolean;

  imageLabel: string;

  // Actual product image URL.
  image?: string;

  // Marketplace product ownership.
  ownershipType?: "platform" | "vendor";
};
export type CartProduct = Product;
export const products: Product[] = [
  {
    id: "1",
    slug: "toothpaste-tablets",
    name: "Toothpaste Tablets",
    category: "Toothpaste Tablets",
    description:
      "Explore an alternative format for your everyday brushing routine.",
    price: null,
    originalPrice: null,
    available: false,
    featured: true,
    newArrival: true,
    imageLabel: "TABLET TOOTHPASTE",
  },
  {
    id: "2",
    slug: "bamboo-toothbrush",
    name: "Bamboo Toothbrush",
    category: "Toothbrushes",
    description:
      "A simple brushing essential for your daily oral-care routine.",
    price: null,
    originalPrice: null,
    available: false,
    featured: true,
    newArrival: false,
    imageLabel: "BAMBOO TOOTHBRUSH",
  },
  {
    id: "3",
    slug: "reusable-tongue-scraper",
    name: "Reusable Tongue Scraper",
    category: "Tongue Scrapers",
    description:
      "Discover a reusable addition to your oral-care collection.",
    price: null,
    originalPrice: null,
    available: false,
    featured: false,
    newArrival: true,
    imageLabel: "TONGUE SCRAPER",
  },
];

export const categories: ProductCategory[] = [
  "Toothpaste Tablets",
  "Toothbrushes",
  "Tongue Scrapers",
  "Bundles",
];
