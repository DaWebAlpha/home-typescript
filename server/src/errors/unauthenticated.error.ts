import { AppError } from "./app.error.js";
import { HTTP_STATUS } from "../constants/index.js";

interface UnauthenticatedOptions {
  message?: string;
  code?: string;
  details?: unknown;
}

class UnauthenticatedError extends AppError {
  constructor({
    message = "Unauthenticated Error",
    code = "UNAUTHENTICATED_ERROR",
    details = null,
  }: UnauthenticatedOptions = {}) {
    super({
      message,
      code,
      statusCode: HTTP_STATUS.UNAUTHENTICATED,
      details,
    });
  }
}

export { UnauthenticatedError };
