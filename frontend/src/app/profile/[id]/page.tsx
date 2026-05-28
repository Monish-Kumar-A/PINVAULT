"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import PostCard from "@/components/PostCard";
import { api } from "@/lib/api";

type ProfileData = {
  user: {
    name: string;
    email: string;
    bio?: string;
  };
  posts: {
    _id: string;
    title: string;
    description: string;
    imageUrl: string;
    category: string;
    likes: string[];
  }[];
};

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { logout } = useAuth();

  const [profile, setProfile] = useState<ProfileData | null>(null);

  useEffect(() => {
    if (!id) return;

    api.get(`/users/${id}`).then((res) => {
      setProfile(res.data);
    });
  }, [id]);

  if (!profile) {
    return (
      <p className="text-sm text-zinc-500">
        Loading profile...
      </p>
    );
  }

  const userInitial =
    profile.user.name?.charAt(0).toUpperCase() || "U";

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
        <div className="flex flex-col items-center gap-4 text-center">
          
          {/* Avatar */}
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-3xl font-bold text-white shadow-lg">
            {userInitial}
          </div>

          {/* User Info */}
          <div>
            <h1 className="text-2xl font-bold text-[var(--foreground)]">
              {profile.user.name}
            </h1>

            <p className="text-sm text-[var(--muted-foreground)]">
              {profile.user.email}
            </p>

            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              {profile.user.bio || "No bio added yet."}
            </p>
          </div>

          {/* Logout Button */}
          <button
            onClick={logout}
            className="mt-2 rounded-xl bg-red-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </section>

      {/* Posts */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">
            Posts
          </h2>

          <span className="text-sm text-[var(--muted-foreground)]">
            {profile.posts.length} posts
          </span>
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {profile.posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}