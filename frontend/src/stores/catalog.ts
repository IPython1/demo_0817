import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { productApi } from '@/api/http';
import type { Product } from '@/types/domain';

export const useCatalogStore = defineStore('catalog', () => {
  const products = ref<Product[]>([]);
  const current = ref<Product | null>(null);
  const loading = ref(false);

  const byId = computed(() => new Map(products.value.map((product) => [product.id, product])));

  async function fetchProducts() {
    loading.value = true;
    try {
      products.value = await productApi.list();
    } finally {
      loading.value = false;
    }
  }

  async function fetchProduct(id: number) {
    loading.value = true;
    try {
      current.value = await productApi.detail(id);
      if (!byId.value.has(id)) {
        products.value = [current.value, ...products.value];
      }
    } finally {
      loading.value = false;
    }
  }

  return {
    products,
    current,
    loading,
    byId,
    fetchProducts,
    fetchProduct,
  };
});
