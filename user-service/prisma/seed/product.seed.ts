import { faker } from "@faker-js/faker";
import { Prisma, PrismaClient } from "@prisma/client";

export function createRandomProduct(): Prisma.ProductUncheckedCreateInput {
  return {
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: faker.number.int({ min: 0, max: 100000 }),
    category: faker.commerce.department(),
    number: faker.number.int({ min: 0, max: 1000 }),
    expiryDate: faker.date.future(),
    launchDate: faker.date.past(),
    size: faker.number.float({ min: 0.1, max: 100 }),
    maker: faker.company.name(),
    image: faker.image.avatar(),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
  };
}

const NUMBER_OF_PRODUCTS = 500000;
const PRODUCT_SEEDS: Prisma.ProductUncheckedCreateInput[] = [];

for (let i = 1; i <= NUMBER_OF_PRODUCTS; i++) {
  PRODUCT_SEEDS.push(createRandomProduct());
}

export default PRODUCT_SEEDS;

export async function seedProducts(prisma: PrismaClient) {
  await prisma.product.createMany({
    data: PRODUCT_SEEDS,
  });
}
