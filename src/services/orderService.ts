
import api from "@/lib/api";

export interface OrderItem {
  productId: string;
  name: string;
  slug: string;
  image?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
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
