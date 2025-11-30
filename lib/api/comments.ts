import { faker } from "@faker-js/faker";
import { Elysia, t } from "elysia";
import { CommentSchema } from "./schemas";

export const commentsRoutes = new Elysia({
  prefix: "/comments",
  tags: ["Comment"],
}).get(
  "/",
  () =>
    Array.from({ length: 12 }).map(() => ({
      id: faker.string.uuid(),
      postId: faker.string.uuid(),
      author: faker.person.fullName(),
      content: faker.lorem.sentence(),
    })),
  {
    response: t.Array(CommentSchema),
    detail: { summary: "List comments" },
  }
);
