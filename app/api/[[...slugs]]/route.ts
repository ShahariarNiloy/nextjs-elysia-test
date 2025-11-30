import { openapi } from "@elysiajs/openapi";
import { Elysia } from "elysia";

// Import route modules
import {
  authRoutes,
  commentsRoutes,
  miscRoutes,
  ordersRoutes,
  postsRoutes,
  productsRoutes,
  usersRoutes,
} from "@/lib/api";

// Main Elysia app - composes all route modules
const app = new Elysia({ prefix: "/api" })
  .use(
    openapi({
      path: "/openapi",
      provider: "swagger-ui",
      documentation: {
        info: {
          title: "Next.js + Elysia API (Fake Data)",
          version: "0.1.0",
          description:
            "Auto-generated OpenAPI (Swagger) documentation with Faker-generated endpoints",
        },
      },
    })
  )
  // Mount all route modules
  .use(usersRoutes)
  .use(postsRoutes)
  .use(commentsRoutes)
  .use(productsRoutes)
  .use(ordersRoutes)
  .use(authRoutes)
  .use(miscRoutes);

export type App = typeof app;

export const GET = app.fetch;
export const POST = app.fetch;
