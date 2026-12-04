import type { Request, Response, NextFunction } from "express";
import APIError from "../utils/api-error.js";

const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const error =
    err instanceof APIError
      ? err
      : new APIError({
          statusCode: 500,
          message: "Internal Server Error",
          cause: err,
        });

  // Log complete error internally
  console.error({
    name: err.name,
    message: err.message,
    stack: err.stack,
    path: req.originalUrl,
    method: req.method,
  });

  return res.status(error.statusCode).json({
    success: error.success,
    message: error.message,
    data: error.data,
    errors: error.errors,
  });
};

export default errorMiddleware;
