import { PrismaClient } from "../src/generated/prisma";
import { PrismaNeon } from "@prisma/adapter-neon";
import bcrypt from "bcryptjs";
import { config } from "dotenv";

config({ path: ".env.local" });
config({ path: ".env" });

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const seedPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!seedPassword) {
    throw new Error("defina SEED_ADMIN_PASSWORD");
  }
  const password = await bcrypt.hash(seedPassword, 12);

  await prisma.user.upsert({
    where: { email: "admin@primorholding.com.br" },
    update: { password },
    create: {
      email: "admin@primorholding.com.br",
      password,
      role: "ADMIN",
    },
  });

  console.log("✅ Admin criado: admin@primorholding.com.br");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
