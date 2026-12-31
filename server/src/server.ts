import { app } from "./app.js";
import { config } from "./config/index.js";

const startServer = () => {
    app.listen(config.port, () => {
        console.log(`Listening on PORT: ${config.port}`)
    })
}

startServer();