import { faker } from "@faker-js/faker";
import { Elysia, t } from "elysia";
import { UserSchema } from "./schemas";

export const usersRoutes = new Elysia({ prefix: "/users", tags: ["User"] })
  .get(
    "/",
    () =>
      Array.from({ length: 10 }).map(() => ({
        id: faker.string.uuid(),
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email(),
        avatar: faker.image.avatar(),
      })),
    {
      response: t.Array(UserSchema),
      detail: { summary: "List users" },
    }
  )

  .get(
    "/:id",
    ({ params }) => ({
      id: params.id,
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      avatar: faker.image.avatar(),
    }),
    {
      response: UserSchema,
      detail: { summary: "Get user by id" },
    }
  )

  .post(
    "/",
    ({ body }) => ({
      id: faker.string.uuid(),
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      avatar: faker.image.avatar(),
    }),
    {
      body: t.Object({
        firstName: t.String(),
        lastName: t.String(),
        email: t.String(),
      }),
      response: UserSchema,
      detail: { summary: "Create user" },
    }
  );
