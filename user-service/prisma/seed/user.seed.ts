import { faker } from "@faker-js/faker";
import { Prisma, Gender, PrismaClient } from "@prisma/client";
const randomstring = require("randomstring");

export function createRandomUser(): Prisma.UserUncheckedCreateInput {
  return {
    name: faker.person.fullName(),
    email: `${randomstring.generate(6)}${faker.internet.email()}`,
    gender: faker.helpers.arrayElement(Object.values(Gender)),
    birthDate: faker.date.birthdate({ min: 18, max: 65, mode: "age" }),
    avatarUrl: faker.image.avatar(),
    Phones: {
      createMany: {
        data: [
          {
            phone: faker.phone.number({ style: "international" }),
            countryCode: randomstring.generate(3),
          },
          {
            phone: faker.phone.number({ style: "international" }),
            countryCode: randomstring.generate(3),
          },
          {
            phone: faker.phone.number({ style: "international" }),
            countryCode: randomstring.generate(3),
          },
        ],
      },
    },
    Address: {
      create: {
        address: faker.location.streetAddress(),
      },
    },
  };
}

const NUMBER_OF_USERS = 1000000;
const USER_SEEDS: Prisma.UserUncheckedCreateInput[] = [];

for (let i = 1; i <= NUMBER_OF_USERS; i++) {
  USER_SEEDS.push(createRandomUser());
}

export default USER_SEEDS;

export async function seedUsers(prisma: PrismaClient) {
  let promises: any[] = [];
  for (let i = 0; i < USER_SEEDS.length; i++) {
    promises.push(
      prisma.user.create({
        data: USER_SEEDS[i],
      }),
    );
    if (promises.length > 40000) {
      try {
        await Promise.all(promises);
        promises = [];
      } catch (error) {
        console.log(error);
      }
    }
  }
}
