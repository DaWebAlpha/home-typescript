import { AppError } from "./app.error.js";
import { HTTP_STATUS } from "../constants/index.js";

interface TooManyRequestsOptions {
  message?: string;
  code?: string;
  details?: unknown;
}

class TooManyRequestsError extends AppError {
  constructor({
    message = "Too Many Requests Error",
    code = "TOO_MANY_REQUESTS_ERROR",
    details = null,
  }: TooManyRequestsOptions = {}) {
    super({
      message,
      code,
      statusCode: HTTP_STATUS.TOO_MANY_REQUESTS,
      details,
    });
  }
}

export { TooManyRequestsError };
