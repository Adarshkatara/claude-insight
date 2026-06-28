"use client";

import {
    LayoutDashboard,
    MessageSquare,
    BarChart3,
    Brain,
    Settings,
    Sparkles,
} from "lucide-react";

const items = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: MessageSquare, label: "Conversations" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Brain, label: "AI Insights" },
    { icon: Sparkles, label: "Upgrade" },
    { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
    return (
        <aside className="h-screen w-64 border-r border-zinc-800 bg-zinc-950 p-6">
            <h1 className="mb-10 text-3xl font-bold text-white">
                Claude
                <span className="text-violet-500">Insight</span>
            </h1>

            <nav className="space-y-3">
                {items.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.label}
                            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-zinc-300 transition hover:bg-violet-600 hover:text-white"
                        >
                            <Icon size={20} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}