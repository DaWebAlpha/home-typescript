import { AppError } from "./app.error.js";
import { HTTP_STATUS } from "../constants/index.js";

interface ConflictOptions {
  message?: string;
  code?: string;
  details?: unknown;
}

class ConflictError extends AppError {
  constructor({
    message = "Conflict Error",
    code = "CONFLICT_ERROR",
    details = null,
  }: ConflictOptions = {}) {
    super({
      message,
      code,
      statusCode: HTTP_STATUS.CONFLICT,
      details,
    });
  }
}

export { ConflictError };
