import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, type ReactNode } from "react";
import type { Cart, CartItem } from "../types/cart";
import { useAuth } from "./AuthContext";
import {
  addCartItem,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../services/api/carts";

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isLoading: boolean;
  isUpdating: boolean;
  addToCart: (bookId: number) => Promise<Cart>;
  updateQuantity: (bookId: number, quantity: number) => void;
  removeItem: (bookId: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  // Only fetch the cart if the user is authenticated
  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
    enabled: isAuthenticated,
  });

  // Every cart call returns the updated cart, save it to the query cache on success to avoid refetching the cart after every mutation
  const saveCart = (cart: Cart) => queryClient.setQueryData(["cart"], cart);

  const addMutation = useMutation({
    mutationFn: (bookId: number) => addCartItem(bookId, 1),
    onSuccess: saveCart,
  });
  const updateMutation = useMutation({
    mutationFn: ({ bookId, quantity }: { bookId: number; quantity: number }) =>
      updateCartItem(bookId, quantity),
    onSuccess: saveCart,
  });
  const removeMutation = useMutation({
    mutationFn: removeCartItem,
    onSuccess: saveCart,
  });
  const clearMutation = useMutation({
    mutationFn: clearCart,
    onSuccess: saveCart,
  });

  const items = cartQuery.data?.items ?? [];

  const value: CartContextValue = {
    items,
    count: cartQuery.data?.totalQuantity ?? 0,
    subtotal: cartQuery.data?.totalPrice ?? 0,
    isLoading: isAuthenticated && cartQuery.isLoading,
    isUpdating:
      addMutation.isPending ||
      updateMutation.isPending ||
      removeMutation.isPending ||
      clearMutation.isPending,
    addToCart: (bookId) => addMutation.mutateAsync(bookId),
    updateQuantity: (bookId, quantity) =>
      updateMutation.mutate({ bookId, quantity }),
    removeItem: (bookId) => removeMutation.mutate(bookId),
    clear: () => clearMutation.mutate(),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
