import type { Request, Response } from "express";
import ApiResponse from "../utils/api-response.js";


const healthCheck = async(req: Request, res: Response) => {
    try {
        return res.status(200).json(new ApiResponse(200, null, "server is up and running"));
    } catch (error) {
        
    }
}
