import type { Request, Response, NextFunction } from "express";
import { sendResponse } from "../utils/index.js";
import { HTTP_STATUS } from "../constants/index.js";
import { systemLogger } from "../logger/pino.logger.js";

const notFoundMiddleware = (
  request: Request,
  response: Response,
  _next: NextFunction
) => {
  const path = request.originalUrl;
  const method = request.method;
  const statusCode = HTTP_STATUS.NOT_FOUND;
  const message = `The requested resource '${path}' could not be found on the server`;
  const code = "404_NOT_FOUND_ERROR";

    systemLogger.warn(
        {
            statusCode,
            code,
            path,
            method
        },
          message,
    )
    return sendResponse(request, response, {
      statusCode,
      data: {
        success: false,
        title: code,
        message,
        code,
        path,
        method,
      },
    });
};

export { notFoundMiddleware };
