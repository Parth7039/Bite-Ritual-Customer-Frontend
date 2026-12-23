"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  MAX_CART_QUANTITY,
  useCartStore,
  type CartItem,
} from "@/store/cartStore";
import { useCartHydration } from "@/hooks/useCartHydration";
import { formatINR, isImageSource } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { MagneticPull } from "@/components/motion/MotionPrimitives";

function CartProductImage({ item }: { item: CartItem }) {
  const [imageFailed, setImageFailed] = useState(false);

  const imageSrc =
    item.image || (isImageSource(item.imageLabel) ? item.imageLabel : "");
  const hasImage = Boolean(imageSrc) && !imageFailed;

  return (
    <Link
      href={`/products/${item.slug}`}
      className="flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E2D8] bg-[#EFECE2] p-3 sm:w-32"
    >
      {hasImage ? (
        <img
          src={imageSrc}
          alt={item.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <div className="text-center">
          <Sparkles size={18} className="mx-auto text-[#164E41]" />
          <span className="mt-2 block line-clamp-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#5D635B]">
            {item.imageLabel || item.name}
          </span>
        </div>
      )}
    </Link>
  );
}

export default function CartContent() {
  const hydrated = useCartHydration();

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (!hydrated) {
    return (
      <div className="container py-14 sm:py-20">
        <Skeleton className="mb-8 h-12 w-72 rounded-xl" />
        <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
          <div className="space-y-4">
            <Skeleton className="h-36 rounded-2xl" />
            <Skeleton className="h-36 rounded-2xl" />
          </div>
          <Skeleton className="h-80 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <section className="container flex min-h-[65vh] items-center justify-center py-16">
        <EmptyState
          icon={<ShoppingBag size={28} />}
          eyebrow="Your Shopping Bag"
          title="Your cart is currently empty"
          description="Discover thoughtful essentials for your everyday oral-care routine."
          action={
            <LinkButton href="/shop" variant="charcoal" size="lg">
              Explore products
              <ArrowRight size={16} />
            </LinkButton>
          }
        />
      </section>
    );
  }

  return (
    <section className="container py-12 sm:py-16">
      <div className="mb-10 border-b border-[#DCD8CC] pb-7">
        <p className="section-label">
          <span className="h-2 w-2 rounded-full bg-[#164E41]" />
          Your Shopping Bag
        </p>

        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.03em] text-[#171B18] sm:text-5xl">
          Shopping Cart
        </h1>

        <p className="mt-2 text-sm text-[#5D635B]">
          {items.length} {items.length === 1 ? "product" : "products"} in your
          cart
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:items-start">
        {/* Line Items */}
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.article
                key={item.productId}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.24 }}
                className="flex flex-col gap-5 rounded-2xl border border-[#DCD8CC] bg-white p-4 sm:flex-row sm:items-center sm:p-6"
              >
                <CartProductImage
                  key={item.image || item.productId}
                  item={item}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-display text-2xl font-bold tracking-tight text-[#171B18] transition hover:text-[#164E41]"
                    >
                      {item.name}
                    </Link>

                    {item.ownershipType === "vendor" && (
                      <Badge
                        variant="sage"
                        className="normal-case tracking-normal text-[10px]"
                      >
                        Marketplace Product
                      </Badge>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-[#5D635B] tabular-nums">
                    {formatINR(item.price)} each
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center rounded-full border border-[#DCD8CC] bg-[#F7F4EC] p-1">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#171B18] transition hover:bg-white disabled:opacity-30"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="min-w-8 text-center text-sm font-bold tabular-nums">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        disabled={item.quantity >= MAX_CART_QUANTITY}
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#171B18] transition hover:bg-white disabled:opacity-30"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId)}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#5D635B] transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                </div>

                <p className="font-display text-xl font-bold text-[#164E41] tabular-nums sm:text-right">
                  {formatINR(item.price * item.quantity)}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 pt-3 text-xs font-bold uppercase tracking-[0.16em] text-[#164E41] transition hover:gap-2.5"
          >
            <ArrowLeft size={14} />
            Continue shopping
          </Link>
        </div>

        {/* High-Contrast Charcoal Order Summary */}
        <aside className="rounded-2xl border border-[#252B26] bg-[#141815] p-6 text-[#F7F4EC] shadow-xl sm:p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F7F4EC]">
            Order Summary
          </h2>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between text-white/70">
              <span>Subtotal</span>
              <span className="font-semibold text-white tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>

            <div className="flex justify-between text-white/70">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
          </div>

          <div className="my-6 border-t border-white/12" />

          <div className="flex items-baseline justify-between font-bold text-white">
            <span>Estimated Total</span>
            <span className="font-display text-2xl text-[#C8EB78] tabular-nums">
              {formatINR(subtotal)}
            </span>
          </div>

          <MagneticPull className="mt-7 w-full">
            <LinkButton
              href="/checkout"
              variant="lime"
              size="lg"
              className="w-full py-4"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </LinkButton>
          </MagneticPull>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-white/65">
            <ShieldCheck size={15} className="text-[#C8EB78]" />
            <span>
              Review your delivery details and place your order securely.
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
