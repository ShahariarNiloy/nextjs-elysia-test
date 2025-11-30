import { faker } from "@faker-js/faker";
import { Elysia, t } from "elysia";
import { ProductSchema } from "./schemas";

export const productsRoutes = new Elysia({
  prefix: "/products",
  tags: ["Product"],
}).get(
  "/",
  () =>
    Array.from({ length: 10 }).map(() => ({
      id: faker.string.uuid(),
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: Number(faker.commerce.price()),
      inStock: faker.datatype.boolean(),
    })),
  {
    response: t.Array(ProductSchema),
    detail: { summary: "List products" },
  }
);
