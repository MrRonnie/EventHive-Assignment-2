import bcrypt from "bcryptjs";
import { authRepository } from "./auth.repository";
import { AppError } from "../../utils/AppError";
import jwt from "jsonwebtoken";
import config from "../../config/env";

const signupUser = async (
  name: string,
  email: string,
  password: string,
  role: string,
) => {
  const existingUser = await authRepository.findUserByEmail(email);

  if (existingUser.rowCount && existingUser.rowCount > 0) {
    throw new AppError(409, "Email already registered");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const result = await authRepository.createUser(
    name,
    email,
    hashPassword,
    role ?? "attendee",
  );

  return result.rows[0];
};

const loginUser = async (payload: { email: string; password: string }) => {
  const { email, password } = payload;

  const user = await authRepository.findUserByEmail(email);

  if (user.rowCount === 0) {
    throw new AppError(401, "Invalid Credentials");
  }

  const matchPassword = await bcrypt.compare(password, user.rows[0].password);

  if (!matchPassword) {
    throw new AppError(401, "Invalid Credentials");
  }
  const jwtPayload = {
    id: user.rows[0].id,
    role: user.rows[0].role,
  };

  const token = jwt.sign(jwtPayload, config.jwt_secret, {
    expiresIn: config.jwt_expires_in,
  });

  const safeUser = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };

  return { token, user: safeUser };
};

export const authService = {
  signupUser,
  loginUser,
};
