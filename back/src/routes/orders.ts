import { Router, Request, Response } from "express";
import { saveOrder, getOrderById, getAllOrders } from "../repo/ordersRepo.js";
import { validateCreateOrder } from "../middleware/validation.js";
import { toOrderWithSummary } from "../services/orderService.js";
import { Order } from "../types.js";
import { randomUUID } from "node:crypto";

const router = Router();

router.get("/orders", (req: Request, res: Response) => {
  const orders = getAllOrders().map((o) => toOrderWithSummary(o));
  return res.json(
    orders.map((o) => ({
      id: o.id,
      customerId: o.customerId,
      items: o.items,
      totalAmount: o.totalAmount,
      isBigOrder: o.isBigOrder,
      createdAt: o.createdAt,
    }))
  );
});

router.post("/orders", validateCreateOrder, (req: Request, res: Response) => {
  const { customerId, items } = (req as any).validatedBody as {
    customerId: string;
    items: { productId: string; qty: number; price: number }[];
  };
  const id = randomUUID();
  const order: Order = { id, customerId, items, createdAt: new Date() };
  saveOrder(order);
  const summary = toOrderWithSummary(order);
  return res.status(201).json({ id: summary.id });
});

router.get("/orders/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const existing = getOrderById(id);
  if (!existing) return res.status(404).json({ error: "Order not found" });
  const summary = toOrderWithSummary(existing);
  return res.json({
    id: summary.id,
    customerId: summary.customerId,
    items: summary.items,
    totalAmount: summary.totalAmount,
    isBigOrder: summary.isBigOrder,
    createdAt: summary.createdAt,
  });
});

export default router;
