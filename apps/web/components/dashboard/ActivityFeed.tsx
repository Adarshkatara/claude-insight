"use client";

import { Clock, GitCommitHorizontal, MessageSquare } from "lucide-react";

const activities = [
    {
        icon: MessageSquare,
        title: "Started a new Claude conversation",
        time: "2 minutes ago",
    },
    {
        icon: GitCommitHorizontal,
        title: "Generated 18,200 tokens",
        time: "18 minutes ago",
    },
    {
        icon: Clock,
        title: "5-hour usage window reset",
        time: "3 hours ago",
    },
];

export default function ActivityFeed() {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="mb-6 text-xl font-bold">
                Recent Activity
            </h2>

            <div className="space-y-5">
                {activities.map((activity, index) => {
                    const Icon = activity.icon;

                    return (
                        <div
                            key={index}
                            className="flex items-start gap-4"
                        >
                            <div className="rounded-lg bg-violet-600/20 p-2">
                                <Icon
                                    size={18}
                                    className="text-violet-400"
                                />
                            </div>

                            <div>
                                <p className="font-medium">
                                    {activity.title}
                                </p>

                                <p className="text-sm text-zinc-500">
                                    {activity.time}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}