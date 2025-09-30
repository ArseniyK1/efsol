<template>
  <div class="order" @click="$emit('click')">
    <div class="rowtop">
      <strong>{{ order.id }}</strong>
      <span>Клиент: {{ order.customerId }}</span>
      <span>Сумма: {{ order.totalAmount }}</span>
      <span v-if="order.isBigOrder" class="chip">BIG</span>
    </div>
    <ul class="itemslist">
      <li v-for="(it, i) in order.items" :key="i">
        {{ it.productId }} × {{ it.qty }} по {{ it.price }}
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({ order: { type: Object, required: true, default: () => ({}) } });
defineEmits(["click"]);
</script>

<style scoped>
.order {
  padding: 12px;
  border: 1px solid #334155;
  border-radius: 12px;
  background: #ffffff;
  cursor: pointer;
  color: #111;
}
.rowtop {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}
.itemslist {
  margin: 8px 0 0;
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
</style>
