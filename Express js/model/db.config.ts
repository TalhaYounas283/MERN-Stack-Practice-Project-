import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}
if (process.env.NODE_ENV === "production") {
  global.prisma = prisma;
} else {
  if (!global.prisma) {
    global.prisma = prisma;
  }
}

export default prisma;
