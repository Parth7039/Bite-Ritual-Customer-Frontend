"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  LoaderCircle,
  MapPin,
  Package,
  RefreshCw,
  X,
} from "lucide-react";
import {
  getProducts,
  canPurchaseProduct,
  getProductPurchaseLabel,
  type Product as ApiProduct,
} from "@/services/productService";
import type {
  Product as StoreProduct,
  ProductCategory,
} from "@/data/products";
import { useCartStore, MAX_CART_QUANTITY } from "@/store/cartStore";
import { useCartHydration } from "@/hooks/useCartHydration";
import {
  cancelOrder,
  canCustomerCancelOrder,
  formatOrderDisplayStatus,
  getOrderById,
  getOrderDisplayStatus,
  type CustomerOrder,
} from "@/services/orderService";
import {
  formatDateIN,
  formatINR,
  formatStatusLabel,
  isImageSource,
} from "@/lib/utils";
import { StatusBadge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { StatusAlert } from "@/components/ui/StatusAlert";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import OrderShipmentTracking from "./OrderShipmentTracking";

export default function OrderDetails() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const orderId = params.orderId as string;
  const justPlaced = searchParams.get("placed") === "true";

  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const addToCart = useCartStore((state) => state.addToCart);
  const cartHydrated = useCartHydration();

  const reorderLock = useRef(false);

  const [reorderLoading, setReorderLoading] = useState(false);
  const [reorderError, setReorderError] = useState("");
  const [reorderMessage, setReorderMessage] = useState("");
  const [reorderAddedCount, setReorderAddedCount] = useState(0);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getOrderById(orderId);
        setOrder(data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.response?.status === 401) {
            router.replace("/account/login");
            return;
          }

          if (err.response?.status === 404) {
            setError("This order could not be found.");
            return;
          }
        }

        setError("Unable to load order details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId, router]);

  const handleCancelOrder = async () => {
    if (!order) return;

    try {
      setCancelLoading(true);
      setCancelError("");

      await cancelOrder(order._id);
      setShowCancelConfirm(false);

      try {
        const refreshedOrder = await getOrderById(order._id);
        setOrder(refreshedOrder);
      } catch {
        setOrder(null);
        setError(
          "Your order was cancelled, but the updated details could not be loaded. Please refresh this page."
        );
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setCancelError(
          err.response?.data?.message ||
            "Unable to cancel your order. Please try again."
        );
      } else {
        setCancelError("Something went wrong. Please try again.");
      }
    } finally {
      setCancelLoading(false);
    }
  };

  const handleReorder = async () => {
    if (!order || !cartHydrated || reorderLock.current) {
      return;
    }

    reorderLock.current = true;

    try {
      setReorderLoading(true);
      setReorderError("");
      setReorderMessage("");
      setReorderAddedCount(0);

      const liveProducts = await getProducts();
      const productMap = new Map(
        liveProducts.map((product) => [product._id, product])
      );

      const existingCart = useCartStore.getState().items;
      const cartQuantities = new Map(
        existingCart.map((item) => [item.productId, item.quantity])
      );

      const categoryMap: Record<ApiProduct["category"], ProductCategory> = {
        toothpaste: "Toothpaste Tablets",
        toothbrush: "Toothbrushes",
        "tongue-care": "Tongue Scrapers",
        bundles: "Bundles",
      };

      const addedProducts = new Set<string>();
      let addedUnits = 0;
      const unavailableProducts: string[] = [];
      const limitedProducts: string[] = [];
      const priceChangedProducts = new Set<string>();

      for (const orderedItem of order.items) {
        const product = productMap.get(orderedItem.productId);

        if (!product) {
          unavailableProducts.push(`${orderedItem.name} (unavailable)`);
          continue;
        }

        if (!canPurchaseProduct(product)) {
          unavailableProducts.push(
            `${product.name} (${getProductPurchaseLabel(product)})`
          );
          continue;
        }

        if (
          !Number.isSafeInteger(orderedItem.quantity) ||
          orderedItem.quantity < 1
        ) {
          unavailableProducts.push(`${product.name} (invalid order quantity)`);
          continue;
        }

        const currentCartQuantity = cartQuantities.get(product._id) ?? 0;

        if (
          !Number.isSafeInteger(currentCartQuantity) ||
          currentCartQuantity < 0
        ) {
          limitedProducts.push(`${product.name} (please update your cart)`);
          continue;
        }

        const remainingStock = Math.max(0, product.stock - currentCartQuantity);
        const remainingCartCapacity = Math.max(
          0,
          MAX_CART_QUANTITY - currentCartQuantity
        );

        const quantityToAdd = Math.min(
          orderedItem.quantity,
          remainingStock,
          remainingCartCapacity
        );

        if (quantityToAdd <= 0) {
          limitedProducts.push(
            `${product.name} (stock or cart limit reached)`
          );
          continue;
        }

        const cartProduct: StoreProduct = {
          id: product._id,
          slug: product.slug,
          name: product.name,
          category: categoryMap[product.category],
          description: product.description,
          price: product.price,
          originalPrice: product.compareAtPrice ?? null,
          available: true,
          featured: product.isFeatured,
          newArrival: false,
          imageLabel: product.name.toUpperCase(),
          image: product.images?.[0] ?? "",
          ownershipType: product.ownershipType,
        };

        addToCart(cartProduct, quantityToAdd);
        cartQuantities.set(product._id, currentCartQuantity + quantityToAdd);
        addedProducts.add(product._id);
        addedUnits += quantityToAdd;

        if (orderedItem.unitPrice !== product.price) {
          priceChangedProducts.add(product.name);
        }

        if (quantityToAdd < orderedItem.quantity) {
          limitedProducts.push(
            `${product.name} (added ${quantityToAdd} of ${orderedItem.quantity} units)`
          );
        }
      }

      const addedCount = addedProducts.size;
      setReorderAddedCount(addedCount);

      const messages: string[] = [];

      if (addedCount > 0) {
        messages.push(
          `${addedUnits} unit(s) across ${addedCount} product(s) added to your cart using current prices.`
        );
      } else {
        messages.push("No additional products could be added to your cart.");
      }

      if (unavailableProducts.length > 0) {
        messages.push(`Unavailable: ${unavailableProducts.join(", ")}.`);
      }

      if (limitedProducts.length > 0) {
        messages.push(`Quantity limited: ${limitedProducts.join(", ")}.`);
      }

      if (priceChangedProducts.size > 0) {
        messages.push(
          `Prices updated: ${Array.from(priceChangedProducts).join(", ")}.`
        );
      }

      const message = messages.join(" ");

      if (addedCount === 0) {
        setReorderError(message);
        return;
      }

      setReorderMessage(message);
    } catch (err) {
      console.error("Reorder error:", err);
      setReorderError(
        "Unable to reorder these products. Please review your cart and try again."
      );
    } finally {
      reorderLock.current = false;
      setReorderLoading(false);
    }
  };
  if (loading) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center bg-[#F7F4EC]">
        <div className="text-center">
          <LoaderCircle
            size={30}
            className="mx-auto animate-spin text-[#164E41]"
          />
          <p className="mt-4 text-sm text-[#5D635B]">
            Loading order details...
          </p>
        </div>
      </section>
    );
  }

  if (error || !order) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center bg-[#F7F4EC] px-4 py-16">
        <EmptyState
          icon={<Package size={28} />}
          eyebrow="Order Details"
          title="Order unavailable"
          description={error || "We couldn't find this order."}
          action={
            <LinkButton href="/account/orders" variant="charcoal">
              Back to Orders
            </LinkButton>
          }
        />
      </section>
    );
  }

  const canCancelOrder = canCustomerCancelOrder(order);
  const displayStatus = getOrderDisplayStatus(order);

  return (
    <section className="min-h-screen bg-[#F7F4EC]">
      {/* Dark Order Header */}
      <div className="border-b border-[#252B26] bg-[#141815] py-12 text-[#F7F4EC] dark-grid-bg sm:py-14">
        <div className="container max-w-5xl">
          <Link
            href="/account/orders"
            className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C8EB78] transition hover:opacity-80"
          >
            <ArrowLeft size={14} />
            Back to Orders
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/60">
                Order Details
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F7F4EC] sm:text-5xl">
                {order.orderNumber}
              </h1>
              <p className="mt-2 text-sm text-white/70">
                Placed on {formatDateIN(order.createdAt, true)}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <StatusBadge
                status={displayStatus}
                label={formatOrderDisplayStatus(displayStatus)}
              />
              <StatusBadge status={order.paymentStatus} prefix="Payment" />
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-5xl py-10 sm:py-14">
        {/* Just Placed Banner */}
        {justPlaced && (
          <FadeIn className="mb-8">
            <div className="rounded-2xl border border-[#2C6B5B] bg-[#164E41] p-6 text-white sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815]">
                  <CheckCircle2 size={24} />
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8EB78]">
                    Order Confirmed
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-bold text-white">
                    Thank you for your order!
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-white/80">
                    Your order has been successfully placed. We&apos;ll keep you
                    updated as it moves through processing and delivery.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-4 text-sm">
                    <div>
                      <p className="text-xs text-white/65">Order number</p>
                      <p className="mt-1 font-bold text-[#C8EB78]">
                        {order.orderNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-white/65">Order total</p>
                      <p className="mt-1 font-bold text-[#C8EB78] tabular-nums">
                        {formatINR(order.totalAmount, 2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-white/65">Payment method</p>
                      <p className="mt-1 font-bold text-white">
                        {formatStatusLabel(order.paymentMethod)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        )}

        {/* Cancel Section */}
        {canCancelOrder && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#171B18]">
                  Need to cancel your order?
                </h2>
                <p className="mt-1 text-sm text-[#5D635B]">
                  You can cancel the remaining shipments when all of them are
                  eligible for cancellation.
                </p>
              </div>

              <Button
                variant="ghost"
                onClick={() => {
                  setCancelError("");
                  setShowCancelConfirm(true);
                }}
                disabled={cancelLoading}
                className="border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                <X size={15} />
                Cancel Order
              </Button>
            </div>

            {cancelError && (
              <div className="mt-4">
                <StatusAlert variant="error">{cancelError}</StatusAlert>
              </div>
            )}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          {/* Left Column: Shipment Tracking & Items */}
          <div className="space-y-6">
            <OrderShipmentTracking order={order} />

            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-7">
              <h2 className="font-display border-b border-[#ECE8DC] pb-4 text-2xl font-bold text-[#171B18]">
                Items Ordered
              </h2>

              <div className="mt-5 space-y-4">
                {order.items.map((item, index) => (
                  <div
                    key={`${item.productId}-${index}`}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E2D8] bg-[#EFECE2]">
                        {typeof item.image === "string" &&
                        isImageSource(item.image) ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-contain p-1"
                          />
                        ) : (
                          <Package size={20} className="text-[#164E41]" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#171B18]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5D635B]">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>

                    <p className="shrink-0 text-sm font-bold text-[#171B18] tabular-nums">
                      {formatINR(item.totalPrice, 2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Address & Charcoal Payment Summary */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 border-b border-[#ECE8DC] pb-4">
                <MapPin size={18} className="text-[#164E41]" />
                <h2 className="font-display text-2xl font-bold text-[#171B18]">
                  Shipping Address
                </h2>
              </div>

              <div className="mt-4 text-sm leading-7 text-[#5D635B]">
                <p className="font-bold text-[#171B18]">
                  {order.shippingAddress.fullName}
                </p>
                <p>{order.shippingAddress.phone}</p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && (
                  <p>{order.shippingAddress.addressLine2}</p>
                )}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
                  {order.shippingAddress.postalCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#252B26] bg-[#141815] p-6 text-[#F7F4EC] sm:p-7">
              <div className="flex items-center gap-2.5 border-b border-white/12 pb-4">
                <CreditCard size={18} className="text-[#C8EB78]" />
                <h2 className="font-display text-2xl font-bold text-[#F7F4EC]">
                  Payment Summary
                </h2>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between text-white/70">
                  <span>Subtotal</span>
                  <span className="tabular-nums">
                    {formatINR(order.subtotal, 2)}
                  </span>
                </div>

                <div className="flex justify-between text-white/70">
                  <span>Shipping</span>
                  <span className="tabular-nums">
                    {formatINR(order.shippingCost, 2)}
                  </span>
                </div>

                <div className="flex justify-between text-white/70">
                  <span>Discount</span>
                  <span className="tabular-nums">
                    - {formatINR(order.discount, 2)}
                  </span>
                </div>

                <div className="flex justify-between border-t border-white/12 pt-4 text-base font-bold text-white">
                  <span>Original order total</span>
                  <span className="font-display text-2xl text-[#C8EB78] tabular-nums">
                    {formatINR(order.totalAmount, 2)}
                  </span>
                </div>

                {typeof order.cancelledSubtotal === "number" &&
                  order.cancelledSubtotal > 0 && (
                    <div className="flex justify-between text-red-300">
                      <span>Cancelled items</span>
                      <span className="tabular-nums">
                        - {formatINR(order.cancelledSubtotal, 2)}
                      </span>
                    </div>
                  )}

                {order.remainingAmount !== undefined && (
                  <div className="flex justify-between border-t border-white/12 pt-4 font-bold text-white">
                    <span>Remaining order value</span>
                    <span className="font-display text-xl text-[#C8EB78] tabular-nums">
                      {order.remainingAmount === null
                        ? "Unavailable"
                        : formatINR(order.remainingAmount, 2)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between pt-2 text-xs text-white/65">
                  <span>Payment Method</span>
                  <span className="font-semibold text-white">
                    {formatStatusLabel(order.paymentMethod)}
                  </span>
                </div>

                <div className="flex justify-between text-xs text-white/65">
                  <span>Payment Status</span>
                  <span className="font-semibold text-white">
                    {formatStatusLabel(order.paymentStatus)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reorder Feedback */}
        {reorderError && (
          <div className="mt-6">
            <StatusAlert variant="error">{reorderError}</StatusAlert>
          </div>
        )}

        {reorderMessage && (
          <div className="mt-6">
            <StatusAlert variant="success">
              <p>{reorderMessage}</p>
              {reorderAddedCount > 0 && (
                <LinkButton href="/cart" size="sm" className="mt-3">
                  Review Cart
                </LinkButton>
              )}
            </StatusAlert>
          </div>
        )}

        {/* Order Navigation Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton href="/shop" variant="charcoal" size="lg" className="flex-1">
            Continue shopping
          </LinkButton>

          <LinkButton
            href="/account/orders"
            variant="secondary"
            size="lg"
            className="flex-1"
          >
            View all orders
          </LinkButton>

          <Button
            variant="lime"
            size="lg"
            onClick={handleReorder}
            loading={reorderLoading}
            disabled={reorderLoading || !cartHydrated}
            className="flex-1"
          >
            {!reorderLoading && <RefreshCw size={15} />}
            {!cartHydrated
              ? "Preparing Cart..."
              : reorderLoading
                ? "Checking Availability..."
                : "Reorder"}
          </Button>
        </div>

        {/* Cancel Order Confirmation Modal */}
        <Modal
          open={showCancelConfirm}
          onClose={() => {
            setShowCancelConfirm(false);
            setCancelError("");
          }}
          disableClose={cancelLoading}
          eyebrow="Confirm Cancellation"
          title="Cancel this order?"
          maxWidth="max-w-md"
        >
          <p className="text-sm leading-6 text-[#5D635B]">
            Are you sure you want to cancel order{" "}
            <strong className="text-[#171B18]">{order.orderNumber}</strong>?
            This action cannot be undone.
          </p>

          <p className="mt-3 text-sm text-[#5D635B]">
            Your reserved product quantities will be returned to inventory.
          </p>

          {cancelError && (
            <div className="mt-4">
              <StatusAlert variant="error">{cancelError}</StatusAlert>
            </div>
          )}

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
            <Button
              variant="ghost"
              className="flex-1"
              onClick={() => {
                setShowCancelConfirm(false);
                setCancelError("");
              }}
              disabled={cancelLoading}
            >
              Keep Order
            </Button>

            <Button
              variant="danger"
              className="flex-1"
              onClick={handleCancelOrder}
              loading={cancelLoading}
            >
              {cancelLoading ? "Cancelling..." : "Yes, Cancel Order"}
            </Button>
          </div>
        </Modal>
      </div>
    </section>
  );
}
