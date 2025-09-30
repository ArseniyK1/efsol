import { NextFunction, Request, Response } from "express";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const start = Date.now();
  const { method, originalUrl } = req;
  res.on("finish", () => {
    const durationMs = Date.now() - start;
    // eslint-disable-next-line no-console
    console.log(`${method} ${originalUrl} ${res.statusCode} - ${durationMs}ms`);
  });
  next();
};
