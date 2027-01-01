import dotenv from "dotenv";
import { toNumber } from "../utils/toNumber.js";
import { validator } from "../utils/validator.js";
import { stringNormalizer } from "../utils/normalizers.js";

dotenv.config();

const {
    PORT,
    NODE_ENV,
    LOG_DIRECTORY,
    SERVICE,
    MONGO_URI,
} = process.env;

const requiredEnvs = {
    MONGO_URI,
}

for(const [key, value] of Object.entries(requiredEnvs)){
    if(typeof value !== "string" || !value.trim()){
        throw new Error(`Missing .env key: ${value}`);
    }
}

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
    logDirectory: stringNormalizer(LOG_DIRECTORY, "logs"),
    service: stringNormalizer(SERVICE, "hometeacher"),
    mongoUri: MONGO_URI ?? "",
});

export { config };
