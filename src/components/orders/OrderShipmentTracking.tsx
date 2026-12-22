"use client";

import {
  Truck,
  Package,
  CheckCircle2,
  Circle,
  AlertCircle,
} from "lucide-react";

import {
  formatOrderDisplayStatus,
  getOrderDisplayStatus,
  type CustomerOrder,
  type TrackingEvent,
} from "@/services/orderService";

interface OrderShipmentTrackingProps {
  order: CustomerOrder;
}

const shipmentStages = [
  "placed",
  "processing",
  "packed",
  "shipped",
  "out_for_delivery",
  "delivered",
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: string) =>
  new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

const getStatusStyle = (status: string) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-800";

    case "shipped":
    case "out_for_delivery":
      return "bg-blue-100 text-blue-700";

    case "cancelled":
    case "returned":
    case "refunded":
    case "delivery_failed":
      return "bg-red-100 text-red-700";

    case "tracking_unavailable":
      return "bg-gray-100 text-gray-700";

    default:
      return "bg-amber-100 text-amber-800";
  }
};

function ShipmentProgress({
  status,
}: {
  status: string;
}) {
  const currentStage =
    shipmentStages.indexOf(status);

  if (currentStage === -1) {
    return null;
  }

  return (
    <div className="mt-6 space-y-4">
      {shipmentStages.map((stage, index) => {
        const completed = index <= currentStage;

        return (
          <div
            key={stage}
            className="flex items-center gap-3"
          >
            {completed ? (
              <CheckCircle2
                size={19}
                className="shrink-0 text-[#164E41]"
              />
            ) : (
              <Circle
                size={19}
                className="shrink-0 text-gray-300"
              />
            )}

            <span
              className={`text-sm ${
                completed
                  ? "font-medium text-[#164E41]"
                  : "text-gray-400"
              }`}
            >
              {formatOrderDisplayStatus(stage)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function TrackingHistory({
  events,
}: {
  events: TrackingEvent[];
}) {
  if (!events.length) return null;

  const sortedEvents = [...events].sort(
    (a, b) =>
      new Date(b.timestamp).getTime() -
      new Date(a.timestamp).getTime()
  );

  return (
    <div className="mt-6 border-t border-gray-100 pt-5">
      <h4 className="mb-4 text-sm font-semibold text-[#292D29]">
        Tracking History
      </h4>

      <div className="space-y-5 border-l-2 border-[#D9E5D5] pl-4">
        {sortedEvents.map((event, index) => (
          <div key={`${event.timestamp}-${index}`}>
            <p className="text-sm font-medium text-[#292D29]">
              {formatOrderDisplayStatus(event.status)}
            </p>

            <p className="mt-1 text-xs leading-5 text-gray-600">
              {event.description}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              {formatDate(event.timestamp)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OrderShipmentTracking({
  order,
}: OrderShipmentTrackingProps) {
  const shipments = order.fulfillments ?? [];

  const displayStatus =
    getOrderDisplayStatus(order);

  const isLegacy =
    order.allocationStatus === "legacy" ||
    (
      order.allocationStatus === undefined &&
      order.fulfillmentVersion == null
    );

  return (
    <section className="mb-6 rounded-2xl border border-[#E5E1D7] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Truck
            size={21}
            className="text-[#164E41]"
          />

          <h2 className="text-lg font-semibold text-[#292D29]">
            Shipment Tracking
          </h2>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-medium ${getStatusStyle(
            displayStatus
          )}`}
        >
          {formatOrderDisplayStatus(displayStatus)}
        </span>
      </div>

      {order.hasPartialCancellation && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Part of your order has been cancelled.
          Check the individual shipments below.
        </div>
      )}

      {isLegacy ? (
        <div className="mt-5">
          <ShipmentProgress
            status={order.orderStatus}
          />

          <div className="mt-5 space-y-2 text-sm text-gray-600">
            {order.courierName && (
              <p>Courier: {order.courierName}</p>
            )}

            {order.trackingNumber && (
              <p>
                Tracking number:{" "}
                {order.trackingNumber}
              </p>
            )}

            {!order.courierName &&
              !order.trackingNumber && (
                <p>
                  No shipment tracking number is
                  available.
                </p>
              )}
          </div>

          <TrackingHistory
            events={order.trackingHistory ?? []}
          />
        </div>
      ) : order.allocationStatus !== "complete" ||
        shipments.length === 0 ? (
        <div className="mt-5 flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-amber-800">
          <AlertCircle
            size={20}
            className="shrink-0"
          />

          <p className="text-sm leading-6">
            Shipment tracking is temporarily unavailable
            for this order. Please refresh later or
            contact customer support.
          </p>
        </div>
      ) : (
        <>
          <p className="mt-3 text-sm text-gray-500">
            {shipments.length}{" "}
            {shipments.length === 1
              ? "shipment"
              : "separate shipments"}
          </p>

          <div className="mt-6 space-y-5">
            {shipments.map((shipment, index) => (
              <article
                key={shipment.id}
                className="rounded-xl border border-[#E5E1D7] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500">
                      Shipment {index + 1} of{" "}
                      {shipments.length}
                    </p>

                    <h3 className="mt-1 font-semibold text-[#292D29]">
                      {shipment.sellerName}
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      {shipment.fulfillmentNumber}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${getStatusStyle(
                      shipment.status
                    )}`}
                  >
                    {formatOrderDisplayStatus(
                      shipment.status
                    )}
                  </span>
                </div>

                {/* Products in this shipment */}
                <div className="mt-5 space-y-3 border-y border-gray-100 py-4">
                  {shipment.items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F4EC]">
                          <Package
                            size={18}
                            className="text-[#164E41]"
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#292D29]">
                            {item.name}
                          </p>

                          <p className="text-xs text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 text-sm font-medium">
                        {formatCurrency(item.totalPrice)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-between text-sm font-semibold">
                  <span>Shipment subtotal</span>

                  <span>
                    {formatCurrency(shipment.subtotal)}
                  </span>
                </div>

                {/* Individual shipment progress */}
                <ShipmentProgress
                  status={shipment.status}
                />

                {shipment.status === "cancelled" && (
                  <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    This shipment has been cancelled.
                  </p>
                )}

                {shipment.status === "delivery_failed" && (
                  <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
                    Delivery could not be completed.
                    Check tracking updates for further
                    information.
                  </p>
                )}

                {shipment.status === "returned" && (
                  <p className="mt-4 text-sm text-gray-600">
                    This shipment has been returned.
                  </p>
                )}

                {/* Courier information */}
                <div className="mt-5 space-y-2 text-sm text-gray-600">
                  {shipment.courierName && (
                    <p>
                      Courier: {shipment.courierName}
                    </p>
                  )}

                  {shipment.trackingNumber && (
                    <p className="break-all">
                      Tracking number:{" "}
                      {shipment.trackingNumber}
                    </p>
                  )}

                  {shipment.shippedAt && (
                    <p>
                      Shipped:{" "}
                      {formatDate(shipment.shippedAt)}
                    </p>
                  )}

                  {shipment.deliveredAt && (
                    <p>
                      Delivered:{" "}
                      {formatDate(shipment.deliveredAt)}
                    </p>
                  )}
                </div>

                <TrackingHistory
                  events={
                    shipment.trackingHistory ?? []
                  }
                />
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}