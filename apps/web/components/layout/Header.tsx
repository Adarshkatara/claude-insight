"use client";

import {
  Bell,
  Moon,
  Search,
  User,
} from "lucide-react";

export default function Header() {
  return (
    <header className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-5xl font-black tracking-tight">
          Welcome back 👋
        </h1>

        <p className="mt-2 text-lg text-zinc-400">
          Here&apos;s what&apos;s happening with your Claude account today.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 transition hover:border-violet-500 hover:text-violet-400">
          <Search size={20} />
        </button>

        <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 transition hover:border-violet-500 hover:text-violet-400">
          <Bell size={20} />
        </button>

        <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 transition hover:border-violet-500 hover:text-violet-400">
          <Moon size={20} />
        </button>

        <button className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 font-bold transition hover:bg-violet-500">
          <User size={22} />
        </button>
      </div>
    </header>
  );
}