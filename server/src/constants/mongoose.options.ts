import type { ConnectOptions } from "mongoose";
import { config } from "../config/index.js";

const mongooseOptions: Readonly<ConnectOptions> = Object.freeze({
  minPoolSize: 5,
  maxPoolSize: 50,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  connectTimeoutMS: 10000,
  autoIndex: !config.isProduction,
});

export { mongooseOptions };
