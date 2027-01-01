import { app } from "./app.js";
import { config } from "./config/index.js";
import { systemLogger } from "./logger/index.js";
import { connectDatabase } from "./database/mongoose.database.js";

const startServer = async () => {
    try{
        await connectDatabase();
        const server = app.listen(config.port, () => {
            systemLogger.info(`Listening on PORT: ${config.port}`)
        })
    }catch(error){
        systemLogger.error({err: error}, "Database connection error");
        process.exit(1);
    }
}

startServer();