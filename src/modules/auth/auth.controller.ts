import { Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";
import { AppError } from "../../utils/AppError";

const signup = async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;

  if ([name, email, password].some((field) => !field)) {
    throw new AppError(400, "Name, email, and password are required");
  }

  if (role !== undefined && role !== "attendee" && role !== "organizer") {
    throw new AppError(400, "role must be attendee or organizer");
  }

  const result = await authService.signupUser(name, email, password, role);

  sendResponse(res, {
    statusCode: 201,
    message: "User registered successfully",
    data: result,
  });
};

const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if ([email, password].some((field) => !field)) {
    throw new AppError(400, "Email and password are required");
  }

  const result = await authService.loginUser({ email, password });

  sendResponse(res, {
    statusCode: 200,
    message: "Login successful",
    data: result,
  });
};

export const authController = {
  signup,
  login,
};
