import dotenv from "dotenv";
import { toNumber, validator } from "../utils/index.js";

dotenv.config();

const {
    PORT,
    NODE_ENV,
} = process.env;

const nodeEnv = validator(
    NODE_ENV,
    ["development", "test", "production"],
    "development",
    "NODE_ENV"
);

const config = Object.freeze({
    port: toNumber(PORT, 5400),
    nodeEnv,
    isDevelopment: nodeEnv === "development",
    isProduction: nodeEnv === "production",
    isTest: nodeEnv === "test",
});

export { config };
