"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const linkClass = (active: boolean) =>
  `rounded-full px-3 py-1.5 text-sm transition ${
    active
      ? "bg-pink-100 text-pink-700 font-semibold"
      : "text-[var(--muted-foreground)] hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
  }`;

export default function Navbar() {
  const pathname = usePathname();
  const { user} = useAuth();
  const userId = user?._id || user?.id;
  const userInitial = user?.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-3 sm:px-4">
        <Link href="/" className="bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-xl font-extrabold text-transparent">
          PinFlow
        </Link>

        <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-1 sm:gap-3">
          <Link href="/" className={linkClass(pathname === "/")}>
            Home
          </Link>
          {user && (
            <Link href="/upload" className={linkClass(pathname === "/upload")}>
              Upload
            </Link>
          )}
          {user && (
            <Link href="/saved" className={linkClass(pathname === "/saved")}>
              Saved
            </Link>
          )}
          {user && (
            <Link href="/liked" className={linkClass(pathname === "/liked")}>
              Liked
            </Link>
          )}
          {!user ? (
            <>
              <Link href="/login" className={linkClass(pathname === "/login")}>
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-gradient-to-r from-zinc-900 to-zinc-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-zinc-800 hover:to-zinc-600"
              >
                Register
              </Link>
            </>
          ) : (
            <Link
              href={`/profile/${userId}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)] text-sm font-semibold text-[var(--foreground)] transition hover:scale-105"
            >
              {userInitial}
            </Link>
          )}
          <ThemeSwitcher />
        </div>
      </nav>
    </header>
  );
}
