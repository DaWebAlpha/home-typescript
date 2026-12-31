import { AppError } from "./app.error.js";
import { HTTP_STATUS } from "../constants/index.js";

interface BadRequestOptions {
  message?: string;
  code?: string;
  details?: unknown;
}

class BadRequestError extends AppError {
  constructor({
    message = "Bad Request Error",
    code = "BAD_REQUEST_ERROR",
    details = null,
  }: BadRequestOptions = {}) {
    super({
      message,
      statusCode: HTTP_STATUS.BAD_REQUEST,
      code,
      details,
    });
  }
}

export { BadRequestError };
