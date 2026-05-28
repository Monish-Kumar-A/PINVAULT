"use client";

import Link from "next/link";
import { useState } from "react";
import { api, assetUrl } from "@/lib/api";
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
  user?: { _id?: string; name: string };
};

export default function PostCard({
  post,
  onUpdated,
}: {
  post: Post;
  onUpdated?: () => void;
}) {
  const { user } = useAuth();
  const [likedState, setLikedState] = useState(post.likes?.length ?? 0);
  const [savedState, setSavedState] = useState(false);
  const handleLike = async () => {
    if (!user) {
      alert("Please sign in to like posts.");
      return;
    }
    const res = await api.post(`/posts/${post._id}/like`);
    if (typeof res.data?.likes === "number") {
      setLikedState(res.data.likes);
    }
    onUpdated?.();
  };

  const handleSave = async () => {
    if (!user) {
      alert("Please sign in to save posts.");
      return;
    }
    const res = await api.post(`/posts/${post._id}/save`);
    if (typeof res.data?.saved === "boolean") {
      setSavedState(res.data.saved);
    }
    onUpdated?.();
  };

  return (
    <article className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/post/${post._id}`}>
        {post.mediaType === "video" ? (
          <video
            src={assetUrl(post.imageUrl)}
            className="h-auto w-full object-cover"
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            src={assetUrl(post.imageUrl)}
            alt={post.title}
            className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.05]"
          />
        )}
      </Link>
      <div className="space-y-2 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-zinc-900">{post.title}</h3>
        <p className="line-clamp-2 text-xs text-zinc-600">{post.description}</p>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-zinc-100 px-2 py-1 text-[11px] capitalize text-zinc-700">
            {post.category}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700 transition hover:bg-pink-100 hover:text-pink-600"
            >
              Like ({likedState})
            </button>
            <button
              onClick={handleSave}
              className={`rounded-full px-2.5 py-1 text-xs transition ${
                savedState
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              }`}
            >
              {savedState ? "Saved" : "Save"}
            </button>
            <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700">
              {post.comments?.length ?? 0} comments
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
