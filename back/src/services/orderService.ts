import { Order, OrderWithSummary, WeeklyAnalytics } from "../types.js";

export const calculateOrderTotal = (order: Order): number => {
  return order.items.reduce((sum, item) => sum + item.qty * item.price, 0);
};

export const toOrderWithSummary = (order: Order): OrderWithSummary => {
  const totalAmount = calculateOrderTotal(order);
  const isBigOrder = totalAmount >= 10000;
  return { ...order, totalAmount, isBigOrder };
};

export const isWithinLastDays = (date: Date, days: number): boolean => {
  const now = new Date();
  const threshold = new Date(now);
  threshold.setDate(now.getDate() - days);
  return date >= threshold && date <= now;
};

export const weeklyAnalytics = (orders: Order[]): WeeklyAnalytics => {
  const last7DaysOrders = orders.filter((o) =>
    isWithinLastDays(o.createdAt, 7)
  );
  const ordersCount = last7DaysOrders.length;
  const totals = last7DaysOrders.map(calculateOrderTotal);
  const totalAmount = totals.reduce((a, b) => a + b, 0);
  const bigOrdersCount = totals.filter((t) => t >= 10000).length;
  const uniqueCustomers = new Set(last7DaysOrders.map((o) => o.customerId))
    .size;
  return { ordersCount, totalAmount, bigOrdersCount, uniqueCustomers };
};
