import express from "express";
import { router } from "./routes/index.js";
import { handleErrorMiddleware, notFoundMiddleware } from "./middlewares/index.js";
const app = express();

app.use(router);

app.use(notFoundMiddleware);
app.use(handleErrorMiddleware);

export { app };
