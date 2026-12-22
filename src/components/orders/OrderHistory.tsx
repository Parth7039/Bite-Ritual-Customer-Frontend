
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Package, ShoppingBag } from "lucide-react";
import axios from "axios";

import {
  getMyOrders,
  type CustomerOrder,
  getOrderDisplayStatus,
  formatOrderDisplayStatus,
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

const getStatusStyle = (status: string) => {
  switch (status) {
    case "delivered":
    case "paid":
      return "bg-green-100 text-green-800";

    case "cancelled":
    case "failed":
    case "delivery_failed":
    case "refunded":
      return "bg-red-100 text-red-700";

    case "shipped":
    case "out_for_delivery":
      return "bg-blue-100 text-blue-700";

    default:
      return "bg-amber-100 text-amber-800";
  }
};

export default function OrderHistory() {
  const router = useRouter();

  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          router.replace("/account/login");
          return;
        }

        setError("Unable to load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [router]);

  return (
    <main className="min-h-screen bg-[#F7F4EC] px-5 py-12">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/account"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#164E41] hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Account
        </Link>

        <div className="mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#164E41]">
            Your Account
          </p>

          <h1 className="text-3xl font-semibold text-[#292D29] md:text-4xl">
            Order History
          </h1>

          <p className="mt-3 text-sm text-gray-600">
            View your purchases and keep track of your orders.
          </p>
        </div>

        {loading && (
          <div className="py-20 text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[#164E41] border-t-transparent" />
            <p className="text-sm text-gray-500">
              Loading your orders...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
            <p className="text-red-600">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 text-sm font-semibold text-[#164E41] underline"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="rounded-2xl border border-[#E5E1D7] bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D9E5D5]">
              <ShoppingBag size={28} className="text-[#164E41]" />
            </div>

            <h2 className="text-xl font-semibold text-[#292D29]">
              No orders yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              Your orders will appear here once you complete your first purchase.
            </p>

            <Link
              href="/shop"
              className="mt-7 inline-flex rounded-full bg-[#164E41] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#103B32]"
            >
              Explore Products
            </Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="space-y-5">
            {orders.map((order) => (
              <Link
                key={order._id}
                 href={`/account/orders/${order._id}`}
                  className="block rounded-2xl border border-[#E5E1D7] bg-white p-6 transition hover:border-[#164E41] hover:shadow-md"
                    >
                <div className="flex flex-col justify-between gap-5 border-b border-gray-100 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs text-gray-500">
                      Order number
                    </p>

                    <h2 className="mt-1 font-semibold text-[#292D29]">
                      {order.orderNumber}
                    </h2>

                    <p className="mt-2 text-xs text-gray-500">
                      Placed on{" "}
                      {new Date(order.createdAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ${getStatusStyle(getOrderDisplayStatus(order))}`}
                    >
                      {formatOrderDisplayStatus(
                        getOrderDisplayStatus(order)
                      )}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ${getStatusStyle(order.paymentStatus)}`}
                    >
                      Payment: {formatStatus(order.paymentStatus)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 text-xs">
                    {order.allocationStatus === "complete" &&
                      typeof order.fulfillmentCount === "number" && (
                        <span className="text-gray-500">
                          {order.fulfillmentCount}{" "}
                          {order.fulfillmentCount === 1
                            ? "shipment"
                            : "shipments"}
                        </span>
                      )}

                    {order.hasPartialCancellation && (
                      <span className="font-medium text-amber-700">
                        Partially cancelled
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-4 py-5">
                  {order.items.map((item, index) => (
                    <div
                      key={`${item.productId}-${index}`}
                      className="flex items-center justify-between gap-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F7F4EC]">
                          <Package size={20} className="text-[#164E41]" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#292D29]">
                            {item.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 text-sm font-medium text-[#292D29]">
                        {formatCurrency(item.totalPrice)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                  <div>
                    <p className="text-xs text-gray-500">
                      Original order total
                    </p>

                    <p className="mt-1 text-lg font-semibold text-[#164E41]">
                      {formatCurrency(order.totalAmount)}
                    </p>
                    {order.remainingAmount !== undefined &&
                      order.remainingAmount !== order.totalAmount && (
                        <p className="mt-2 text-sm text-gray-600">
                          Remaining value:{" "}
                          {order.remainingAmount === null
                            ? "Unavailable"
                            : formatCurrency(order.remainingAmount)}
                        </p>
                      )}
                  </div>

                  <p className="text-xs text-gray-500">
                    Payment method: {formatStatus(order.paymentMethod)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
