import express, {type Request, type Response} from "express";
import { router } from "./routes/index.js";
import { 
    handleErrorMiddleware, 
    notFoundMiddleware,
    accessLoggerMiddleware,
    cors,
} from "./middlewares/index.js";
import helmet from "helmet";


const app = express();

// Security & body parsing
app.use(helmet());
app.use(cors);
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// HTTP access logging
app.use(accessLoggerMiddleware);

app.use(router);


app.use(notFoundMiddleware);
app.use(handleErrorMiddleware);

export { app };
