<template>
  <section>
    <div class="list-header">
      <h2>Заказы</h2>
      <button @click="openModal">Добавить заказ</button>
    </div>
    <div class="orders" v-if="orders.length">
      <OrderCard
        v-for="o in orders"
        :key="o.id"
        :order="o"
        @click="goTo(o.id)"
      />
    </div>
    <div v-else class="muted">Пока нет заказов</div>

    <Modal v-if="show" @close="closeModal">
      <h3>Новый заказ</h3>
      <OrderForm v-model="formModel" @submit="onSubmit" @cancel="closeModal" />
      <div v-if="createdId" class="result">Создан заказ: {{ createdId }}</div>
      <div v-if="error" class="error">{{ error }}</div>
    </Modal>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import Modal from "../components/Modal.vue";
import OrderForm from "../components/OrderForm.vue";
import OrderCard from "../components/OrderCard.vue";

const customerId = ref("");
const items = ref([{ productId: "", qty: 1, price: 0 }]);
const formModel = ref({
  customerId: "",
  items: [{ productId: "", qty: 1, price: 0 }],
});
const createdId = ref("");
const error = ref("");
const show = ref(false);
const orders = ref([]);
const router = useRouter();

function add() {
  items.value.push({ productId: "", qty: 1, price: 0 });
}
function remove(idx) {
  items.value.splice(idx, 1);
}

async function submit() {
  error.value = "";
  createdId.value = "";
  try {
    const res = await fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerId: customerId.value,
        items: items.value,
      }),
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    createdId.value = data.id;
    await loadOrders();
    closeModal();
  } catch (e) {
    error.value = String(e);
  }
}

async function loadOrders() {
  try {
    const res = await fetch("http://localhost:3000/orders");
    orders.value = await res.json();
  } catch (e) {
    console.error(e);
  }
}

function openModal() {
  show.value = true;
}
function closeModal() {
  show.value = false;
  customerId.value = "";
  items.value = [{ productId: "", qty: 1, price: 0 }];
  formModel.value = {
    customerId: "",
    items: [{ productId: "", qty: 1, price: 0 }],
  };
  error.value = "";
  createdId.value = "";
}

onMounted(loadOrders);

function goTo(id) {
  router.push(`/orders/${id}`);
}

async function onSubmit(payload) {
  customerId.value = payload.customerId;
  items.value = payload.items;
  await submit();
}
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
.items {
  display: grid;
  gap: 8px;
}
.item {
  display: grid;
  grid-template-columns: 1fr 100px 120px auto;
  gap: 8px;
  align-items: center;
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
.result {
  margin-top: 12px;
  color: #22c55e;
}
.error {
  margin-top: 12px;
  color: #ef4444;
  white-space: pre-wrap;
}
h2 {
  margin-top: 0;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.orders {
  display: grid;
  gap: 12px;
  text-align: left;
  margin-top: 16px;
}
.muted {
  color: #9ca3af;
  margin-top: 12px;
}

/* Modal and order card styles live in their own components */
</style>
