"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

type Post = {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  mediaType?: "image" | "video";
  category: string;
  likes: string[];
  comments?: { _id: string }[];
};

export default function SavedPage() {
  const { user, loading } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (!user) return;
    api.get("/users/me/saved").then((res) => setPosts(res.data.posts || []));
  }, [user]);

  if (loading) return <p className="text-sm text-zinc-500">Loading...</p>;
  if (!user) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200">
        <p className="text-zinc-700">Please sign in to view saved posts.</p>
        <Link href="/login" className="mt-3 inline-block rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-zinc-900">Saved Posts</h1>
      {posts.length === 0 ? (
        <p className="text-sm text-zinc-600">No saved posts yet.</p>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
