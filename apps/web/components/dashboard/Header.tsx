"use client";

import { Bell, Moon, Search, User } from "lucide-react";

export default function Header() {
    return (
        <header className="mb-8 flex items-center justify-between">
            <div>
                <h1 className="text-4xl font-bold text-white">
                    Welcome back 👋
                </h1>

                <p className="mt-2 text-zinc-400">
                    Here's what's happening with your Claude account today.
                </p>
            </div>

            <div className="flex items-center gap-4">
                <button className="rounded-xl bg-zinc-900 p-3 transition hover:bg-zinc-800">
                    <Search size={20} />
                </button>

                <button className="rounded-xl bg-zinc-900 p-3 transition hover:bg-zinc-800">
                    <Bell size={20} />
                </button>

                <button className="rounded-xl bg-zinc-900 p-3 transition hover:bg-zinc-800">
                    <Moon size={20} />
                </button>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600">
                    <User size={22} />
                </div>
            </div>
        </header>
    );
}