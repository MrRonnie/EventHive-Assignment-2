import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/env";

const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new AppError(401, "unauthorized access");
  }

  let authToken: string;
  if (authHeader.startsWith("Bearer ")) {
    authToken = authHeader.split(" ")[1];
  } else {
    authToken = authHeader;
  }

  try {
    const decoded = jwt.verify(authToken as string, config.jwt_secret);
    req.user = decoded as JwtPayload;
    next();
  } catch (err) {
    throw new AppError(401, "Invalid or expired token");
  }
};

const authorizedRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError(403, "Forbidden: You don't have access!");
    }
    next();
  };
};
export const authMiddleware = { verifyToken, authorizedRoles };
