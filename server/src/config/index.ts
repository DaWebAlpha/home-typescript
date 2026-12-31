import dotenv from "dotenv";
import { toNumber } from "../utils/index.js";

dotenv.config();

const {
    PORT
} = process.env;


const config = Object.freeze({
    port: toNumber(PORT, 5400),
})

export { config }