
"use client";

import { useEffect, useMemo, useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import type { CartProduct } from "@/data/products";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
} from "lucide-react";

import {
  getProducts,
  canPurchaseProduct,
  type Product,
} from "@/services/productService";

type SortOption =
  | "featured"
  | "price-low"
  | "price-high"
  | "newest";

type Category = Product["category"] | "All";

const categories: {
  value: Product["category"];
  label: string;
}[] = [
  { value: "toothpaste", label: "Toothpaste Tablets" },
  { value: "toothbrush", label: "Toothbrushes" },
  { value: "tongue-care", label: "Tongue Scrapers" },
  { value: "bundles", label: "Bundles" },
];

const getCategoryLabel = (category: Product["category"]) => {
  return (
    categories.find((item) => item.value === category)?.label ??
    category
  );
};

export default function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [category, setCategory] = useState<Category>("All");
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Fetch products from MongoDB through the backend API.
  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await getProducts();

        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        console.error("Product loading error:", err);

        if (isMounted) {
          setError("Unable to load products. Please try again.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  // Search, filter and sort products.
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "All") {
      result = result.filter((product) => product.category === category);
    }

    if (availabilityOnly) {
      result = result.filter((product) => product.stock > 0);
    }

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term) ||
          getCategoryLabel(product.category).toLowerCase().includes(term)
      );
    }

    if (minPrice !== "") {
      result = result.filter(
        (product) => product.price >= Number(minPrice)
      );
    }

    if (maxPrice !== "") {
      result = result.filter(
        (product) => product.price <= Number(maxPrice)
      );
    }

    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );
        break;

      default:
        result.sort(
          (a, b) =>
            Number(b.isFeatured) - Number(a.isFeatured)
        );
    }

    return result;
  }, [
    products,
    category,
    availabilityOnly,
    sort,
    search,
    minPrice,
    maxPrice,
  ]);

  const clearFilters = () => {
    setCategory("All");
    setAvailabilityOnly(false);
    setSort("featured");
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <div className="container">
      {/* Search and sorting */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858b81]"
          />

          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-[#e7e5dc] bg-white py-3.5 pl-12 pr-5 text-sm outline-none transition focus:border-[#164e41]"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-[#777d75]">Sort by</span>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="min-w-44 rounded-full border border-[#e7e5dc] bg-white px-4 py-3 text-sm outline-none focus:border-[#164e41]"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">New Arrivals</option>
          </select>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[230px_1fr]">
        {/* Filters */}
        <aside>
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-semibold text-[#292d29]">
              <SlidersHorizontal size={18} />
              Filters
            </h2>

            <button
              onClick={clearFilters}
              className="text-xs font-medium text-[#164e41] underline underline-offset-4"
            >
              Clear all
            </button>
          </div>

          <div className="mt-7 border-b border-[#e7e5dc] pb-7">
            <h3 className="font-semibold text-[#292d29]">
              Category
            </h3>

            <div className="mt-4 space-y-3">
              <label className="flex cursor-pointer items-center gap-3 text-sm text-[#777d75]">
                <input
                  type="radio"
                  name="category"
                  checked={category === "All"}
                  onChange={() => setCategory("All")}
                  className="accent-[#164e41]"
                />
                All products
              </label>

              {categories.map((item) => (
                <label
                  key={item.value}
                  className="flex cursor-pointer items-center gap-3 text-sm text-[#777d75]"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={category === item.value}
                    onChange={() => setCategory(item.value)}
                    className="accent-[#164e41]"
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </div>

          <div className="border-b border-[#e7e5dc] py-7">
            <h3 className="font-semibold text-[#292d29]">
              Price range (₹)
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <input
                type="number"
                min="0"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full min-w-0 rounded-lg border border-[#e7e5dc] bg-white px-3 py-3 text-sm outline-none focus:border-[#164e41]"
              />

              <input
                type="number"
                min="0"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full min-w-0 rounded-lg border border-[#e7e5dc] bg-white px-3 py-3 text-sm outline-none focus:border-[#164e41]"
              />
            </div>
          </div>

          <div className="py-7">
            <label className="flex cursor-pointer items-center gap-3 text-sm text-[#777d75]">
              <input
                type="checkbox"
                checked={availabilityOnly}
                onChange={(e) => setAvailabilityOnly(e.target.checked)}
                className="h-4 w-4 accent-[#164e41]"
              />
              In-stock products only
            </label>
          </div>
        </aside>

        {/* Product grid */}
        <div>
          {isLoading ? (
            <div className="py-24 text-center text-sm text-[#777d75]">
              Loading products...
            </div>
          ) : error ? (
            <div className="rounded-2xl bg-[#f7f4ec] px-6 py-20 text-center">
              <h3 className="text-xl font-semibold text-[#292d29]">
                Something went wrong
              </h3>

              <p className="mt-3 text-sm text-[#777d75]">
                {error}
              </p>

              <button
                onClick={() => setRetryCount((count) => count + 1)}
                className="primary-button mt-6"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-[#777d75]">
                  Showing{" "}
                  <strong className="text-[#292d29]">
                    {filteredProducts.length}
                  </strong>{" "}
                  products
                </p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-[#f7f4ec] px-6 py-20 text-center">
                  <h3 className="text-xl font-semibold text-[#292d29]">
                    No products found
                  </h3>

                  <p className="mt-3 text-sm text-[#777d75]">
                    Try changing your search or filters.
                  </p>

                  <button
                    onClick={clearFilters}
                    className="primary-button mt-6"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}


function ProductCard({ product }: { product: Product }) {
  const available = product.stock > 0;

  const isVendorProduct =
    product.ownershipType === "vendor";

  const [added, setAdded] = useState(false);

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const canAddToCart =
    canPurchaseProduct(product);

  const handleAddToCart = () => {
    if (!canAddToCart) return;

    const cartProduct: CartProduct = {
      id: product._id,
      slug: product.slug,
      name: product.name,
      category: getCategoryLabel(product.category) as CartProduct["category"],
      description: product.description,
      price: product.price,
      originalPrice: product.compareAtPrice ?? null,
      available: product.stock > 0,
      featured: product.isFeatured,
      newArrival: false,
      imageLabel: product.name.toUpperCase(),
    };

    addToCart(cartProduct, 1);
    setAdded(true);
  };

  return (
    <article className="group">
      <Link
        href={`/products/${product.slug}`}
        className="block"
      >
        <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden rounded-2xl bg-[#f1f0e8]">
          {product.images?.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-52 w-36 items-center justify-center rounded-xl border border-[#d8d8c9] bg-[#fffdf6] p-4 shadow-lg transition duration-500 group-hover:-translate-y-2">
              <div className="text-center">
                <span className="text-[9px] font-semibold tracking-[0.2em] text-[#164e41]">
                  CLEAN ORAL CARE
                </span>

                <div className="my-6 text-3xl text-[#164e41]">
                  ✳
                </div>

                <p className="text-sm font-semibold text-[#292d29]">
                  {product.name}
                </p>
              </div>
            </div>
          )}

          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-2 text-[10px] font-semibold tracking-wider text-[#164e41]">
            {available ? "IN STOCK" : "OUT OF STOCK"}
          </span>

          <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#164e41] transition group-hover:bg-[#164e41] group-hover:text-white">
            <ArrowUpRight size={19} />
          </span>
        </div>
      </Link>

      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-2">

          <p className="text-[10px] font-semibold tracking-[0.16em] text-[#858b81]">
            {getCategoryLabel(product.category).toUpperCase()}
          </p>

          {isVendorProduct && (
            <span className="rounded-full border border-[#d9e5d5] bg-[#f1f5f0] px-2.5 py-1 text-[10px] font-medium text-[#164e41]">
              Marketplace Product
            </span>
          )}

        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-2 text-lg font-semibold text-[#292d29] transition hover:text-[#164e41]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 min-h-12 text-sm leading-6 text-[#777d75]">
          {product.description}
        </p>

        <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#164e41]">
          <span>
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.compareAtPrice &&
            product.compareAtPrice > product.price && (
              <span className="font-normal text-[#858b81] line-through">
                ₹{product.compareAtPrice.toLocaleString("en-IN")}
              </span>
            )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="rounded-full border border-[#164e41] px-3 py-3 text-center text-sm font-semibold text-[#164e41] transition hover:bg-[#f1f5f0]"
          >
            View Product
          </Link>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!canAddToCart}
            className="flex items-center justify-center gap-2 rounded-full bg-[#164e41] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#103b32] disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {!available ? (
              "Out of Stock"
            ) : isVendorProduct ? (
              "Coming Soon"
            ) : !canAddToCart ? (
              "Unavailable"
            ) : added ? (
              <>
                <Check size={16} />
                Added
              </>
            ) : (
              <>
                <ShoppingBag size={16} />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
