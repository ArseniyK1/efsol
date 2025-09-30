import { db } from "../db.js";
import { Order, OrderItem } from "../types.js";

const insertOrderStmt = db.prepare(
  "INSERT INTO orders (id, customerId, createdAt) VALUES (?, ?, ?)"
);
const insertItemStmt = db.prepare(
  "INSERT INTO order_items (orderId, productId, qty, price) VALUES (?, ?, ?, ?)"
);
const getOrderStmt = db.prepare(
  "SELECT id, customerId, createdAt FROM orders WHERE id = ?"
);
const getItemsStmt = db.prepare(
  "SELECT productId, qty, price FROM order_items WHERE orderId = ? ORDER BY id ASC"
);

export function saveOrder(order: Order): void {
  const tx = db.transaction((o: Order) => {
    insertOrderStmt.run(o.id, o.customerId, o.createdAt.getTime());
    for (const it of o.items) {
      insertItemStmt.run(o.id, it.productId, it.qty, it.price);
    }
  });
  tx(order);
}

export function getOrderById(id: string): Order | undefined {
  const row = getOrderStmt.get(id) as
    | { id: string; customerId: string; createdAt: number }
    | undefined;
  if (!row) return undefined;
  const items = getItemsStmt.all(id) as OrderItem[];
  return {
    id: row.id,
    customerId: row.customerId,
    items,
    createdAt: new Date(row.createdAt),
  };
}

export function getAllOrders(): Order[] {
  try {
    const rows = db
      .prepare(
        "SELECT id, customerId, createdAt FROM orders ORDER BY createdAt DESC"
      )
      .all() as { id: string; customerId: string; createdAt: number }[];
    const orders = rows.map((r) => {
      const items = getItemsStmt.all(r.id) as OrderItem[];
      return {
        id: r.id,
        customerId: r.customerId,
        items,
        createdAt: new Date(r.createdAt),
      };
    });
    return orders;
  } catch (e) {
    console.error(e);
    throw e;
  }
}

export function getWeeklyAnalytics(): {
  ordersCount: number;
  totalAmount: number;
  bigOrdersCount: number;
  uniqueCustomers: number;
} {
  try {
    const now = Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;

    const ordersCountRow = db
      .prepare(
        "SELECT COUNT(*) AS c FROM orders WHERE createdAt BETWEEN ? AND ?"
      )
      .get(sevenDaysAgo, now) as { c: number };
    const ordersCount = ordersCountRow.c;

    const totalAmountRow = db
      .prepare(
        `SELECT COALESCE(SUM(qty * price), 0) AS s
       FROM order_items
       WHERE orderId IN (SELECT id FROM orders WHERE createdAt BETWEEN ? AND ?)`
      )
      .get(sevenDaysAgo, now) as { s: number };
    const totalAmount = totalAmountRow.s;

    const bigOrdersCountRow = db
      .prepare(
        `SELECT COUNT(*) AS c
       FROM (
         SELECT oi.orderId, SUM(oi.qty * oi.price) AS total
         FROM order_items oi
         JOIN orders o ON o.id = oi.orderId
         WHERE o.createdAt BETWEEN ? AND ?
         GROUP BY oi.orderId
         HAVING total >= 10000
       )`
      )
      .get(sevenDaysAgo, now) as { c: number };
    const bigOrdersCount = bigOrdersCountRow.c;

    const uniqueCustomersRow = db
      .prepare(
        `SELECT COUNT(DISTINCT customerId) AS c
       FROM orders
       WHERE createdAt BETWEEN ? AND ?`
      )
      .get(sevenDaysAgo, now) as { c: number };
    const uniqueCustomers = uniqueCustomersRow.c;

    return { ordersCount, totalAmount, bigOrdersCount, uniqueCustomers };
  } catch (e) {
    console.error(e);
    throw e;
  }
}
