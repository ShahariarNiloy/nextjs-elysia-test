import { t } from "elysia";

// Reusable schema definitions for API responses

export const UserSchema = t.Object({
  id: t.String(),
  firstName: t.String(),
  lastName: t.String(),
  email: t.String(),
  avatar: t.String(),
});

export const PostSchema = t.Object({
  id: t.String(),
  title: t.String(),
  body: t.String(),
  authorId: t.String(),
  published: t.Boolean(),
});

export const CommentSchema = t.Object({
  id: t.String(),
  postId: t.String(),
  author: t.String(),
  content: t.String(),
});

export const ProductSchema = t.Object({
  id: t.String(),
  name: t.String(),
  description: t.String(),
  price: t.Number(),
  inStock: t.Boolean(),
});

export const OrderSchema = t.Object({
  id: t.String(),
  productId: t.String(),
  quantity: t.Number(),
  total: t.Number(),
  createdAt: t.String(),
});

export const AuthResponseSchema = t.Object({
  token: t.String(),
  user: t.Object({
    id: t.String(),
    firstName: t.String(),
    lastName: t.String(),
    email: t.String(),
    avatar: t.String(),
  }),
});

export const StatsSchema = t.Object({
  users: t.Number(),
  posts: t.Number(),
  orders: t.Number(),
});

export const SearchResultSchema = t.Object({
  q: t.Nullable(t.String()),
  results: t.Array(
    t.Object({
      id: t.String(),
      title: t.String(),
    })
  ),
});
