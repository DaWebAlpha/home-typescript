import { app } from "./app.js";
import { config } from "./config/index.js";
import { systemLogger } from "./logger/index.js";

const startServer = () => {
    app.listen(config.port, () => {
        systemLogger.info(`Listening on PORT: ${config.port}`)
    })
}

startServer();