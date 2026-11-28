import bcrypt from "bcryptjs";
import { authRepository } from "./auth.repository";
import { AppError } from "../../utils/AppError";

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

export const authService = {
  signupUser,
};
