import type { NextFunction, Request, Response } from "express";
import { AppError } from "./errors.js";

export type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;

export function asyncRoute(handler: AsyncHandler) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res, next).catch(next);
  };
}

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      error: error.code,
      message: error.message,
      meta: error.meta ?? {}
    });
    return;
  }

  res.status(500).json({ error: "INTERNAL_SERVER_ERROR" });
}
