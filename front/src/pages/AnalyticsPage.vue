<template>
  <section>
    <h2>Аналитика за 7 дней</h2>
    <div class="grid">
      <div class="card">
        <div class="label">Количество заказов</div>
        <div class="value">{{ data?.ordersCount ?? "-" }}</div>
      </div>
      <div class="card">
        <div class="label">Сумма заказов</div>
        <div class="value">{{ data?.totalAmount ?? "-" }}</div>
      </div>
      <div class="card">
        <div class="label">Крупные заказы</div>
        <div class="value">{{ data?.bigOrdersCount ?? "-" }}</div>
      </div>
      <div class="card">
        <div class="label">Уникальные клиенты</div>
        <div class="value">{{ data?.uniqueCustomers ?? "-" }}</div>
      </div>
    </div>
  </section>
  <section class="actions">
    <button @click="load">Обновить</button>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";

const data = ref(null);

async function load() {
  try {
    const res = await fetch("http://localhost:3000/analytics/weekly");
    data.value = await res.json();
  } catch (e) {
    console.error(e);
  }
}

onMounted(() => load());
</script>

<style scoped>
h2 {
  margin: 0 0 16px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.card {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #111827;
}
.label {
  font-size: 12px;
  color: #9ca3af;
}
.value {
  font-size: 20px;
  font-weight: 600;
}
.actions {
  margin-top: 16px;
}
</style>
