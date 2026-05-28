"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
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
  comments: {
    _id: string;
    text: string;
    createdAt?: string;
    timeAgo?: string;
    user?: { _id?: string; id?: string; name?: string };
  }[];
  user?: { name: string };
};

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Post["comments"]>([]);
  const [comment, setComment] = useState("");
  const [commentError, setCommentError] = useState("");
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const loadComments = async () => {
    const commentsRes = await api.get(`/posts/${id}/comments`);
    setComments(commentsRes.data.comments || []);
  };

  useEffect(() => {
    if (!id) return;
    Promise.all([api.get(`/posts/${id}`), api.get(`/posts/${id}/comments`)]).then(
      ([postRes, commentsRes]) => {
        setPost(postRes.data);
        setComments(commentsRes.data.comments || []);
      }
    );
  }, [id]);

  const submitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setCommentError("Please sign in to add comments.");
      return;
    }
    if (!comment.trim()) return;
    await api.post(`/posts/${id}/comment`, { text: comment });
    setCommentError("");
    setComment("");
    await loadComments();
  };

  const startEditing = (commentId: string, currentText: string) => {
    setEditingCommentId(commentId);
    setEditingText(currentText);
  };

  const saveEditedComment = async (commentId: string) => {
    if (!editingText.trim()) return;
    await api.put(`/posts/${id}/comment/${commentId}`, { text: editingText.trim() });
    setEditingCommentId(null);
    setEditingText("");
    await loadComments();
  };

  const removeComment = async (commentId: string) => {
    await api.delete(`/posts/${id}/comment/${commentId}`);
    await loadComments();
  };

  if (!post) return <p className="text-sm text-zinc-500">Loading post...</p>;

  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
      {post.mediaType === "video" ? (
        <video
          src={assetUrl(post.imageUrl)}
          controls
          className="w-full rounded-2xl object-cover shadow-md"
        />
      ) : (
        <img src={assetUrl(post.imageUrl)} alt={post.title} className="w-full rounded-2xl object-cover shadow-md" />
      )}
      <aside className="space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200">
        <h1 className="text-2xl font-bold">{post.title}</h1>
        <p className="text-sm text-zinc-600">{post.description}</p>
        <p className="text-xs text-zinc-500">By {post.user?.name ?? "Unknown"}</p>
        <p className="text-xs text-zinc-500 capitalize">Category: {post.category}</p>
        <p className="text-xs text-zinc-500">Likes: {post.likes?.length ?? 0}</p>

        <form onSubmit={submitComment} className="space-y-2">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment"
            className="min-h-20 w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
          />
          {commentError && <p className="text-xs text-red-600">{commentError}</p>}
          <button className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700">
            Add comment
          </button>
        </form>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Comments ({comments.length})
          </p>
          {comments?.map((c) => (
            <div key={c._id} className="rounded-lg bg-zinc-100 px-3 py-2">
              <div className="mb-1 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-zinc-700">{c.user?.name || "User"}</p>
                <p className="text-[11px] text-zinc-500">{c.timeAgo || "just now"}</p>
              </div>
              {editingCommentId === c._id ? (
                <div className="space-y-2">
                  <textarea
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="min-h-16 w-full rounded-lg border border-zinc-300 px-2 py-1 text-sm"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => saveEditedComment(c._id)}
                      className="rounded-md bg-zinc-900 px-2 py-1 text-xs font-medium text-white"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setEditingCommentId(null);
                        setEditingText("");
                      }}
                      className="rounded-md bg-zinc-300 px-2 py-1 text-xs font-medium text-zinc-800"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm text-zinc-700">{c.text}</p>
                  {user && (c.user?._id === user._id || c.user?._id === user.id) && (
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => startEditing(c._id, c.text)}
                        className="rounded-md bg-white px-2 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => removeComment(c._id)}
                        className="rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
          {comments.length === 0 && <p className="text-sm text-zinc-500">No comments yet.</p>}
        </div>
      </aside>
    </div>
  );
}
