import { defineStore } from 'pinia';
import { ref } from 'vue';
import { orderApi } from '@/api/http';
import type { CreateOrderPayload, Order } from '@/types/domain';

export const useOrderStore = defineStore('orders', () => {
  const current = ref<Order | null>(null);
  const loading = ref(false);

  async function create(payload: CreateOrderPayload) {
    loading.value = true;
    try {
      current.value = await orderApi.create(payload);
      return current.value;
    } finally {
      loading.value = false;
    }
  }

  async function fetch(id: string) {
    loading.value = true;
    try {
      current.value = await orderApi.detail(id);
      return current.value;
    } finally {
      loading.value = false;
    }
  }

  return {
    current,
    loading,
    create,
    fetch,
  };
});
