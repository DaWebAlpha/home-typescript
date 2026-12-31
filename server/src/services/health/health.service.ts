import { sendResponse } from "../../utils/index.js";
import type { Request, Response } from "express";

const healthService = (
    request: Request,
    response: Response,
) => {

    const message = `The server is healthy`;
    const uptime = process.uptime();
    const data = {
        message,
        success: true,
        uptime,
    }

    return sendResponse(
        request,
        response,
        {
            data,
        }
    )
}

export {
    healthService,
}