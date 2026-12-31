import type { Request, Response } from "express";
import { HTTP_STATUS, type HttpStatusCode } from "../constants/index.js";

interface SendResponseOptions {
  statusCode?: HttpStatusCode;
  data?: Record<string, unknown>;
}

const sendResponse = (
  request: Request,
  response: Response,
  { statusCode = HTTP_STATUS.OK, data = {} }: SendResponseOptions = {}
) => {
  return response.status(statusCode).json({
    statusCode,
    ...data,
  });
};

export { sendResponse };
