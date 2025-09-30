<template>
  <header class="header">
    <div class="container">
      <h1 class="title">Управление заказами</h1>
      <nav class="nav">
        <RouterLink class="nav-link" to="/">Заказы</RouterLink>
        <RouterLink class="nav-link" to="/orders-info"
          >Информация о заказе</RouterLink
        >
        <RouterLink class="nav-link" to="/analytics">Аналитика</RouterLink>
      </nav>
    </div>
  </header>
  <main class="main">
    <RouterView />
  </main>
</template>

<script setup>
import { RouterLink, RouterView } from "vue-router";
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: #0b1220;
  border-bottom: 1px solid #0c4a6e;
}
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 24px;
}
.title {
  text-align: center;
  font-size: 24px;
  font-weight: 600;
}
.nav {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 8px;
}
.nav-link {
  padding: 6px 10px;
  border-radius: 8px;
}
.nav-link.router-link-active {
  background: #1f2937;
}
.main {
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px;
}
</style>
