import { PrismaClient } from "@prisma/client";

// Prevent multiple Prisma Client instances in development
// (Next.js hot-reloads clear the module cache but NOT globalThis)

const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
