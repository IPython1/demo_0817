<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, RouterView } from 'vue-router';
import { Goods, ShoppingCart } from '@element-plus/icons-vue';
import { useCartStore } from '@/stores/cart';

const cart = useCartStore();
const cartLabel = computed(() => `购物车 ${cart.count}`);
</script>

<template>
  <el-config-provider>
    <div class="app-shell">
      <header class="topbar">
        <RouterLink class="brand" to="/products">
          <el-icon><Goods /></el-icon>
          <span>交易商城</span>
        </RouterLink>
        <nav class="topnav">
          <RouterLink to="/products">商品</RouterLink>
          <RouterLink to="/cart">
            <el-badge :value="cart.count" :hidden="cart.count === 0">
              <el-button :icon="ShoppingCart" circle aria-label="购物车" />
            </el-badge>
            <span class="cart-text">{{ cartLabel }}</span>
          </RouterLink>
        </nav>
      </header>
      <main class="main">
        <RouterView />
      </main>
    </div>
  </el-config-provider>
</template>
