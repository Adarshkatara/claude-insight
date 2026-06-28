"use client";

import {
    LayoutDashboard,
    MessageSquare,
    BarChart3,
    Brain,
    Crown,
    Settings,
} from "lucide-react";

const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: MessageSquare, label: "Conversations" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Brain, label: "AI Insights" },
    { icon: Crown, label: "Upgrade" },
    { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
    return (
        <aside className="hidden md:flex w-72 flex-col border-r border-zinc-800 bg-zinc-950">
            {/* Logo */}
            <div className="border-b border-zinc-800 p-6">
                <h1 className="text-3xl font-black tracking-tight">
                    Claude
                    <span className="text-violet-500">Insight</span>
                </h1>

                <p className="mt-1 text-sm text-zinc-500">
                    AI Analytics Platform
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.label}
                            className={`group flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-all duration-200 ${item.active
                                    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                                }`}
                        >
                            <Icon size={20} />

                            <span className="font-medium">
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>

            {/* Bottom Card */}
            <div className="m-4 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 to-zinc-900 p-5">
                <p className="text-sm font-semibold text-white">
                    Claude Pro
                </p>

                <p className="mt-2 text-sm text-zinc-400">
                    Unlock unlimited analytics, AI reports, and cloud sync.
                </p>

                <button className="mt-5 w-full rounded-xl bg-violet-600 py-2.5 font-semibold transition hover:bg-violet-500">
                    Upgrade
                </button>
            </div>
        </aside>
    );
}