<template>
  <section>
    <div class="header">
      <button class="back" @click="goBack">← Назад</button>
      <h2>Информация о заказе</h2>
    </div>

    <form class="form" @submit.prevent="load" v-if="!route.params.id">
      <label class="row">
        <span>Order ID</span>
        <input v-model="orderId" placeholder="вставьте id" />
      </label>
      <div class="actions">
        <button type="submit">Загрузить</button>
      </div>
    </form>

    <div v-if="orderData?.id" class="detail">
      <div class="block">
        <div class="label">ID заказа</div>
        <div class="value mono">{{ orderData.id }}</div>
      </div>
      <div class="block">
        <div class="label">Клиент</div>
        <div class="value">{{ orderData.customerId }}</div>
      </div>
      <div class="block">
        <div class="label">Итоговая сумма</div>
        <div class="value">{{ orderData.totalAmount }}</div>
      </div>
      <div class="block">
        <div class="label">Крупный заказ</div>
        <div class="value">
          <span v-if="orderData.isBigOrder" class="chip">BIG</span>
          <span v-else class="muted">нет</span>
        </div>
      </div>

      <div class="block">
        <div class="label">Товары</div>
        <ul class="itemslist">
          <li v-for="(it, i) in orderData.items" :key="i">
            <span class="mono">{{ it.productId }}</span> — {{ it.qty }} ×
            {{ it.price }}
          </li>
        </ul>
      </div>
    </div>

    <div v-if="error" class="error">{{ error }}</div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const orderId = ref("");
const orderData = ref(null);
const error = ref("");
const route = useRoute();
const router = useRouter();

async function load() {
  error.value = "";
  orderData.value = null;
  try {
    const id = route.params.id ? String(route.params.id) : orderId.value;
    const res = await fetch(
      `http://localhost:3000/orders/${encodeURIComponent(id)}`
    );
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    orderData.value = data;
  } catch (e) {
    error.value = String(e);
  }
}

function goBack() {
  router.back();
}

onMounted(() => {
  if (route.params.id) {
    load();
  }
});

watch(
  () => route.params.id,
  () => {
    if (route.params.id) {
      load();
    }
  }
);
</script>

<style scoped>
.form {
  display: grid;
  gap: 12px;
}
.row {
  display: grid;
  gap: 8px;
  text-align: left;
}
input {
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #e5e7eb;
}
.actions {
  margin-top: 8px;
}
.detail {
  margin-top: 16px;
  display: grid;
  gap: 12px;
  text-align: left;
}
.block {
  padding: 12px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
}
.label {
  font-size: 12px;
  color: #9ca3af;
}
.value {
  font-size: 16px;
  font-weight: 600;
}
.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    "Liberation Mono", "Courier New", monospace;
}
.itemslist {
  margin: 6px 0 0;
  padding-left: 18px;
}
.chip {
  background: #0ea5e9;
  color: #0b1220;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}
.muted {
  color: #9ca3af;
}
.header {
  display: flex;
  align-items: center;
  gap: 12px;
}
.back {
  border: 1px solid #334155;
  background: #0f172a;
  border-radius: 8px;
  padding: 6px 10px;
}
h2 {
  margin-top: 0;
}
</style>
