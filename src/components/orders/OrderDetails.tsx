"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  CreditCard,
  LoaderCircle,
  MapPin,
  Package,
  RefreshCw,
  Truck,
  X,
} from "lucide-react";
import {
  getProducts,
  type Product as ApiProduct,
} from "@/services/productService";
import type {
  Product as StoreProduct,
  ProductCategory,
} from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import {
  cancelOrder,
  getOrderById,
  type CustomerOrder,
} from "@/services/orderService";
import {
  cn,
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

const orderStages = [
  "placed",
  "payment_confirmed",
  "processing",
  "packed",
  "shipped",
  "out_for_delivery",
  "delivered",
];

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

      const updatedOrder = await cancelOrder(order._id);
      setOrder(updatedOrder);
      setShowCancelConfirm(false);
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
    if (!order) return;

    try {
      setReorderLoading(true);
      setReorderError("");
      setReorderMessage("");
      setReorderAddedCount(0);

      const liveProducts = await getProducts();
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

      let addedCount = 0;
      const unavailableProducts: string[] = [];
      const limitedProducts: string[] = [];

      for (const orderedItem of order.items) {
        const product = liveProducts.find(
          (item) => item._id === orderedItem.productId && item.isActive
        );

        if (!product || product.price <= 0) {
          unavailableProducts.push(orderedItem.name);
          continue;
        }

        const currentCartQuantity = cartQuantities.get(product._id) || 0;
        const remainingStock = product.stock - currentCartQuantity;
        const remainingCartCapacity = 10 - currentCartQuantity;

        const quantityToAdd = Math.min(
          orderedItem.quantity,
          remainingStock,
          remainingCartCapacity
        );

        if (quantityToAdd <= 0) {
          limitedProducts.push(orderedItem.name);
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
          available: product.isActive && product.stock > 0,
          featured: product.isFeatured,
          newArrival: false,
          imageLabel: product.images?.[0] || product.name,
        };

        addToCart(cartProduct, quantityToAdd);
        cartQuantities.set(product._id, currentCartQuantity + quantityToAdd);
        addedCount += 1;

        if (quantityToAdd < orderedItem.quantity) {
          limitedProducts.push(
            `${orderedItem.name} (added ${quantityToAdd} of ${orderedItem.quantity})`
          );
        }
      }

      setReorderAddedCount(addedCount);

      if (addedCount === 0) {
        setReorderError(
          "None of the products in this order are currently available in sufficient quantities."
        );
        return;
      }

      let message = `${addedCount} product(s) added to your cart using current prices.`;

      if (unavailableProducts.length > 0) {
        message += ` Unavailable: ${unavailableProducts.join(", ")}.`;
      }

      if (limitedProducts.length > 0) {
        message += ` Quantity limited: ${limitedProducts.join(", ")}.`;
      }

      setReorderMessage(message);
    } catch (err) {
      console.error("Reorder error:", err);
      setReorderError("Unable to reorder these products. Please try again.");
    } finally {
      setReorderLoading(false);
    }
  };

  const getCurrentStage = (status: string) => {
    if (
      status === "cancelled" ||
      status === "refunded" ||
      status === "returned" ||
      status === "delivery_failed"
    ) {
      return -1;
    }

    return orderStages.indexOf(status);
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

  const currentStage = getCurrentStage(order.orderStatus);
  const canCancelOrder =
    ["placed", "processing"].includes(order.orderStatus) &&
    !["paid", "refunded"].includes(order.paymentStatus);

  const exceptionalStatus = [
    "cancelled",
    "refunded",
    "returned",
    "delivery_failed",
  ].includes(order.orderStatus);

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
              <StatusBadge status={order.orderStatus} />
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
                  You can cancel this order before it is packed.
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

        {/* Order Status Stepper */}
        <div className="mb-6 rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#171B18]">
              Order Progress
            </h2>
            <StatusBadge status={order.orderStatus} />
          </div>

          {exceptionalStatus ? (
            <p className="mt-4 text-sm text-[#5D635B]">
              {order.orderStatus === "cancelled" &&
                "This order has been cancelled."}
              {order.orderStatus === "refunded" &&
                "This order has been refunded."}
              {order.orderStatus === "returned" &&
                "This order has been returned."}
              {order.orderStatus === "delivery_failed" &&
                "Delivery could not be completed."}
            </p>
          ) : (
            <div className="mt-7 grid gap-4 md:grid-cols-7 md:gap-2">
              {orderStages.map((stage, index) => {
                const completed = index <= currentStage;

                return (
                  <div
                    key={stage}
                    className="flex items-center gap-3 md:flex-col md:items-center md:text-center"
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition",
                        completed
                          ? "border-[#164E41] bg-[#164E41] text-[#C8EB78]"
                          : "border-[#DCD8CC] bg-[#F7F4EC] text-[#9CA19A]"
                      )}
                    >
                      {completed ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        <Circle size={15} />
                      )}
                    </div>

                    <p
                      className={cn(
                        "text-xs font-semibold leading-snug",
                        completed ? "text-[#164E41]" : "text-[#5D635B]"
                      )}
                    >
                      {formatStatusLabel(stage)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          {/* Left Column: Tracking & Items */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 border-b border-[#ECE8DC] pb-4">
                <Truck size={18} className="text-[#164E41]" />
                <h2 className="font-display text-2xl font-bold text-[#171B18]">
                  Shipment Tracking
                </h2>
              </div>

              {order.courierName || order.trackingNumber ? (
                <div className="mt-5 space-y-2.5 text-sm text-[#5D635B]">
                  {order.courierName && (
                    <p>
                      Courier:{" "}
                      <strong className="text-[#171B18]">
                        {order.courierName}
                      </strong>
                    </p>
                  )}

                  {order.trackingNumber && (
                    <p>
                      Tracking number:{" "}
                      <strong className="text-[#171B18]">
                        {order.trackingNumber}
                      </strong>
                    </p>
                  )}

                  {order.trackingUrl && (
                    <a
                      href={order.trackingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-bold text-[#164E41] underline"
                    >
                      Track shipment
                    </a>
                  )}
                </div>
              ) : (
                <p className="mt-4 text-sm text-[#5D635B]">
                  Tracking information will appear here once your order is
                  shipped.
                </p>
              )}

              {order.trackingHistory?.length > 0 && (
                <div className="mt-6 space-y-5 border-l-2 border-[#164E41] pl-5">
                  {order.trackingHistory.map((event, index) => (
                    <div key={index} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#C8EB78] ring-2 ring-[#164E41]"
                      />
                      <p className="text-sm font-bold text-[#171B18]">
                        {formatStatusLabel(event.status)}
                      </p>
                      <p className="mt-1 text-sm text-[#5D635B]">
                        {event.description}
                      </p>
                      <p className="mt-1 text-xs text-[#8D928B]">
                        {formatDateIN(event.timestamp, true)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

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
                        {isImageSource(item.image) ? (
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
                  <span>Total</span>
                  <span className="font-display text-2xl text-[#C8EB78] tabular-nums">
                    {formatINR(order.totalAmount, 2)}
                  </span>
                </div>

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
            className="flex-1"
          >
            {!reorderLoading && <RefreshCw size={15} />}
            {reorderLoading ? "Adding Products..." : "Reorder"}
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
