import { Router, Request, Response } from "express";
import { getWeeklyAnalytics } from "../repo/ordersRepo.js";

const router = Router();

router.get("/analytics/weekly", (req: Request, res: Response) => {
  const stats = getWeeklyAnalytics();
  return res.json(stats);
});

export default router;
