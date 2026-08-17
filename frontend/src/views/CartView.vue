<script setup lang="ts">
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import { Delete, ShoppingBag } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { useCartStore } from '@/stores/cart';
import { useOrderStore } from '@/stores/orders';

const router = useRouter();
const cart = useCartStore();
const orders = useOrderStore();

const buyer = reactive({
  buyerName: '演示用户',
  buyerPhone: '13800000000',
  buyerAddress: '上海市浦东新区交易路 88 号',
});

async function checkout() {
  if (cart.lines.length === 0) {
    ElMessage.warning('购物车为空');
    return;
  }

  try {
    const order = await orders.create({
      ...buyer,
      items: cart.lines.map((line) => ({
        productId: line.product.id,
        quantity: line.quantity,
      })),
    });
    cart.clear();
    ElMessage.success('订单已创建');
    router.push(`/orders/${order.id}`);
  } catch {
    ElMessage.error('下单失败，请检查库存');
  }
}
</script>

<template>
  <section class="page-head">
    <div>
      <p class="eyebrow">Checkout</p>
      <h1>购物车结算</h1>
    </div>
    <strong class="total-price">¥{{ cart.total.toFixed(2) }}</strong>
  </section>

  <el-empty v-if="cart.lines.length === 0" description="购物车为空">
    <el-button type="primary" @click="router.push('/products')">去选购</el-button>
  </el-empty>

  <section v-else class="checkout-grid">
    <div class="cart-list">
      <article v-for="line in cart.lines" :key="line.product.id" class="cart-line">
        <img :src="line.product.imageUrl" :alt="line.product.name" />
        <div>
          <h2>{{ line.product.name }}</h2>
          <p>¥{{ line.product.price.toFixed(2) }}</p>
        </div>
        <el-input-number
          :model-value="line.quantity"
          :min="1"
          :max="line.product.stock"
          @update:model-value="(value: number | undefined) => cart.update(line.product.id, value || 1)"
        />
        <el-button :icon="Delete" circle aria-label="删除" @click="cart.remove(line.product.id)" />
      </article>
    </div>

    <aside class="checkout-panel">
      <el-form label-position="top">
        <el-form-item label="收货人">
          <el-input v-model="buyer.buyerName" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="buyer.buyerPhone" />
        </el-form-item>
        <el-form-item label="收货地址">
          <el-input v-model="buyer.buyerAddress" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <div class="checkout-summary">
        <span>合计</span>
        <strong>¥{{ cart.total.toFixed(2) }}</strong>
      </div>
      <el-button type="primary" size="large" :icon="ShoppingBag" :loading="orders.loading" @click="checkout">
        提交订单
      </el-button>
    </aside>
  </section>
</template>
