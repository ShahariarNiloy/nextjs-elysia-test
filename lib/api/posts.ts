import { faker } from "@faker-js/faker";
import { Elysia, t } from "elysia";
import { PostSchema } from "./schemas";

export const postsRoutes = new Elysia({ prefix: "/posts", tags: ["Post"] })
  .get(
    "/",
    () =>
      Array.from({ length: 8 }).map(() => ({
        id: faker.string.uuid(),
        title: faker.lorem.sentence(),
        body: faker.lorem.paragraphs({ min: 1, max: 3 }),
        authorId: faker.string.uuid(),
        published: faker.datatype.boolean(),
      })),
    {
      response: t.Array(PostSchema),
      detail: { summary: "List posts" },
    }
  )

  .get(
    "/:id",
    ({ params }) => ({
      id: params.id,
      title: faker.lorem.sentence(),
      body: faker.lorem.paragraphs({ min: 1, max: 4 }),
      authorId: faker.string.uuid(),
      published: faker.datatype.boolean(),
    }),
    {
      response: PostSchema,
      detail: { summary: "Get post by id" },
    }
  );
