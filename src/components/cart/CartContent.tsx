
"use client";
import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  useCartStore,
  type CartItem,
} from "@/store/cartStore";
import { useCartHydration } from "@/hooks/useCartHydration";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

  function CartProductImage({
  item,
}: {
  item: CartItem;
}) {
  const [imageFailed, setImageFailed] =
    useState(false);

  const hasImage =
    Boolean(item.image) && !imageFailed;

  return (
    <div className="relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f1f0e8] sm:w-32">
      {hasImage ? (
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-contain p-2"
        />
      ) : (
        <span className="px-3 text-center text-xs tracking-[0.16em] text-[#777d75]">
          {item.imageLabel || item.name}
        </span>
      )}
    </div>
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
      <div className="container min-h-[55vh] py-20">
        <p className="text-center text-[#777d75]">Loading your cart...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <section className="container flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#d9e5d5] text-[#164e41]">
          <ShoppingBag size={32} />
        </div>

        <p className="section-label">YOUR SHOPPING BAG</p>
        <h1 className="mt-3 text-3xl font-semibold text-[#292d29]">
          Your cart is currently empty
        </h1>
        <p className="mt-3 max-w-md text-[#777d75]">
          Discover thoughtful essentials for your everyday oral-care routine.
        </p>

        <Link href="/shop" className="primary-button mt-8">
          Explore products
        </Link>
      </section>
    );
  }

  return (
    <section className="container py-12 sm:py-16">
      <div className="mb-10">
        <p className="section-label">YOUR SHOPPING BAG</p>
        <h1 className="mt-3 text-3xl font-semibold text-[#292d29] sm:text-4xl">
          Shopping Cart
        </h1>
        <p className="mt-2 text-sm text-[#777d75]">
          {items.length} {items.length === 1 ? "product" : "products"} in your cart
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          {items.map((item) => (
            <article
              key={item.productId}
              className="flex flex-col gap-5 rounded-2xl border border-[#e7e5dc] p-4 sm:flex-row sm:items-center sm:p-6"
            >
              <CartProductImage
                key={item.image || item.productId}
                item={item}
              />

              <div className="flex-1">
                <Link
                  href={`/products/${item.slug}`}
                  className="font-semibold text-[#292d29] hover:text-[#164e41]"
                >
                  {item.name}
                </Link>

                <p className="mt-2 text-sm text-[#777d75]">
                  {formatPrice(item.price)}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <div className="flex items-center rounded-full border border-[#e7e5dc]">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1)
                      }
                      className="p-2 disabled:opacity-30"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="min-w-8 text-center text-sm">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      disabled={item.quantity >= 10}
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1)
                      }
                      className="p-2 disabled:opacity-30"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="inline-flex items-center gap-2 text-sm text-[#777d75] hover:text-red-600"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </div>
              </div>

              <p className="font-semibold text-[#292d29] sm:text-right">
                {formatPrice(item.price * item.quantity)}
              </p>
            </article>
          ))}

          <Link
            href="/shop"
            className="inline-block pt-2 text-sm font-medium text-[#164e41] hover:underline"
          >
            ← Continue shopping
          </Link>
        </div>

        <aside className="h-fit rounded-2xl bg-[#f7f4ec] p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-[#292d29]">
            Order summary
          </h2>

          <div className="mt-7 flex justify-between text-sm text-[#777d75]">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="mt-4 flex justify-between text-sm text-[#777d75]">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="my-6 border-t border-[#e1ded3]" />

          <div className="flex justify-between font-semibold text-[#292d29]">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-7 flex w-full items-center justify-center rounded-full bg-[#164e41] px-6 py-4 text-sm font-semibold !text-white transition hover:bg-[#103b32]"
            >
            Proceed to Checkout
          </Link>

          <p className="mt-4 text-center text-xs leading-5 text-[#777d75]">
            Review your delivery details and place your order securely.
          </p>
        </aside>
      </div>
    </section>
  );
}
