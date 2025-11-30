import { faker } from "@faker-js/faker";
import { Elysia, t } from "elysia";
import { OrderSchema } from "./schemas";

export const ordersRoutes = new Elysia({ prefix: "/orders", tags: ["Order"] })
  .get(
    "/",
    () =>
      Array.from({ length: 6 }).map(() => ({
        id: faker.string.uuid(),
        productId: faker.string.uuid(),
        quantity: faker.number.int({ min: 1, max: 5 }),
        total: Number(faker.commerce.price({ min: 10, max: 200 })),
        createdAt: new Date().toISOString(),
      })),
    {
      response: t.Array(OrderSchema),
      detail: { summary: "List orders" },
    }
  )

  .post(
    "/",
    ({ body }) => {
      const total = Number((Math.random() * 200 + 10).toFixed(2));
      return {
        id: faker.string.uuid(),
        productId: body.productId,
        quantity: body.quantity,
        total,
        createdAt: new Date().toISOString(),
      };
    },
    {
      body: t.Object({ productId: t.String(), quantity: t.Number() }),
      response: OrderSchema,
      detail: { summary: "Create order" },
    }
  );
