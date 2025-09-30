export type OrderItem = {
  productId: string;
  qty: number;
  price: number;
};

export type Order = {
  id: string;
  customerId: string;
  items: OrderItem[];
  createdAt: Date;
};

export type OrderWithSummary = Order & {
  totalAmount: number;
  isBigOrder: boolean;
};

export type WeeklyAnalytics = {
  ordersCount: number;
  totalAmount: number;
  bigOrdersCount: number;
  uniqueCustomers: number;
};
