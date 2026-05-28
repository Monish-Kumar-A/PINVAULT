"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-2">
      {user && (
        <Link
          href="/upload"
          className="rounded-full bg-gradient-to-r from-pink-600 to-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
        >
          + Upload
        </Link>
      )}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-zinc-700"
        >
          Top
        </button>
      )}
    </div>
  );
}
