"use client";

import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components";
import { useEffect, useState } from "react";

interface Post {
  id: string;
  title: string;
  body: string;
  authorId: string;
  published: boolean;
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/posts");
        if (res.ok) {
          const data = await res.json();
          setPosts(data);
        }
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Posts
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Browse and manage blog posts
        </p>
      </div>

      {loading ? (
        <div className="text-center py-8 text-gray-500">Loading posts...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Posts List */}
          <div className="lg:col-span-2 space-y-4">
            {posts.map((post) => (
              <Card
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className={`cursor-pointer transition-all ${
                  selectedPost?.id === post.id
                    ? "ring-2 ring-blue-500"
                    : "hover:shadow-md"
                }`}
              >
                <CardContent className="py-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {post.body.slice(0, 150)}...
                      </p>
                    </div>
                    <span
                      className={`ml-4 px-2 py-1 text-xs font-medium rounded-full ${
                        post.published
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Author: {post.authorId.slice(0, 8)}...
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Post Detail */}
          <div className="lg:col-span-1">
            {selectedPost ? (
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Post Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500 uppercase">
                      Title
                    </label>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {selectedPost.title}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase">
                      Content
                    </label>
                    <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                      {selectedPost.body}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase">
                      Status
                    </label>
                    <p
                      className={`font-medium ${
                        selectedPost.published
                          ? "text-green-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {selectedPost.published ? "Published" : "Draft"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase">
                      Post ID
                    </label>
                    <p className="font-mono text-sm text-gray-600">
                      {selectedPost.id}
                    </p>
                  </div>
                  <div className="pt-4 flex gap-2">
                    <Button size="sm">Edit</Button>
                    <Button size="sm" variant="secondary">
                      {selectedPost.published ? "Unpublish" : "Publish"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-8 text-center text-gray-500">
                  Select a post to view details
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
