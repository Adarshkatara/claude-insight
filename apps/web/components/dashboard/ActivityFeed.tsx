// components/dashboard/ActivityFeed.tsx
"use client";

import {
    MessageSquare,
    FileText,
    GitBranch,
    Sparkles,
    Settings,
    type LucideIcon,
} from "lucide-react";

interface Activity {
    id: string;
    icon: LucideIcon;
    title: string;
    description: string;
    timestamp: string;
    iconColor: string;
    iconBg: string;
}

const activities: Activity[] = [
    {
        id: "1",
        icon: MessageSquare,
        title: "New conversation started",
        description: "Refactoring authentication middleware",
        timestamp: "2m ago",
        iconColor: "text-violet-300",
        iconBg: "bg-[#7C3AED]/15",
    },
    {
        id: "2",
        icon: Sparkles,
        title: "AI insight generated",
        description: "Productivity score increased by 6 points",
        timestamp: "18m ago",
        iconColor: "text-amber-300",
        iconBg: "bg-amber-500/15",
    },
    {
        id: "3",
        icon: FileText,
        title: "Document analyzed",
        description: "Q3-roadmap.pdf summarized in 4 sections",
        timestamp: "1h ago",
        iconColor: "text-cyan-300",
        iconBg: "bg-cyan-500/15",
    },
    {
        id: "4",
        icon: GitBranch,
        title: "Code review completed",
        description: "12 suggestions on pull request #284",
        timestamp: "3h ago",
        iconColor: "text-emerald-300",
        iconBg: "bg-emerald-500/15",
    },
    {
        id: "5",
        icon: Settings,
        title: "Workspace settings updated",
        description: "Default model changed to Claude Sonnet",
        timestamp: "Yesterday",
        iconColor: "text-zinc-300",
        iconBg: "bg-zinc-500/15",
    },
];

export default function ActivityFeed() {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:border-zinc-700">
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-base font-semibold text-zinc-100">
                    Recent Activity
                </h2>
                <span className="text-xs text-zinc-500">Last 24 hours</span>
            </div>

            <div className="relative flex flex-col gap-1">
                <div
                    className="absolute bottom-2 left-[19px] top-2 w-px bg-zinc-800"
                    aria-hidden
                />

                {activities.map((activity) => {
                    const Icon = activity.icon;
                    return (
                        <div
                            key={activity.id}
                            className="group relative flex gap-4 rounded-xl p-2.5 transition-all duration-300 hover:bg-zinc-800/40"
                        >
                            <div
                                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-4 ring-zinc-900 transition-transform duration-300 group-hover:scale-110 ${activity.iconBg}`}
                            >
                                <Icon className={`h-4 w-4 ${activity.iconColor}`} />
                            </div>

                            <div className="flex flex-1 flex-col gap-0.5 pt-0.5">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-sm font-medium text-zinc-100">
                                        {activity.title}
                                    </p>
                                    <span className="shrink-0 text-xs text-zinc-500">
                                        {activity.timestamp}
                                    </span>
                                </div>
                                <p className="text-xs text-zinc-500">
                                    {activity.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}