import { AppError } from "./app.error.js";
import { HTTP_STATUS } from "../constants/index.js";

interface NotFoundOptions {
  message?: string;
  code?: string;
  details?: unknown;
}

class NotFoundError extends AppError {
  constructor({
    message = "Not Found Error",
    code = "NOT_FOUND_ERROR",
    details = null,
  }: NotFoundOptions = {}) {
    super({
      message,
      code,
      statusCode: HTTP_STATUS.NOT_FOUND,
      details,
    });
  }
}

export { NotFoundError };
