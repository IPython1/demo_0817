import { defineStore } from 'pinia';
import { ref } from 'vue';
import { paymentApi } from '@/api/http';
import type { Payment } from '@/types/domain';

export const usePaymentStore = defineStore('payments', () => {
  const current = ref<Payment | null>(null);
  const loading = ref(false);

  async function pay(orderId: string) {
    loading.value = true;
    try {
      current.value = await paymentApi.pay(orderId);
      return current.value;
    } finally {
      loading.value = false;
    }
  }

  return {
    current,
    loading,
    pay,
  };
});
