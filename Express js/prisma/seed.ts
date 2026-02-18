import { PrismaClient } from "@prisma/client";
import bcryptjs from "bcryptjs";

const prisma = new PrismaClient();
const salt = process.env.SALT;
const hashpass = bcryptjs.hashSync("admin123", salt);
async function main() {
    const admin = await prisma.user.upsert({
        where: {
            email: "admin@gmail.com",
        },
        update: {},
        create: {
            name: "Admin",
            email: "admin@gmail.com",
            password: hashpass,
            role: "ADMIN",
        },
    });
    console.log("Admin created: ", admin);
}

main()
    .then(async () => {
        console.log("Seed completed successfully");
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })  