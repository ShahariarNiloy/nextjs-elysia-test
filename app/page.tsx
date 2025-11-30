import { Card, CardContent, CardHeader, CardTitle } from "@/components";
import Link from "next/link";

async function getStats() {
  const res = await fetch("http://localhost:3000/api/stats", {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

async function getRecentUsers() {
  const res = await fetch("http://localhost:3000/api/users", {
    cache: "no-store",
  });
  if (!res.ok) return [];
  const users = await res.json();
  return users.slice(0, 5);
}

export default async function DashboardPage() {
  const [stats, recentUsers] = await Promise.all([
    getStats(),
    getRecentUsers(),
  ]);

  const statCards = [
    {
      title: "Total Users",
      value: stats?.users ?? "—",
      icon: "👥",
      color: "bg-blue-500",
    },
    {
      title: "Total Posts",
      value: stats?.posts ?? "—",
      icon: "📝",
      color: "bg-green-500",
    },
    {
      title: "Total Orders",
      value: stats?.orders ?? "—",
      icon: "📦",
      color: "bg-purple-500",
    },
    {
      title: "Total Products",
      value: stats?.products ?? "—",
      icon: "🛍️",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Welcome to your Elysia + Next.js application
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center text-2xl`}
                >
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
          </CardHeader>
          <CardContent>
            {recentUsers.length > 0 ? (
              <ul className="space-y-3">
                {recentUsers.map(
                  (user: {
                    id: string;
                    firstName: string;
                    lastName: string;
                    email: string;
                  }) => (
                    <li
                      key={user.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-gray-900 dark:text-white">
                        {user.firstName} {user.lastName}
                      </span>
                      <span className="text-gray-500">{user.email}</span>
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p className="text-gray-500">No users found</p>
            )}
            <Link
              href="/users"
              className="mt-4 inline-block text-blue-600 hover:underline text-sm"
            >
              View all users →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Documentation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-600 dark:text-gray-400">
              Explore the API endpoints using Swagger UI
            </p>
            <a
              href="/api/openapi"
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Open Swagger UI
              <span>→</span>
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
