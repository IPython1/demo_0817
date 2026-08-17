import axios from 'axios';
import type { CreateOrderPayload, Order, Payment, Product } from '@/types/domain';

interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
});

http.interceptors.response.use((response) => response.data.data);

export const productApi = {
  list: () => http.get<unknown, Product[]>('/products'),
  detail: (id: number) => http.get<unknown, Product>(`/products/${id}`),
};

export const orderApi = {
  create: (payload: CreateOrderPayload) => http.post<unknown, Order>('/orders', payload),
  detail: (id: string) => http.get<unknown, Order>(`/orders/${id}`),
};

export const paymentApi = {
  pay: (orderId: string, channel = 'MOCK_CARD') =>
    http.post<unknown, Payment>('/payments', { orderId, channel }),
};

export type { ApiEnvelope };
