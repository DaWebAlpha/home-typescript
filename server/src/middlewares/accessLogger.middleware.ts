import type { Request, Response, NextFunction } from "express";
import { accessLogger } from "../logger/index.js";

const accessLoggerMiddleware = (
  request: Request,
  response: Response,
  next: NextFunction
): void => {
  const startTime = performance.now();

  response.on("finish", () => {
    const durationMs = Number((performance.now() - startTime).toFixed(2));
    const logPayload = {
      method: request.method,
      path: request.originalUrl,
      statusCode: response.statusCode,
      durationMs,
      ip: request.ip,
      userAgent: request.get("user-agent"),
    };

    const message = `${request.method} ${request.originalUrl} ${response.statusCode} - ${durationMs}ms`;

    if (response.statusCode >= 500) {
      accessLogger.error(logPayload, message);
    } else if (response.statusCode >= 400) {
      accessLogger.warn(logPayload, message);
    } else {
      accessLogger.info(logPayload, message);
    }
  });

  next();
};

export { accessLoggerMiddleware };
