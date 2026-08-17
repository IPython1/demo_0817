<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { CreditCard, Refresh } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { useOrderStore } from '@/stores/orders';
import { usePaymentStore } from '@/stores/payments';

const route = useRoute();
const orders = useOrderStore();
const payments = usePaymentStore();
const orderId = computed(() => String(route.params.id));
const isPaid = computed(() => orders.current?.status === 'PAID');

onMounted(() => {
  orders.fetch(orderId.value).catch(() => ElMessage.error('订单加载失败'));
});

async function pay() {
  try {
    await payments.pay(orderId.value);
    await orders.fetch(orderId.value);
    ElMessage.success('支付成功');
  } catch {
    ElMessage.error('支付失败或订单已支付');
  }
}
</script>

<template>
  <section class="page-head">
    <div>
      <p class="eyebrow">Order</p>
      <h1>订单详情</h1>
    </div>
    <el-button :icon="Refresh" :loading="orders.loading" @click="orders.fetch(orderId)">刷新</el-button>
  </section>

  <el-skeleton v-if="orders.loading && !orders.current" :rows="8" animated />
  <el-empty v-else-if="!orders.current" description="订单不存在" />

  <section v-else class="order-layout">
    <div class="order-main">
      <div class="order-title">
        <div>
          <span class="muted">订单号</span>
          <h2>{{ orders.current.id }}</h2>
        </div>
        <el-tag :type="isPaid ? 'success' : 'warning'">
          {{ isPaid ? '已支付' : '待支付' }}
        </el-tag>
      </div>

      <article v-for="item in orders.current.items" :key="item.id" class="cart-line">
        <img :src="item.productImageUrl" :alt="item.productName" />
        <div>
          <h2>{{ item.productName }}</h2>
          <p>¥{{ item.unitPrice.toFixed(2) }} x {{ item.quantity }}</p>
        </div>
        <strong>¥{{ item.subtotal.toFixed(2) }}</strong>
      </article>
    </div>

    <aside class="checkout-panel">
      <div class="info-row">
        <span>收货人</span>
        <strong>{{ orders.current.buyerName }}</strong>
      </div>
      <div class="info-row">
        <span>手机号</span>
        <strong>{{ orders.current.buyerPhone }}</strong>
      </div>
      <div class="info-row align-start">
        <span>地址</span>
        <strong>{{ orders.current.buyerAddress }}</strong>
      </div>
      <div class="checkout-summary">
        <span>应付</span>
        <strong>¥{{ orders.current.totalAmount.toFixed(2) }}</strong>
      </div>
      <el-button
        type="primary"
        size="large"
        :icon="CreditCard"
        :disabled="isPaid"
        :loading="payments.loading"
        @click="pay"
      >
        {{ isPaid ? '支付完成' : '立即支付' }}
      </el-button>

      <div v-if="orders.current.payments.length" class="payment-list">
        <p v-for="payment in orders.current.payments" :key="payment.id">
          {{ payment.channel }} · {{ payment.transactionNo }}
        </p>
      </div>
    </aside>
  </section>
</template>
