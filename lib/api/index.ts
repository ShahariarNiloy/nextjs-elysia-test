// Central export for all API route modules
// Import these in the main app and use with .use()

export { authRoutes } from "./auth";
export { commentsRoutes } from "./comments";
export { miscRoutes } from "./misc";
export { ordersRoutes } from "./orders";
export { postsRoutes } from "./posts";
export { productsRoutes } from "./products";
export { usersRoutes } from "./users";

// Re-export schemas for use elsewhere
export * from "./schemas";
