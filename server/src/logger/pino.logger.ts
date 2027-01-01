import pino, {
  type LevelWithSilent,
  type Logger,
  type LoggerOptions,
  type TransportTargetOptions,
} from "pino";
import fs from "node:fs";
import path from "node:path";
import { config } from "../config/index.js";
import { SENSITIVE_FIELDS } from "../constants/index.js";

interface TargetTransportOptions {
  minLevel?: LevelWithSilent;
  fileLocation: string;
  frequency?: "daily" | "hourly";
  fileSize?: string;
  retentionCount?: number;
}

const isDevelopment = config.isDevelopment;
const isTest = config.nodeEnv === "test";
const logLevel: LevelWithSilent = isTest
  ? "silent"
  : isDevelopment
    ? "debug"
    : "info";

const logDirectory = path.resolve(config.logDirectory);

if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory, { recursive: true });
}

const buildTargetTransport = ({
  minLevel = "info",
  fileLocation,
  frequency = "daily",
  fileSize = "10m",
  retentionCount = 14,
}: TargetTransportOptions): TransportTargetOptions => ({
  target: "pino-roll",
  level: minLevel,
  options: {
    file: path.join(logDirectory, fileLocation),
    extension: ".json",
    frequency,
    size: fileSize,
    mkdir: true,
    dateFormat: "yyyy-MM-dd",
    limit: {
      count: retentionCount,
    },
    sync: false,
  },
});

const terminalTargets: TransportTargetOptions[] = isDevelopment
  ? [
      {
        target: "pino-pretty",
        options: {
          colorize: true,
          ignore: "pid,hostname",
          translateTime: "SYS:yyyy-mm-dd HH:MM:ss",
        },
      },
    ]
  : [];

const createTransport = (targets: TransportTargetOptions[]) =>
  isTest ? undefined : pino.transport({ targets });

const systemTransport = createTransport([
  buildTargetTransport({
    fileLocation: "system/app-info",
    frequency: "daily",
    fileSize: "20m",
    minLevel: "info",
    retentionCount: 180,
  }),
  buildTargetTransport({
    fileLocation: "system/app-error",
    frequency: "daily",
    fileSize: "20m",
    minLevel: "error",
    retentionCount: 180,
  }),
  ...terminalTargets,
]);

const accessTransport = createTransport([
  buildTargetTransport({
    fileLocation: "access/app-access",
    frequency: "daily",
    fileSize: "20m",
    minLevel: "info",
    retentionCount: 180,
  }),
  ...terminalTargets,
]);

const auditTransport = createTransport([
  buildTargetTransport({
    fileLocation: "audit/app-audit",
    frequency: "daily",
    fileSize: "20m",
    minLevel: "info",
    retentionCount: 180,
  }),
  ...terminalTargets,
]);

/**
 * Shared pino options (level, timestamp, service/env base fields,
 * redaction, level_label mixin) used by every logger instance.
 */
const getBaseConfig = (): LoggerOptions => ({
  level: logLevel,
  timestamp: pino.stdTimeFunctions.isoTime,
  base: {
    service: config.service,
    environment: config.nodeEnv,
  },
  redact: {
    paths: [...SENSITIVE_FIELDS],
    remove: true,
  },
  mixin(_context: object, levelNumber: number) {
    const labels: Record<number, string> = {
      10: "trace",
      20: "debug",
      30: "info",
      40: "warn",
      50: "error",
      60: "fatal",
    };
    return {
      level_label: labels[levelNumber] || logLevel,
    };
  },
});

/**
 * General app/system events (startup, shutdown, DB connection,
 * uncaught errors).
 */
export const systemLogger: Logger = pino(getBaseConfig(), systemTransport);

/**
 * Security/compliance-relevant events (auth, admin actions, data
 * changes).
 */
export const auditLogger: Logger = pino(getBaseConfig(), auditTransport);

/**
 * Per-request HTTP access logs.
 */
export const accessLogger: Logger = pino(getBaseConfig(), accessTransport);

/**
 * Convenience bundle of all three logger instances.
 */
export const loggers = {
  systemLogger,
  auditLogger,
  accessLogger,
};
