export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";
export type PaymentStatus =
  | "Pending"
  | "Paid"
  | "Failed"
  | "Refunded"
  | "RefundPending";

export interface OrderItem {
  bookId: number;
  bookTitle: string;
  authorName: string;
  coverImageUrl: string | null;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export interface Order {
  id: number;
  orderDate: string;
  orderTotal: number;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  recipientName: string;
  phoneNumber: string;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  items: OrderItem[];
}

export interface ShippingDetails {
  recipientName: string;
  phoneNumber: string;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface CheckoutSession {
  url: string;
}
