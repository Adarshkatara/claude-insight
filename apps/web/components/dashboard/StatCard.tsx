"use client";

import { ArrowUpRight } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string;
    change?: string;
}

export default function StatCard({
    title,
    value,
    change = "+12%",
}: StatCardProps) {
    return (
        <div className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/10">
            {/* Glow */}
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl transition-all duration-300 group-hover:bg-violet-500/20" />

            {/* Header */}
            <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-medium tracking-wide text-zinc-400 uppercase">
                    {title}
                </p>

                <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-400">
                    <ArrowUpRight size={14} />
                    {change}
                </div>
            </div>

            {/* Value */}
            <h2 className="text-5xl font-black tracking-tight text-white">
                {value}
            </h2>

            {/* Footer */}
            <p className="mt-3 text-sm text-zinc-500">
                Compared to yesterday
            </p>
        </div>
    );
}