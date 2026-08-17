<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Back, ShoppingCart } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { useCatalogStore } from '@/stores/catalog';
import { useCartStore } from '@/stores/cart';

const route = useRoute();
const router = useRouter();
const catalog = useCatalogStore();
const cart = useCartStore();

const productId = computed(() => Number(route.params.id));

onMounted(() => {
  catalog.fetchProduct(productId.value).catch(() => ElMessage.error('商品不存在或加载失败'));
});

function addCurrent() {
  if (!catalog.current) return;
  cart.add(catalog.current);
  ElMessage.success('已加入购物车');
}
</script>

<template>
  <el-button :icon="Back" class="back-btn" @click="router.back()">返回</el-button>
  <el-skeleton v-if="catalog.loading" :rows="8" animated />

  <section v-else-if="catalog.current" class="detail-layout">
    <img class="detail-image" :src="catalog.current.imageUrl" :alt="catalog.current.name" />
    <div class="detail-panel">
      <el-tag effect="plain">库存 {{ catalog.current.stock }}</el-tag>
      <h1>{{ catalog.current.name }}</h1>
      <p>{{ catalog.current.description }}</p>
      <strong class="detail-price">¥{{ catalog.current.price.toFixed(2) }}</strong>
      <el-button
        type="primary"
        size="large"
        :icon="ShoppingCart"
        :disabled="catalog.current.stock <= 0"
        @click="addCurrent"
      >
        加入购物车
      </el-button>
    </div>
  </section>

  <el-empty v-else description="商品不存在" />
</template>
