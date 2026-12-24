export interface CartItem {
  bookId: number;
  bookTitle: string;
  authorName: string;
  coverImageUrl: string | null;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
}
