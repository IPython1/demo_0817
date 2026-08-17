export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'PENDING_PAYMENT' | 'PAID' | 'CANCELLED';
export type PaymentStatus = 'SUCCESS' | 'FAILED';

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  productImageUrl: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface Payment {
  id: string;
  channel: string;
  amount: number;
  status: PaymentStatus;
  transactionNo: string;
  paidAt: string;
  createdAt: string;
}

export interface Order {
  id: string;
  status: OrderStatus;
  totalAmount: number;
  buyerName: string;
  buyerPhone: string;
  buyerAddress: string;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
  payments: Payment[];
}

export interface CreateOrderPayload {
  buyerName: string;
  buyerPhone: string;
  buyerAddress: string;
  items: Array<{
    productId: number;
    quantity: number;
  }>;
}
