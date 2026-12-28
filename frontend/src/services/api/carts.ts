import apiClient from "./client";
import type { Cart } from "../../types/cart";

export async function getCart() {
  const response = await apiClient.get<Cart>("/api/cart");
  return response.data;
}

export async function addCartItem(bookId: number, quantity = 1) {
  const response = await apiClient.post<Cart>("/api/cart/items", {
    bookId,
    quantity,
  });
  return response.data;
}

export async function updateCartItem(bookId: number, quantity: number) {
  const response = await apiClient.put<Cart>(`/api/cart/items/${bookId}`, {
    quantity,
  });
  return response.data;
}

export async function removeCartItem(bookId: number) {
  const response = await apiClient.delete<Cart>(`/api/cart/items/${bookId}`);
  return response.data;
}

export async function clearCart() {
  const response = await apiClient.delete<Cart>("/api/cart/clear");
  return response.data;
}
