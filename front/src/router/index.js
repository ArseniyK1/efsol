import { createMemoryHistory, createRouter } from "vue-router";

import OrdersPage from "../pages/OrdersPage.vue";
import OrdersInfo from "../pages/OrdersInfo.vue";
import AnalyticsPage from "../pages/AnalyticsPage.vue";

const routes = [
  { path: "/", component: OrdersPage },
  { path: "/orders-info", component: OrdersInfo },
  { path: "/orders/:id", component: OrdersInfo },
  { path: "/analytics", component: AnalyticsPage },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;
