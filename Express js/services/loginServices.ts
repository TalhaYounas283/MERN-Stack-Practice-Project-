import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { comparePassword } from "../utilites/passworHashed.js";
import { AppError } from "../utilites/AppError.js";
import { stat } from "node:fs";

const prisma = new PrismaClient();

export const generateToken = (user: any) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "1h",
    },
  );
};

export const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError("User not found", 404);
  }
  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw new AppError("Invalid password", 401);
  }
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };
  const token = generateToken(payload);
  return { ...payload, token };
};
