<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ShoppingCart, View } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { useCatalogStore } from '@/stores/catalog';
import { useCartStore } from '@/stores/cart';

const catalog = useCatalogStore();
const cart = useCartStore();
const router = useRouter();

onMounted(() => {
  if (catalog.products.length === 0) {
    catalog.fetchProducts().catch(() => ElMessage.error('商品加载失败'));
  }
});

function addToCart(productId: number) {
  const product = catalog.byId.get(productId);
  if (!product) return;
  cart.add(product);
  ElMessage.success('已加入购物车');
}
</script>

<template>
  <section class="page-head">
    <div>
      <p class="eyebrow">Product Catalog</p>
      <h1>商品选购</h1>
    </div>
    <el-button type="primary" :icon="ShoppingCart" @click="router.push('/cart')">结算</el-button>
  </section>

  <el-skeleton v-if="catalog.loading" :rows="6" animated />
  <el-empty v-else-if="catalog.products.length === 0" description="暂无商品" />

  <section v-else class="product-grid">
    <article v-for="product in catalog.products" :key="product.id" class="product-card">
      <img class="product-image" :src="product.imageUrl" :alt="product.name" />
      <div class="product-body">
        <div class="product-title-row">
          <h2>{{ product.name }}</h2>
          <el-tag :type="product.stock > 0 ? 'success' : 'danger'" effect="plain">
            库存 {{ product.stock }}
          </el-tag>
        </div>
        <p>{{ product.description }}</p>
        <div class="product-actions">
          <strong>¥{{ product.price.toFixed(2) }}</strong>
          <div>
            <el-button :icon="View" @click="router.push(`/products/${product.id}`)">查看</el-button>
            <el-button
              type="primary"
              :icon="ShoppingCart"
              :disabled="product.stock <= 0"
              @click="addToCart(product.id)"
            >
              加购
            </el-button>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>
