import { NextFunction, Request, Response } from "express";
import { z } from "zod";

const orderItemSchema = z.object({
  productId: z.string().min(1),
  qty: z.number().int().positive(),
  price: z.number().nonnegative(),
});

export const createOrderSchema = z.object({
  customerId: z.string().min(1),
  items: z
    .array(orderItemSchema)
    .min(1, "Order must contain at least one item"),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export const validateCreateOrder = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const parseResult = createOrderSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ error: parseResult.error.flatten() });
  }
  (req as any).validatedBody = parseResult.data;
  next();
};
