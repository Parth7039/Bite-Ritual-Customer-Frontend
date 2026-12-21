
"use client";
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

import {
  useCartStore,
  MAX_CART_QUANTITY,
} from "@/store/cartStore";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useCartHydration } from "@/hooks/useCartHydration";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  Truck,
  CheckCircle2,
  Circle,
  X,
} from "lucide-react";
import axios from "axios";

import {
  getOrderById,
  CustomerOrder,
  cancelOrder,
} from "@/services/orderService";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

const formatStatus = (status: string) =>
  status.replace(/_/g, " ").replace(/\b\w/g, (char) =>
    char.toUpperCase()
  );

const formatDate = (date: string) =>
  new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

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

  const orderId = params.orderId as string;

  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [justPlaced, setJustPlaced] = useState(false);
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
  const params = new URLSearchParams(window.location.search);
  setJustPlaced(params.get("placed") === "true");
}, []);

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
  if (
    !order ||
    !cartHydrated ||
    reorderLock.current
  ) {
    return;
  }

  reorderLock.current = true;

  try {
    setReorderLoading(true);
    setReorderError("");
    setReorderMessage("");
    setReorderAddedCount(0);

    // Retrieve current publicly available products.
    const liveProducts = await getProducts();

    // Create a lookup map for faster product matching.
    const productMap = new Map(
      liveProducts.map((product) => [
        product._id,
        product,
      ])
    );

    // Retrieve the latest shopping cart state.
    const existingCart =
      useCartStore.getState().items;

    const cartQuantities = new Map(
      existingCart.map((item) => [
        item.productId,
        item.quantity,
      ])
    );

    // Convert backend categories into store categories.
    const categoryMap: Record<
      ApiProduct["category"],
      ProductCategory
    > = {
      toothpaste: "Toothpaste Tablets",
      toothbrush: "Toothbrushes",
      "tongue-care": "Tongue Scrapers",
      bundles: "Bundles",
    };

    // Track reorder results.
    const addedProducts = new Set<string>();

    let addedUnits = 0;

    const unavailableProducts: string[] = [];

    const limitedProducts: string[] = [];

    const priceChangedProducts = new Set<string>();

    for (const orderedItem of order.items) {
      const product = productMap.get(
        orderedItem.productId
      );

      // Product is no longer publicly available.
      if (!product) {
        unavailableProducts.push(
          `${orderedItem.name} (unavailable)`
        );

        continue;
      }

      // Validate platform or marketplace purchasing.
      if (!canPurchaseProduct(product)) {
        unavailableProducts.push(
          `${product.name} (${getProductPurchaseLabel(product)})`
        );

        continue;
      }

      // Validate historical order quantity.
      if (
        !Number.isSafeInteger(orderedItem.quantity) ||
        orderedItem.quantity < 1
      ) {
        unavailableProducts.push(
          `${product.name} (invalid order quantity)`
        );

        continue;
      }

      // Check quantity already present in the cart.
      const currentCartQuantity =
        cartQuantities.get(product._id) ?? 0;

      if (
        !Number.isSafeInteger(currentCartQuantity) ||
        currentCartQuantity < 0
      ) {
        limitedProducts.push(
          `${product.name} (please update your cart)`
        );

        continue;
      }

      // Calculate remaining stock and cart capacity.
      const remainingStock = Math.max(
        0,
        product.stock - currentCartQuantity
      );

      const remainingCartCapacity = Math.max(
        0,
        MAX_CART_QUANTITY - currentCartQuantity
      );

      const quantityToAdd = Math.min(
        orderedItem.quantity,
        remainingStock,
        remainingCartCapacity
      );

      // No additional units can be added.
      if (quantityToAdd <= 0) {
        limitedProducts.push(
          `${product.name} (stock or cart limit reached)`
        );

        continue;
      }

      // Create cart product using current information.
      const cartProduct: StoreProduct = {
        id: product._id,

        slug: product.slug,

        name: product.name,

        category: categoryMap[product.category],

        description: product.description,

        price: product.price,

        originalPrice:
          product.compareAtPrice ?? null,

        available: true,

        featured: product.isFeatured,

        newArrival: false,

        imageLabel: product.name.toUpperCase(),

        image: product.images?.[0] ?? "",

        ownershipType: product.ownershipType,
      };

      // Add the verified quantity to the cart.
      addToCart(cartProduct, quantityToAdd);

      // Update temporary cart quantities.
      cartQuantities.set(
        product._id,
        currentCartQuantity + quantityToAdd
      );

      addedProducts.add(product._id);

      addedUnits += quantityToAdd;

      // Detect changes from the original order price.
      if (orderedItem.unitPrice !== product.price) {
        priceChangedProducts.add(product.name);
      }

      // Record partially fulfilled reorder quantities.
      if (quantityToAdd < orderedItem.quantity) {
        limitedProducts.push(
          `${product.name} ` +
          `(added ${quantityToAdd} of ${orderedItem.quantity} units)`
        );
      }
    }

    const addedCount = addedProducts.size;

    setReorderAddedCount(addedCount);

    // Generate the reorder result message.
    const messages: string[] = [];

    if (addedCount > 0) {
      messages.push(
        `${addedUnits} unit(s) across ${addedCount} ` +
        `product(s) added to your cart using current prices.`
      );
    } else {
      messages.push(
        "No additional products could be added to your cart."
      );
    }

    if (unavailableProducts.length > 0) {
      messages.push(
        `Unavailable: ${unavailableProducts.join(", ")}.`
      );
    }

    if (limitedProducts.length > 0) {
      messages.push(
        `Quantity limited: ${limitedProducts.join(", ")}.`
      );
    }

    if (priceChangedProducts.size > 0) {
      messages.push(
        `Prices updated: ${Array.from(
          priceChangedProducts
        ).join(", ")}.`
      );
    }

    const message = messages.join(" ");

    if (addedCount === 0) {
      setReorderError(message);
      return;
    }

    setReorderMessage(message);
  } catch (error) {
    console.error("Reorder error:", error);

    setReorderError(
      "Unable to reorder these products. " +
      "Please review your cart and try again."
    );
  } finally {
    reorderLock.current = false;

    setReorderLoading(false);
  }
};


  const getCurrentStage = (status: string) => {
    if (status === "cancelled" || status === "refunded" ||
        status === "returned" || status === "delivery_failed") {
      return -1;
    }

    return orderStages.indexOf(status);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F4EC] px-5 py-20 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#164E41] border-t-transparent" />
        <p className="mt-4 text-sm text-gray-500">
          Loading order details...
        </p>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="min-h-screen bg-[#F7F4EC] px-5 py-20 text-center">
        <Package size={36} className="mx-auto text-[#164E41]" />
        <h1 className="mt-5 text-2xl font-semibold text-[#292D29]">
          Order unavailable
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          {error || "We couldn't find this order."}
        </p>
        <Link
          href="/account/orders"
          className="mt-7 inline-flex rounded-full bg-[#164E41] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to Orders
        </Link>
      </main>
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
    <main className="min-h-screen bg-[#F7F4EC] px-5 py-12">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/account/orders"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#164E41] hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Orders
        </Link>

        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E41]">
            Order Details
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-[#292D29]">
            {order.orderNumber}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>
        {justPlaced && (
  <section className="mb-8 rounded-3xl border border-[#c9ddc7] bg-[#eaf3e7] p-6 sm:p-8">
    <div className="flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#164E41] text-white">
        <CheckCircle2 size={26} />
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164E41]">
          Order confirmed
        </p>

        <h2 className="mt-2 text-2xl font-semibold text-[#292D29]">
          Thank you for your order!
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#526456]">
          Your order has been successfully placed. We'll keep you updated
          as it moves through processing and delivery.
        </p>

        <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <div>
            <p className="text-xs text-[#718071]">Order number</p>
            <p className="mt-1 font-semibold text-[#164E41]">
              {order.orderNumber}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#718071]">Order total</p>
            <p className="mt-1 font-semibold text-[#164E41]">
              {formatCurrency(order.totalAmount)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#718071]">Payment method</p>
            <p className="mt-1 font-semibold text-[#164E41]">
              {formatStatus(order.paymentMethod)}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
)}


{canCancelOrder && (
  <section className="mb-6 rounded-2xl border border-red-100 bg-white p-6">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-[#292D29]">
          Need to cancel your order?
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          You can cancel this order before it is packed.
        </p>
      </div>

      <button
        onClick={() => {
          setCancelError("");
          setShowCancelConfirm(true);
        }}
        disabled={cancelLoading}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 px-6 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
      >
        <X size={16} />
        Cancel Order
      </button>
    </div>

    {cancelError && (
      <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
        {cancelError}
      </p>
    )}
  </section>
)}


        {/* Order status */}
        <section className="mb-6 rounded-2xl border border-[#E5E1D7] bg-white p-6">
          <h2 className="text-lg font-semibold text-[#292D29]">
            Order Status
          </h2>

          <p className="mt-3 inline-flex rounded-full bg-[#D9E5D5] px-4 py-2 text-sm font-medium text-[#164E41]">
            {formatStatus(order.orderStatus)}
          </p>

          {exceptionalStatus ? (
            <p className="mt-4 text-sm text-gray-600">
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
            <div className="mt-7 space-y-5">
              {orderStages.map((stage, index) => {
                const completed = index <= currentStage;

                return (
                  <div key={stage} className="flex items-start gap-3">
                    {completed ? (
                      <CheckCircle2
                        size={20}
                        className="shrink-0 text-[#164E41]"
                      />
                    ) : (
                      <Circle
                        size={20}
                        className="shrink-0 text-gray-300"
                      />
                    )}

                    <div>
                      <p className={`text-sm font-medium ${
                        completed ? "text-[#164E41]" : "text-gray-400"
                      }`}>
                        {formatStatus(stage)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Tracking information */}
        <section className="mb-6 rounded-2xl border border-[#E5E1D7] bg-white p-6">
          <div className="flex items-center gap-2">
            <Truck size={20} className="text-[#164E41]" />
            <h2 className="text-lg font-semibold text-[#292D29]">
              Shipment Tracking
            </h2>
          </div>

          {order.courierName || order.trackingNumber ? (
            <div className="mt-5 space-y-3 text-sm text-gray-600">
              {order.courierName && (
                <p>Courier: {order.courierName}</p>
              )}

              {order.trackingNumber && (
                <p>Tracking number: {order.trackingNumber}</p>
              )}

              {order.trackingUrl && (
                <a
                  href={order.trackingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-semibold text-[#164E41] underline"
                >
                  Track shipment
                </a>
              )}
            </div>
          ) : (
            <p className="mt-4 text-sm text-gray-500">
              Tracking information will appear here once your order is shipped.
            </p>
          )}

          {order.trackingHistory?.length > 0 && (
            <div className="mt-6 space-y-5 border-l-2 border-[#D9E5D5] pl-5">
              {order.trackingHistory.map((event, index) => (
                <div key={index}>
                  <p className="text-sm font-semibold text-[#292D29]">
                    {formatStatus(event.status)}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    {event.description}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {formatDate(event.timestamp)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Purchased products */}
        <section className="mb-6 rounded-2xl border border-[#E5E1D7] bg-white p-6">
          <h2 className="text-lg font-semibold text-[#292D29]">
            Items Ordered
          </h2>

          <div className="mt-5 space-y-5">
            {order.items.map((item, index) => (
              <div
                key={`${item.productId}-${index}`}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F7F4EC]">
                    <Package size={21} className="text-[#164E41]" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#292D29]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                </div>

                <p className="shrink-0 text-sm font-semibold text-[#292D29]">
                  {formatCurrency(item.totalPrice)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Shipping address */}
        <section className="mb-6 rounded-2xl border border-[#E5E1D7] bg-white p-6">
          <div className="flex items-center gap-2">
            <MapPin size={20} className="text-[#164E41]" />
            <h2 className="text-lg font-semibold text-[#292D29]">
              Shipping Address
            </h2>
          </div>

          <div className="mt-4 text-sm leading-7 text-gray-600">
            <p className="font-semibold text-[#292D29]">
              {order.shippingAddress.fullName}
            </p>
            <p>{order.shippingAddress.phone}</p>
            <p>{order.shippingAddress.addressLine1}</p>
            {order.shippingAddress.addressLine2 && (
              <p>{order.shippingAddress.addressLine2}</p>
            )}
            <p>
              {order.shippingAddress.city},{" "}
              {order.shippingAddress.state} -{" "}
              {order.shippingAddress.postalCode}
            </p>
            <p>{order.shippingAddress.country}</p>
          </div>
        </section>

        {/* Payment and price summary */}
        <section className="rounded-2xl border border-[#E5E1D7] bg-white p-6">
          <div className="flex items-center gap-2">
            <CreditCard size={20} className="text-[#164E41]" />
            <h2 className="text-lg font-semibold text-[#292D29]">
              Payment Summary
            </h2>
          </div>

          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{formatCurrency(order.shippingCost)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Discount</span>
              <span>- {formatCurrency(order.discount)}</span>
            </div>

            <div className="flex justify-between border-t border-gray-100 pt-4 text-base font-semibold text-[#164E41]">
              <span>Total</span>
              <span>{formatCurrency(order.totalAmount)}</span>
            </div>

            <div className="flex justify-between pt-2 text-gray-600">
              <span>Payment Method</span>
              <span>{formatStatus(order.paymentMethod)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Payment Status</span>
              <span>{formatStatus(order.paymentStatus)}</span>
            </div>
          </div>
                </section>

        {reorderError && (
  <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
    {reorderError}
  </div>
)}

{reorderMessage && (
  <div className="mb-5 rounded-xl border border-[#c9ddc7] bg-[#eaf3e7] p-4">
    <p className="text-sm leading-6 text-[#164E41]">
      {reorderMessage}
    </p>

    {reorderAddedCount > 0 && (
      <Link
        href="/cart"
        className="mt-3 inline-flex rounded-full bg-[#164E41] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103B32]"
      >
        Review Cart
      </Link>
    )}
  </div>
)}

        {/* Order navigation */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/shop"
            className="inline-flex flex-1 items-center justify-center rounded-full bg-[#164E41] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#103B32]"
          >
            Continue shopping
          </Link>

          <Link
            href="/account/orders"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-[#164E41] px-6 py-4 text-sm font-semibold text-[#164E41] transition hover:bg-[#eaf3e7]"
          >
            View all orders
          </Link>
          <button
            type="button"
            onClick={handleReorder}
            disabled={reorderLoading || !cartHydrated}
            className="inline-flex flex-1 items-center justify-center rounded-full border border-[#164E41] px-6 py-4 text-sm font-semibold text-[#164E41] transition hover:bg-[#eaf3e7] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {!cartHydrated
              ? "Preparing Cart..."
              : reorderLoading
                ? "Checking Availability..."
                : "Reorder"}
          </button>
        </div>

{showCancelConfirm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5">
    <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[#292D29]">
          Cancel this order?
        </h2>

        <button
          onClick={() => setShowCancelConfirm(false)}
          disabled={cancelLoading}
          className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          aria-label="Close confirmation"
        >
          <X size={20} />
        </button>
      </div>

      <p className="mt-4 text-sm leading-6 text-gray-600">
        Are you sure you want to cancel order{" "}
        <strong>{order.orderNumber}</strong>?
        This action cannot be undone.
      </p>

      <p className="mt-3 text-sm text-gray-500">
        Your reserved product quantities will be returned to inventory.
      </p>

      {cancelError && (
        <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
          {cancelError}
        </p>
      )}

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
        <button
          onClick={() => {
            setShowCancelConfirm(false);
            setCancelError("");
          }}
          disabled={cancelLoading}
          className="flex-1 rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          Keep Order
        </button>

        <button
          onClick={handleCancelOrder}
          disabled={cancelLoading}
          className="flex-1 rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {cancelLoading ? "Cancelling..." : "Yes, Cancel Order"}
        </button>
      </div>
    </div>
  </div>
)}

      </div>
    </main>
  );
}
