import { HTTP_STATUS, type HttpStatusCode } from "../constants/index.js";

type ErrorDetails = Record<string, unknown> | unknown | null;

interface ErrorOptions {
  message?: string;
  code?: string;
  statusCode?: HttpStatusCode;
  details?: ErrorDetails;
}

class AppError extends Error {
  public readonly code: string;
  public readonly statusCode: HttpStatusCode;
  public readonly details: ErrorDetails;
  public readonly isOperational: boolean;

  constructor({
    message = "Internal Server Error",
    code = "INTERNAL_SERVER_ERROR",
    statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    details = null,
  }: ErrorOptions = {}) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
    this.name = this.constructor.name;
    this.details = details;
    this.isOperational = true;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { AppError, type ErrorOptions, type ErrorDetails };
