import { faker } from "@faker-js/faker";
import { Elysia } from "elysia";
import { SearchResultSchema, StatsSchema } from "./schemas";

export const miscRoutes = new Elysia({ tags: ["Misc"] })
  .get("/stats", () => ({ users: 1000, posts: 3450, orders: 523 }), {
    response: StatsSchema,
    detail: { summary: "Basic stats" },
  })

  .get(
    "/search",
    ({ query }) => ({
      q: query.q ?? null,
      results: Array.from({ length: 5 }).map(() => ({
        id: faker.string.uuid(),
        title: faker.lorem.sentence(),
      })),
    }),
    {
      response: SearchResultSchema,
      detail: { summary: "Simple search example" },
    }
  );
