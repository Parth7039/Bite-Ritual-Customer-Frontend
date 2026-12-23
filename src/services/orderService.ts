
import api from "@/lib/api";

export interface OrderItem {
  productId: string;
  name: string;
  slug: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  image?: string | null;
  ownershipType?: "platform" | "vendor";
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface TrackingEvent {
  status: string;
  description: string;
  timestamp: string;
}

export type FulfillmentStatus =
  | "placed"
  | "processing"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "delivery_failed"
  | "returned";

export type OrderAllocationStatus =
  | "legacy"
  | "complete"
  | "inconsistent";

export interface CustomerFulfillment {
  id: string;

  fulfillmentNumber: string;

  sellerName: string;

  ownershipType: "platform" | "vendor";

  status: FulfillmentStatus;

  subtotal: number;

  items: OrderItem[];

  courierName?: string | null;

  trackingNumber?: string | null;

  shippedAt?: string | null;

  deliveredAt?: string | null;

  cancelledAt?: string | null;

  trackingHistory: TrackingEvent[];

  createdAt: string;

  updatedAt: string;
}

export interface CustomerOrder {
  shippingAddress: ShippingAddress;
  trackingHistory: TrackingEvent[];
  _id: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  displayStatus?: string;
  allocationStatus?: OrderAllocationStatus;
  fulfillmentVersion?: 1 | null;
  fulfillmentCount?: number;
  fulfillments?: CustomerFulfillment[];
  hasPartialCancellation?: boolean;
  canCancel?: boolean;
  cancelledSubtotal?: number | null;
  remainingAmount?: number | null;
  trackingNumber?: string;
  courierName?: string;
  trackingUrl?: string;
  createdAt: string;
  updatedAt: string;
}

interface OrdersResponse {
  success: boolean;
  count: number;
  orders: CustomerOrder[];
}

export const getMyOrders = async (): Promise<CustomerOrder[]> => {
  const response = await api.get<OrdersResponse>("/orders");
  return response.data.orders;
};

interface OrderDetailsResponse {
  success: boolean;
  order: CustomerOrder;
}

export const getOrderById = async (
  orderId: string
): Promise<CustomerOrder> => {
  const response = await api.get<OrderDetailsResponse>(
    `/orders/${orderId}`
  );

  return response.data.order;
};
export interface CreateOrderPayload {
  items: {
    productId: string;
    quantity: number;
    expectedUnitPrice: number;
  }[];

  addressId: string;

  paymentMethod: "cod";
}

interface CreateOrderResponse {
  success: boolean;
  message: string;
  order: CustomerOrder;
}

export const createOrder = async (
  payload: CreateOrderPayload
): Promise<CustomerOrder> => {
  const response = await api.post<CreateOrderResponse>(
    "/orders",
    payload
  );

  return response.data.order;
};


export const cancelOrder = async (
  orderId: string
): Promise<CustomerOrder> => {
  const response = await api.patch<{
    success: boolean;
    message: string;
    order: CustomerOrder;
  }>(`/orders/${orderId}/cancel`);

  return response.data.order;
};

export const getOrderDisplayStatus = (
  order: CustomerOrder
): string => {
  if (order.allocationStatus === "inconsistent") {
    return "tracking_unavailable";
  }

  if (order.displayStatus) {
    return order.displayStatus;
  }

  if (order.fulfillmentVersion === 1) {
    return "tracking_unavailable";
  }

  return order.orderStatus;
};

export const formatOrderDisplayStatus = (
  status: string
): string => {
  switch (status) {
    case "mixed_fulfillment":
      return "Multiple shipment stages";

    case "tracking_unavailable":
      return "Tracking unavailable";

    default:
      return status
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) =>
          char.toUpperCase()
        );
  }
};

export const canCustomerCancelOrder = (
  order: CustomerOrder
): boolean => {
  if (order.allocationStatus === "inconsistent") {
    return false;
  }

  if (typeof order.canCancel === "boolean") {
    return order.canCancel;
  }

  // Modern orders require server-confirmed permission.
  if (order.fulfillmentVersion === 1) {
    return false;
  }

  // Compatibility with historical COD orders.
  return (
    order.paymentMethod === "cod" &&
    order.paymentStatus === "cod_pending" &&
    ["placed", "processing"].includes(
      order.orderStatus
    )
  );
};