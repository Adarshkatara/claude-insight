// components/dashboard/AIInsights.tsx
"use client";

import { Brain, TrendingUp, Zap, Sparkles } from "lucide-react";

interface ScoreItemProps {
    label: string;
    value: number;
    suffix?: string;
    color: string;
}

function ScoreItem({ label, value, suffix = "", color }: ScoreItemProps) {
    return (
        <div className="flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-950/50 p-4 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/80">
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{label}</span>
                <span className="text-xs font-semibold" style={{ color }}>
                    {value}
                    {suffix}
                </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                        width: `${Math.min(value, 100)}%`,
                        backgroundColor: color,
                    }}
                />
            </div>
        </div>
    );
}

export default function AIInsights() {
    const aiHealthScore = 92;
    const productivityScore = 78;
    const tokenForecast = 1.42; // millions

    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:border-zinc-700">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]/10 ring-1 ring-[#7C3AED]/30">
                        <Brain className="h-5 w-5 text-[#7C3AED]" />
                    </div>
                    <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                            AI Insights
                        </h2>
                        <p className="text-xs text-zinc-500">Generated from your usage</p>
                    </div>
                </div>
                <span className="flex items-center gap-1 rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-2.5 py-1 text-xs font-medium text-violet-300">
                    <Sparkles className="h-3 w-3" />
                    94% confidence
                </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <ScoreItem
                    label="AI Health Score"
                    value={aiHealthScore}
                    suffix="/100"
                    color="#7C3AED"
                />
                <ScoreItem
                    label="Productivity Score"
                    value={productivityScore}
                    suffix="/100"
                    color="#22D3EE"
                />
            </div>

            <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950/50 p-4 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/80">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-amber-400" />
                        <span className="text-xs font-medium text-zinc-400">
                            Monthly Token Forecast
                        </span>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
                        <TrendingUp className="h-3 w-3" />
                        +12%
                    </span>
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-zinc-100">
                    {tokenForecast}M
                    <span className="ml-1 text-sm font-normal text-zinc-500">
                        tokens projected
                    </span>
                </p>
            </div>

            <div className="mt-4 rounded-xl border border-[#7C3AED]/20 bg-gradient-to-br from-[#7C3AED]/10 via-zinc-950/50 to-zinc-950/50 p-4">
                <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED]/20">
                        <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-zinc-100">
                            Recommendation
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                            Switch frequent short prompts to a lighter model to cut token
                            spend by an estimated 18% without losing output quality.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}