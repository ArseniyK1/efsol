import { Order } from "../types.js";

class OrdersStore {
  private ordersById: Map<string, Order> = new Map();

  save(order: Order): void {
    this.ordersById.set(order.id, order);
  }

  getById(id: string): Order | undefined {
    return this.ordersById.get(id);
  }

  getAll(): Order[] {
    return Array.from(this.ordersById.values());
  }
}

export const ordersStore = new OrdersStore();
