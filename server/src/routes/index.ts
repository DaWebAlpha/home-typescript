import express from "express";
import { healthRouter } from "./health/health.router.js";

const router = express.Router();

router.use(healthRouter)

export { router };