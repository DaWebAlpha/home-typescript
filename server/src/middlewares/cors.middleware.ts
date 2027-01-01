import type { Request, Response, NextFunction } from "express";
import { config } from "../config/index.js";

const allowedOrigins = config.allowedOrigins || [];

const cors = (request: Request, response: Response, next: NextFunction) => {
  const origin = request.headers.origin;

  if (origin && allowedOrigins.includes(origin)) {
    response.setHeader("Access-Control-Allow-Origin", origin);
    response.setHeader("Access-Control-Allow-Credentials", "true");
  } else {
    response.setHeader("Access-Control-Allow-Origin", "null");
  }

  response.setHeader(
    "Access-Control-Allow-Methods",
    "POST, GET, PATCH, DELETE, PUT, OPTIONS"
  );
  response.setHeader(
    "Access-Control-Allow-Headers",
    "X-Requested-With, X-HTTP-Method-Override, Content-Type, Accept, Authorization"
  );

  if (request.method === "OPTIONS") {
    return response.sendStatus(204);
  }

  next();
};

export { cors };
