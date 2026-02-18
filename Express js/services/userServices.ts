import prisma from "../model/db.config.js";
import { comparePassword, hashPassword } from "../utilites/passworHashed.js";
enum role {
  ADMIN = "ADMIN",
  USER = "USER",
}
export const createUser = async (
  name: string,
  email: string,
  password: string,
  role: role,
) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, role },
  });
  return user;
};

export const getUserById = async (id: number) => {
  return prisma.user.findUnique({ where: { id } });
};

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });
};

export const updateUser = async (
  id: number,
  data: { name?: string; email?: string; role?: role },
) => {
  return prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteUser = async (id: number) => {
  return prisma.user.delete({ where: { id } });
};
