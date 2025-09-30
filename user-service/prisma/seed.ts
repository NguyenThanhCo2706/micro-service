import { PrismaClient } from "@prisma/client";
import { seedProducts } from "./seed/product.seed";

const prisma = new PrismaClient();

async function main() {
  // Seed data here
  await seedProducts(prisma);
  // await seedUsers(prisma);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
