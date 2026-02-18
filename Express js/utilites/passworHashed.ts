import bcrypt from "bcryptjs";

export const hashPassword = async (password: string, saltRounds: number) => {
  return bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (password: string, hashedPassword: string) => {
  return bcrypt.compare(password, hashedPassword);
};
