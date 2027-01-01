import mongoose from "mongoose";
import { config } from "../config/index.js";
import { systemLogger } from "../logger/index.js";
import { mongooseOptions } from "../constants/index.js";

const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(config.mongoUri, mongooseOptions);
  } catch (error) {
    systemLogger.error({ err: error }, "Database connection error");
    throw error;
  }
};

const disconnectDatabase = async (): Promise<void> => {
  await mongoose.disconnect();
};

mongoose.connection.on("connected", () => {
  systemLogger.info("Database has been connected");
});

mongoose.connection.on("disconnected", () => {
  systemLogger.warn("Database has been disconnected");
});

mongoose.connection.on("error", (error: unknown) => {
  systemLogger.error({ err: error }, "Database connection error");
});

export { connectDatabase, disconnectDatabase };
