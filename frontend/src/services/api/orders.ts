import type {
  CheckoutSession,
  Order,
  ShippingDetails,
} from "../../types/order";
import apiClient from "./client";

export async function createOrder(info: ShippingDetails) {
  const response = await apiClient.post<Order>("/api/orders", info);
  return response.data;
}

export async function startCheckout(orderId: number) {
  const response = await apiClient.post<CheckoutSession>(
    `/api/orders/${orderId}/checkout`,
  );
  return response.data;
}

export async function getOrder(orderId: number) {
  const response = await apiClient.get<Order>(`/api/orders/${orderId}`);
  return response.data;
}

export async function getOrders() {
  const response = await apiClient.get<Order[]>("/api/orders");
  return response.data;
}

export async function cancelOrder(orderId: number) {
  const response = await apiClient.post<Order>(`/api/orders/${orderId}/cancel`);
  return response.data;
}
