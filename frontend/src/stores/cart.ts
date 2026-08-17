import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { CartLine, Product } from '@/types/domain';

export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartLine[]>([]);

  const count = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0));
  const total = computed(() => lines.value.reduce((sum, line) => sum + line.product.price * line.quantity, 0));

  function add(product: Product, quantity = 1) {
    const existing = lines.value.find((line) => line.product.id === product.id);
    const nextQuantity = Math.min(product.stock, (existing?.quantity || 0) + quantity);

    if (existing) {
      existing.quantity = nextQuantity;
      return;
    }

    lines.value.push({ product, quantity: Math.max(1, nextQuantity) });
  }

  function update(productId: number, quantity: number) {
    const line = lines.value.find((item) => item.product.id === productId);
    if (!line) return;
    line.quantity = Math.min(line.product.stock, Math.max(1, quantity));
  }

  function remove(productId: number) {
    lines.value = lines.value.filter((line) => line.product.id !== productId);
  }

  function clear() {
    lines.value = [];
  }

  return {
    lines,
    count,
    total,
    add,
    update,
    remove,
    clear,
  };
});
