"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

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

const CATEGORIES = ["all", "art", "design", "travel", "food", "fashion", "general"];

export default function MasonryFeed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const fetchPosts = useCallback(
    async (nextPage: number, reset = false) => {
      if (loading) return;
      setLoading(true);
      const res = await api.get("/posts", {
        params: {
          page: nextPage,
          limit: 12,
          q: query,
          category: category === "all" ? "" : category,
        },
      });

      setPosts((prev) => (reset ? res.data.posts : [...prev, ...res.data.posts]));
      setHasMore(res.data.hasMore);
      setPage(nextPage);
      setLoading(false);
    },
    [category, loading, query]
  );

  useEffect(() => {
    api
      .get("/posts", {
        params: {
          page: 1,
          limit: 12,
          q: query,
          category: category === "all" ? "" : category,
        },
      })
      .then((res) => {
        setPosts(res.data.posts);
        setHasMore(res.data.hasMore);
        setPage(1);
      });
  }, [category, query]);

  useEffect(() => {
    if (!sentinelRef.current || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          fetchPosts(page + 1);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchPosts, hasMore, loading, page]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(search.trim());
  };

  return (
    <section className="space-y-6">
      <form
        onSubmit={submitSearch}
        className="flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-zinc-200 md:flex-row"
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search ideas..."
          className="w-full rounded-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none ring-pink-500 focus:ring-2"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-700">
          Apply
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((chip) => (
          <button
            key={chip}
            onClick={() => setCategory(chip)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition ${
              category === chip
                ? "bg-zinc-900 text-white"
                : "bg-white text-zinc-700 ring-1 ring-zinc-200 hover:bg-zinc-100"
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="relative">
        <div className={`columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 ${!user ? "pointer-events-none select-none blur-[5px]" : ""}`}>
          {posts.map((post) => (
            <PostCard key={post._id} post={post} onUpdated={() => fetchPosts(1, true)} />
          ))}
        </div>
        {!user && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-md rounded-2xl bg-white/95 p-6 text-center shadow-xl ring-1 ring-zinc-200">
              <h3 className="text-xl font-bold text-zinc-900">Unlock Full Feed</h3>
              <p className="mt-2 text-sm text-zinc-600">
                Sign in to view clear posts, like, save, upload, and comment on every post.
              </p>
              <div className="mt-4 flex items-center justify-center gap-3">
                <Link href="/login" className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white">
                  Sign In
                </Link>
                <Link href="/register" className="rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700">
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <div ref={sentinelRef} className="h-10" />
      {loading && <p className="text-center text-sm text-zinc-500">Loading more...</p>}
      {!hasMore && <p className="text-center text-sm text-zinc-500">No more posts</p>}
    </section>
  );
}
