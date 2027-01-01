import type { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/index.js";
import { sendResponse } from "../utils/index.js";
import { HTTP_STATUS, type HttpStatusCode } from "../constants/index.js";
import { config } from "../config/index.js";
import { systemLogger } from "../logger/index.js";

const handleErrorMiddleware = (
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction
) => {
  if (response.headersSent) {
    return next(error);
  }

  const isOperational = error instanceof AppError && error.isOperational;

  const statusCode: HttpStatusCode = isOperational
    ? error.statusCode
    : HTTP_STATUS.INTERNAL_SERVER_ERROR;

  const code = isOperational
    ? error.code || "INTERNAL_SERVER_ERROR"
    : "INTERNAL_SERVER_ERROR";

  const message = isOperational ? error.message : "Something went wrong";

  const details =
    isOperational && error.details !== null && error.details !== undefined
      ? error.details
      : undefined;

  const logPayload = {
    err: error,
    code,
    statusCode,
    path: request.originalUrl,
    method: request.method,
    ...(details !== undefined && { details }),
  };

  if (isOperational && statusCode < 500) {
    systemLogger.warn(logPayload, message);
  } else {
    systemLogger.error(logPayload, error instanceof Error ? error.message : message);
  }

  return sendResponse(request, response, {
    statusCode,
    data: {
      success: false,
      message,
      code,
      ...(details !== undefined && { details }),
      ...(config.isDevelopment && error instanceof Error && { stack: error.stack }),
    },
  });
};

export { handleErrorMiddleware };
