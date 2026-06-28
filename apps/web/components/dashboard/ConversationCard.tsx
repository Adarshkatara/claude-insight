"use client";

import { ArrowUpRight, Clock, Cpu } from "lucide-react";

type ClaudeModel = "Sonnet" | "Opus";
type ConversationStatus = "active" | "archived" | "completed";

interface ConversationCardProps {
    title: string;
    lastUpdated: string;
    model?: ClaudeModel;
    status?: ConversationStatus;
    onOpen?: () => void;
}

const modelStyles: Record<ClaudeModel, string> = {
    Sonnet: "bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30",
    Opus: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30",
};

const statusStyles: Record<
    ConversationStatus,
    { dot: string; text: string }
> = {
    active: {
        dot: "bg-emerald-400",
        text: "text-emerald-300",
    },
    archived: {
        dot: "bg-zinc-500",
        text: "text-zinc-400",
    },
    completed: {
        dot: "bg-cyan-400",
        text: "text-cyan-300",
    },
};

export default function ConversationCard({
    title,
    lastUpdated,
    model = "Sonnet",
    status = "active",
    onOpen,
}: ConversationCardProps) {
    const statusStyle = statusStyles[status];
    const modelStyle = modelStyles[model];

    return (
        <div className="group rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition-all hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/10">
            <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-white">{title}</h3>

                <span
                    className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs ${statusStyle.text}`}
                >
                    <span className={`h-2 w-2 rounded-full ${statusStyle.dot}`} />
                    {status}
                </span>
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">
                <Clock className="h-4 w-4" />
                Updated {lastUpdated}
            </div>

            <div className="mt-5 flex items-center justify-between">
                <span
                    className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${modelStyle}`}
                >
                    <Cpu className="h-3 w-3" />
                    Claude {model}
                </span>

                <button
                    onClick={onOpen}
                    className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-500"
                >
                    Open
                    <ArrowUpRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}