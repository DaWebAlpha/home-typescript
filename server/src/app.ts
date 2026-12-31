import express, {type Request, type Response} from "express";
import { router } from "./routes/index.js";
import { handleErrorMiddleware, notFoundMiddleware } from "./middlewares/index.js";
const app = express();

app.use(router);

app.get("/error", (request: Request, response: Response) => {
    throw new Error("Demonstrting handleError");
})
app.use(notFoundMiddleware);
app.use(handleErrorMiddleware);

export { app };
