"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react";
import {
  canPurchaseProduct,
  getProductPurchaseLabel,
  type Product,
} from "@/services/productService";
import type { CartProduct } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import {
  cn,
  formatINR,
  getCategoryEyebrow,
  getCategoryLabel,
} from "@/lib/utils";
import { Badge } from "./Badge";
import { ProductStudioVisual } from "./ProductStudioVisual";

export function ProductCard({
  product,
  showActions = true,
  compact = false,
  dark = false,
}: {
  product: Product;
  showActions?: boolean;
  compact?: boolean;
  dark?: boolean;
}) {
  const available = product.stock > 0;
  const isVendorProduct = product.ownershipType === "vendor";
  const canAddToCart = canPurchaseProduct(product);
  const purchaseLabel = getProductPurchaseLabel(product);

  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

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
      image: product.images?.[0],
      ownershipType: product.ownershipType,
    };

    addToCart(cartProduct, 1);
    setAdded(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-3.5 transition-all duration-300 hover:-translate-y-2",
        dark
          ? "border-white/12 bg-[#1B211C] text-[#F7F4EC] hover:border-[#C8EB78]/60 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.8)]"
          : "border-[#DCD8CC] bg-white text-[#171B18] hover:border-[#164E41] hover:shadow-[0_28px_60px_-26px_rgba(22,78,65,0.34)]"
      )}
    >
      <div>
        <Link href={`/products/${product.slug}`} className="block">
          <div
            className={cn(
              "relative flex items-center justify-center overflow-hidden rounded-xl",
              dark
                ? "bg-gradient-to-br from-[#121613] via-[#19201B] to-[#164E41]/30"
                : "bg-gradient-to-br from-[#EFECE2] via-[#F7F4EC] to-[#D9E5D5]/55",
              compact ? "aspect-[4/3]" : "aspect-[4/4.3]"
            )}
          >
            {product.images?.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            ) : (
              <ProductStudioVisual
                category={product.category}
                name={product.name}
                size={compact ? "sm" : "md"}
              />
            )}

            <div className="absolute left-3 top-3">
              <Badge variant={canAddToCart ? "lime" : "charcoal"}>
                {available ? (canAddToCart ? "In Stock" : purchaseLabel) : "Out of Stock"}
              </Badge>
            </div>

            <span
              aria-hidden="true"
              className={cn(
                "absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-12",
                dark
                  ? "border-white/20 bg-[#141815] text-[#F7F4EC] group-hover:border-[#C8EB78] group-hover:bg-[#C8EB78] group-hover:text-[#141815]"
                  : "border-[#DCD8CC] bg-white text-[#171B18] group-hover:border-[#164E41] group-hover:bg-[#164E41] group-hover:text-[#C8EB78]"
              )}
            >
              <ArrowUpRight size={17} />
            </span>
          </div>
        </Link>

        <div className="px-1.5 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <p
              className={cn(
                "text-[10px] font-bold uppercase tracking-[0.22em]",
                dark ? "text-[#C8EB78]" : "text-[#5D635B]"
              )}
            >
              {getCategoryEyebrow(product.category)}
            </p>

            {isVendorProduct && (
              <Badge variant="sage" className="normal-case tracking-normal text-[10px]">
                Marketplace Product
              </Badge>
            )}
          </div>

          <Link href={`/products/${product.slug}`} className="block">
            <h3
              className={cn(
                "font-display mt-1.5 text-2xl font-bold leading-tight tracking-tight transition-colors",
                dark
                  ? "text-[#F7F4EC] group-hover:text-[#C8EB78]"
                  : "text-[#171B18] group-hover:text-[#164E41]"
              )}
            >
              {product.name}
            </h3>
          </Link>

          {!compact && (
            <p
              className={cn(
                "mt-2 line-clamp-2 text-sm leading-6",
                dark ? "text-white/70" : "text-[#5D635B]"
              )}
            >
              {product.description}
            </p>
          )}
        </div>
      </div>

      <div className="px-1.5 pb-1 pt-4">
        <div className="flex items-baseline gap-2.5 tabular-nums">
          <span
            className={cn(
              "text-lg font-bold",
              dark ? "text-[#C8EB78]" : "text-[#164E41]"
            )}
          >
            {formatINR(product.price)}
          </span>

          {product.compareAtPrice != null && product.compareAtPrice > product.price && (
            <span
              className={cn(
                "text-xs line-through",
                dark ? "text-white/45" : "text-[#5D635B]"
              )}
            >
              {formatINR(product.compareAtPrice)}
            </span>
          )}
        </div>

        {showActions && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              href={`/products/${product.slug}`}
              className={cn(
                "inline-flex items-center justify-center rounded-full border px-3 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.08em] transition",
                dark
                  ? "border-white/25 text-[#F7F4EC] hover:border-[#C8EB78] hover:text-[#C8EB78]"
                  : "border-[#171B18]/25 bg-transparent text-[#171B18] hover:border-[#171B18] hover:bg-[#F7F4EC]"
              )}
            >
              Explore
            </Link>

            <motion.button
              type="button"
              whileTap={canAddToCart ? { scale: 0.95 } : undefined}
              onClick={handleAddToCart}
              disabled={!canAddToCart}
              className={cn(
                "relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-45",
                added && canAddToCart
                  ? "bg-[#C8EB78] text-[#141815]"
                  : dark
                    ? "bg-[#C8EB78] text-[#141815] hover:bg-[#D7F396]"
                    : "bg-[#164E41] text-white hover:bg-[#0E332A]"
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {added && canAddToCart ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Check size={14} />
                    Added
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <ShoppingBag size={14} />
                    {canAddToCart ? "Add" : purchaseLabel}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        )}
      </div>
    </article>
  );
}
