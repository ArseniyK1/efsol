<template>
  <form class="form" @submit.prevent="$emit('submit', { customerId, items })">
    <label class="row">
      <span>Customer ID</span>
      <input v-model="customerId" placeholder="c1" />
    </label>
    <div class="row">
      <span>Товары</span>
      <div class="items">
        <div class="item" v-for="(el, idx) in items" :key="idx">
          <input v-model="el.productId" placeholder="productId" />
          <input
            v-model.number="el.qty"
            type="number"
            min="1"
            placeholder="qty"
          />
          <input
            v-model.number="el.price"
            type="number"
            min="0"
            step="0.01"
            placeholder="price"
          />
          <button type="button" @click="remove(idx)">Удалить</button>
        </div>
        <button type="button" @click="add">Добавить товар</button>
      </div>
    </div>
    <div class="actions">
      <button type="submit">Создать</button>
      <button type="button" @click="$emit('cancel')">Отмена</button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({
      customerId: "",
      items: [{ productId: "", qty: 1, price: 0 }],
    }),
  },
});
const emit = defineEmits(["update:modelValue", "submit", "cancel"]);

const customerId = ref(props.modelValue.customerId || "");
const items = ref(
  props.modelValue.items?.length
    ? [...props.modelValue.items]
    : [{ productId: "", qty: 1, price: 0 }]
);

watch([customerId, items], () => {
  emit("update:modelValue", {
    customerId: customerId.value,
    items: items.value,
  });
});

function add() {
  items.value.push({ productId: "", qty: 1, price: 0 });
}
function remove(idx) {
  items.value.splice(idx, 1);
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
  display: flex;
  gap: 8px;
}
</style>
