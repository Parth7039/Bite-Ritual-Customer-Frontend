"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  X,
  PackageOpen,
} from "lucide-react";
import { getProducts, type Product } from "@/services/productService";
import { getCategoryLabel } from "@/lib/utils";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { StatusAlert } from "@/components/ui/StatusAlert";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

type SortOption = "featured" | "price-low" | "price-high" | "newest";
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

export default function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [category, setCategory] = useState<Category>("All");
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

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
      result = result.filter((product) => product.price >= Number(minPrice));
    }

    if (maxPrice !== "") {
      result = result.filter((product) => product.price <= Number(maxPrice));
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
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;

      default:
        result.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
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

  const activeFilterCount =
    (category !== "All" ? 1 : 0) +
    (availabilityOnly ? 1 : 0) +
    (minPrice !== "" ? 1 : 0) +
    (maxPrice !== "" ? 1 : 0);

  const clearFilters = () => {
    setCategory("All");
    setAvailabilityOnly(false);
    setSort("featured");
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
  };

  const filterControls = (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-[#DCD8CC] pb-4">
        <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#171B18]">
          <SlidersHorizontal size={15} className="text-[#164E41]" />
          Filters
        </h2>

        {(activeFilterCount > 0 || search || sort !== "featured") && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-bold text-[#164E41] underline underline-offset-4 hover:text-[#0E332A]"
          >
            Reset
          </button>
        )}
      </div>

      <div className="border-b border-[#DCD8CC] pb-7">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5D635B]">
          Category
        </h3>

        <div className="mt-4 space-y-2">
          <label className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium text-[#171B18] transition hover:bg-[#F7F4EC]">
            <input
              type="radio"
              name="category"
              checked={category === "All"}
              onChange={() => setCategory("All")}
              className="accent-[#164E41]"
            />
            <span>All products</span>
          </label>

          {categories.map((item) => (
            <label
              key={item.value}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm text-[#5D635B] transition hover:bg-[#F7F4EC] hover:text-[#171B18]"
            >
              <input
                type="radio"
                name="category"
                checked={category === item.value}
                onChange={() => setCategory(item.value)}
                className="accent-[#164E41]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-b border-[#DCD8CC] pb-7">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5D635B]">
          Price range (₹)
        </h3>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <input
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Minimum price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full min-w-0 rounded-xl border border-[#DCD8CC] bg-[#FCFAF4] px-3 py-2.5 text-sm outline-none transition focus:border-[#164E41]"
          />

          <input
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Maximum price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full min-w-0 rounded-xl border border-[#DCD8CC] bg-[#FCFAF4] px-3 py-2.5 text-sm outline-none transition focus:border-[#164E41]"
          />
        </div>
      </div>

      <div>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium text-[#171B18]">
          <input
            type="checkbox"
            checked={availabilityOnly}
            onChange={(e) => setAvailabilityOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-[#164E41]"
          />
          <span>In-stock products only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="container">
      {/* Overlapping Charcoal Search & Sort Command Bar */}
      <div className="relative z-10 -mt-24 mb-10 flex flex-col gap-4 rounded-2xl border border-[#252B26] bg-[#141815] p-4 text-[#F7F4EC] shadow-[0_24px_50px_-26px_rgba(20,24,21,0.65)] sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#C8EB78]"
          />

          <input
            type="search"
            placeholder="Search toothpaste tablets, brushes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-white/15 bg-[#1D231E] py-3 pl-11 pr-5 text-sm text-[#F7F4EC] outline-none transition placeholder:text-white/45 focus:border-[#C8EB78]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1D231E] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F7F4EC] transition hover:border-[#C8EB78] lg:hidden"
          >
            <SlidersHorizontal size={14} className="text-[#C8EB78]" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8EB78] px-1.5 text-[10px] font-extrabold text-[#141815]">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-3">
            <label
              htmlFor="catalog-sort"
              className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/60"
            >
              Sort
            </label>

            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="min-w-44 rounded-full border border-white/15 bg-[#1D231E] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#F7F4EC] outline-none transition focus:border-[#C8EB78]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">New Arrivals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick Category Pills with animated active background */}
      <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-1">
        {[{ value: "All" as const, label: "All Products" }, ...categories].map(
          (cat) => {
            const isSelected = category === cat.value;

            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className="relative shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors"
              >
                {isSelected && (
                  <motion.span
                    layoutId="shop-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#164E41]"
                  />
                )}
                {!isSelected && (
                  <span className="absolute inset-0 rounded-full border border-[#DCD8CC] bg-white transition-colors hover:border-[#164E41]" />
                )}
                <span
                  className={
                    isSelected
                      ? "relative z-10 text-[#C8EB78]"
                      : "relative z-10 text-[#171B18]"
                  }
                >
                  {cat.label}
                </span>
              </button>
            );
          }
        )}
      </div>

      {/* Main catalog grid */}
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        {/* Desktop sticky filter sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl border border-[#DCD8CC] bg-white p-6">
            {filterControls}
          </div>
        </aside>

        {/* Product grid */}
        <div>
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <ProductCardSkeleton key={item} />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-8 text-center">
              <StatusAlert variant="error" className="mx-auto max-w-md text-left">
                {error}
              </StatusAlert>
              <Button
                variant="charcoal"
                onClick={() => setRetryCount((count) => count + 1)}
                className="mt-6"
              >
                Try again
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5D635B]">
                  Showing{" "}
                  <strong className="text-[#171B18]">
                    {filteredProducts.length}
                  </strong>{" "}
                  {filteredProducts.length === 1 ? "product" : "products"}
                </p>

                {category !== "All" && (
                  <button
                    type="button"
                    onClick={() => setCategory("All")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141815] px-3 py-1 text-xs font-bold text-[#C8EB78]"
                  >
                    {getCategoryLabel(category)}
                    <X size={13} />
                  </button>
                )}
              </div>

              {filteredProducts.length > 0 ? (
                <StaggerGroup className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <StaggerItem key={product._id}>
                      <ProductCard product={product} />
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              ) : (
                <EmptyState
                  icon={<PackageOpen size={28} />}
                  title="No products found"
                  description="Try adjusting your search keywords or clearing your active filters."
                  action={
                    <Button variant="charcoal" onClick={clearFilters}>
                      Clear filters
                    </Button>
                  }
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile slide-over Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-[#141815]/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-xs flex-col justify-between overflow-y-auto bg-[#FCFAF4] p-6 shadow-2xl"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <p className="font-display text-2xl font-bold text-[#171B18]">
                    Refine Collection
                  </p>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD8CC] bg-white text-[#171B18]"
                  >
                    <X size={16} />
                  </button>
                </div>

                {filterControls}
              </div>

              <div className="mt-8 border-t border-[#DCD8CC] pt-5">
                <Button
                  variant="charcoal"
                  className="w-full"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  Show {filteredProducts.length} results
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

