import asyncHandler from "../utils/async-handler.js";
import type { Request, Response, NextFunction } from "express";
import type { AvailableUserRoles } from "../utils/constants.js";
import userModel from "../models/user.model.js";

interface RegisterBody {
    fullName: string;
    email: string;
    password: string;
    mobileNumber: string;
    role?: (typeof AvailableUserRoles)[number]
}


const registerUser = asyncHandler(async(req: Request,res: Response) => {
    const {fullName, email, password, mobileNumber, role}: RegisterBody = req.body;

    const user = await userModel.findOne()

});