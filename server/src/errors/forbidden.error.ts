import { AppError } from "./app.error.js";
import { HTTP_STATUS } from "../constants/index.js";

interface ForbiddenOptions {
  message?: string;
  code?: string;
  details?: unknown;
}

class ForbiddenError extends AppError {
  constructor({
    message = "Forbidden Error",
    code = "FORBIDDEN_ERROR",
    details = null,
  }: ForbiddenOptions = {}) {
    super({
      message,
      code,
      statusCode: HTTP_STATUS.FORBIDDEN,
      details,
    });
  }
}

export { ForbiddenError };
