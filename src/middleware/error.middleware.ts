import type { NextFunction, Request, Response } from "express"
import { AppError } from "../utils/AppError.js"

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error.name === "ValidationError") {
    res.status(400).json({
      message: error.message,
      statusCode: 400,
    })
    return
  }

  const statusCode = error instanceof AppError ? error.statusCode : 500

  res.status(statusCode).json({
    message: error.message,
    statusCode,
  })
}
