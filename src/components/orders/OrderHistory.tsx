"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Package, ShoppingBag } from "lucide-react";
import axios from "axios";
import {
  formatOrderDisplayStatus,
  getMyOrders,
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
import { OrderListSkeleton } from "@/components/ui/Skeleton";
import { StatusAlert } from "@/components/ui/StatusAlert";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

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
    <section className="min-h-screen bg-[#F7F4EC]">
      {/* Dark Architectural Header */}
      <div className="border-b border-[#252B26] bg-[#141815] py-12 text-[#F7F4EC] dark-grid-bg sm:py-16">
        <div className="container max-w-5xl">
          <Link
            href="/account"
            className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C8EB78] transition hover:opacity-80"
          >
            <ArrowLeft size={14} />
            Back to Account
          </Link>

          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white/65">
            Your Account
          </p>

          <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.03em] text-[#F7F4EC] sm:text-5xl">
            Order{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              History.
            </span>
          </h1>

          <p className="mt-2 text-sm text-white/70">
            View your purchases and keep track of your orders.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl py-10 sm:py-14">
        {loading && <OrderListSkeleton />}

        {!loading && error && (
          <div className="rounded-2xl border border-[#DCD8CC] bg-white p-8 text-center">
            <StatusAlert variant="error" className="mx-auto max-w-md text-left">
              {error}
            </StatusAlert>

            <Button
              variant="charcoal"
              onClick={() => window.location.reload()}
              className="mt-6"
            >
              Try again
            </Button>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <EmptyState
            icon={<ShoppingBag size={28} />}
            eyebrow="Order History"
            title="No orders yet"
            description="Your orders will appear here once you complete your first purchase."
            action={
              <LinkButton href="/shop" variant="charcoal" size="lg">
                Explore Products
                <ArrowRight size={16} />
              </LinkButton>
            }
          />
        )}

        {!loading && !error && orders.length > 0 && (
          <StaggerGroup className="space-y-5">
            {orders.map((order) => (
              <StaggerItem key={order._id}>
                <Link
                  href={`/account/orders/${order._id}`}
                  className="group block rounded-2xl border border-[#DCD8CC] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#164E41] hover:shadow-[0_20px_44px_-26px_rgba(22,78,65,0.3)]"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#ECE8DC] pb-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5D635B]">
                        Order number
                      </p>

                      <h2 className="font-display mt-1 text-2xl font-bold text-[#171B18]">
                        {order.orderNumber}
                      </h2>

                      <p className="mt-1.5 text-xs text-[#5D635B]">
                        Placed on {formatDateIN(order.createdAt)}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:items-end">
                      <div className="flex flex-wrap gap-2">
                        <StatusBadge
                          status={getOrderDisplayStatus(order)}
                          label={formatOrderDisplayStatus(
                            getOrderDisplayStatus(order)
                          )}
                        />
                        <StatusBadge
                          status={order.paymentStatus}
                          prefix="Payment"
                        />
                      </div>

                      {(order.allocationStatus === "complete" &&
                        typeof order.fulfillmentCount === "number") ||
                      order.hasPartialCancellation ? (
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          {order.allocationStatus === "complete" &&
                            typeof order.fulfillmentCount === "number" && (
                              <span className="text-[#5D635B]">
                                {order.fulfillmentCount}{" "}
                                {order.fulfillmentCount === 1
                                  ? "shipment"
                                  : "shipments"}
                              </span>
                            )}
                          {order.hasPartialCancellation && (
                            <span className="font-semibold text-amber-700">
                              Partially cancelled
                            </span>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-4 py-5">
                    {order.items.map((item, index) => (
                      <div
                        key={`${item.productId}-${index}`}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E2D8] bg-[#EFECE2]">
                            {typeof item.image === "string" &&
                            isImageSource(item.image) ? (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-full w-full object-contain p-1"
                              />
                            ) : (
                              <Package size={19} className="text-[#164E41]" />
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

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE8DC] pt-5">
                    <div>
                      <p className="text-xs text-[#5D635B]">
                        Original order total
                      </p>
                      <p className="font-display mt-0.5 text-xl font-bold text-[#164E41] tabular-nums">
                        {formatINR(order.totalAmount, 2)}
                      </p>
                      {order.remainingAmount !== undefined &&
                        order.remainingAmount !== order.totalAmount && (
                          <p className="mt-1 text-xs text-[#5D635B] tabular-nums">
                            Remaining value:{" "}
                            {order.remainingAmount === null
                              ? "Unavailable"
                              : formatINR(order.remainingAmount, 2)}
                          </p>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                      <p className="text-xs font-medium text-[#5D635B]">
                        {formatStatusLabel(order.paymentMethod)}
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141815] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#C8EB78]">
                        Track Order
                        <ArrowRight
                          size={13}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>
    </section>
  );
}
