import { faker } from "@faker-js/faker";
import { Elysia, t } from "elysia";
import { AuthResponseSchema } from "./schemas";

export const authRoutes = new Elysia({ prefix: "/auth", tags: ["Auth"] })
  .post(
    "/login",
    ({ body }) => ({
      token: faker.string.uuid(),
      user: {
        id: faker.string.uuid(),
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: body.email,
        avatar: faker.image.avatar(),
      },
    }),
    {
      body: t.Object({ email: t.String(), password: t.String() }),
      response: AuthResponseSchema,
      detail: { summary: "Login" },
    }
  )

  .post(
    "/register",
    ({ body }) => ({
      token: faker.string.uuid(),
      user: {
        id: faker.string.uuid(),
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        avatar: faker.image.avatar(),
      },
    }),
    {
      body: t.Object({
        firstName: t.String(),
        lastName: t.String(),
        email: t.String(),
      }),
      response: AuthResponseSchema,
      detail: { summary: "Register" },
    }
  );
