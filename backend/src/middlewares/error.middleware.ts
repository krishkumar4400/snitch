import { type NextFunction, type Request, type Response } from "express";
import ApiError from "../utils/api-error.js";

const errorMiddleware = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;

  const message =
    err instanceof ApiError ? err.message : "Internal Server Error";

  const errors = err instanceof ApiError ? err.errors : [];

  if (!(err instanceof ApiError)) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors,
    statusCode,
  });
};

export default errorMiddleware;
