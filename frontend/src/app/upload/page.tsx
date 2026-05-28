"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function UploadPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("general");
  const [customCategory, setCustomCategory] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user) {
      setError("Please login first to upload an image.");
      return;
    }
    if (!file) {
      setError("Please choose an image or video file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    const selectedCategory = category === "__custom__" ? customCategory.trim().toLowerCase() : category;
    if (!selectedCategory) {
      setError("Please enter a custom category name.");
      return;
    }
    formData.append("category", selectedCategory);
    formData.append("media", file);

    try {
      setLoading(true);
      await api.post("/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSuccess("Upload successful! Redirecting to home...");
      setTimeout(() => router.push("/"), 700);
    } catch (err: unknown) {
      const message =
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        typeof (err as { response?: { data?: { message?: string } } }).response
          ?.data?.message === "string"
          ? (err as { response: { data: { message: string } } }).response.data.message
          : "Upload failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="mx-auto w-full max-w-xl space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200"
    >
      <h1 className="text-2xl font-bold text-zinc-900">Upload a post</h1>
      <p className="text-sm text-zinc-600">
        Add a clear title, category, and image/video to publish your idea.
      </p>
      <input
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none ring-pink-500 focus:ring-2"
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="min-h-24 w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none ring-pink-500 focus:ring-2"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none ring-pink-500 focus:ring-2"
      >
        <option value="general">general</option>
        <option value="art">art</option>
        <option value="design">design</option>
        <option value="travel">travel</option>
        <option value="food">food</option>
        <option value="fashion">fashion</option>
        <option value="__custom__">+ create new category</option>
      </select>
      {category === "__custom__" && (
        <input
          placeholder="Enter new category name"
          value={customCategory}
          onChange={(e) => setCustomCategory(e.target.value)}
          className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none ring-pink-500 focus:ring-2"
          required
        />
      )}
      <input
        type="file"
        accept="image/*,video/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-800 file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-zinc-800 hover:file:bg-zinc-200"
        required
      />
      {file && <p className="text-xs text-zinc-600">Selected: {file.name}</p>}
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {success && <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{success}</p>}
      <button
        disabled={loading}
        className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700 disabled:opacity-70"
      >
        {loading ? "Uploading..." : "Publish"}
      </button>
    </form>
  );
}
