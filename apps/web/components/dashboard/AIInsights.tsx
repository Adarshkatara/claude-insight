"use client";

import { Brain, TrendingUp, Sparkles } from "lucide-react";

export default function AIInsights() {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <div className="mb-6 flex items-center gap-3">
                <Brain className="text-violet-500" />
                <h2 className="text-xl font-bold text-white">
                    AI Insights
                </h2>
            </div>

            <div className="space-y-4">
                <div className="rounded-xl bg-zinc-800 p-4">
                    <div className="mb-2 flex items-center gap-2">
                        <TrendingUp
                            size={18}
                            className="text-green-400"
                        />
                        <span className="font-semibold">
                            Productivity
                        </span>
                    </div>

                    <p className="text-sm text-zinc-400">
                        Your Claude usage increased by 18% this week.
                    </p>
                </div>

                <div className="rounded-xl bg-zinc-800 p-4">
                    <div className="mb-2 flex items-center gap-2">
                        <Sparkles
                            size={18}
                            className="text-yellow-400"
                        />
                        <span className="font-semibold">
                            Recommendation
                        </span>
                    </div>

                    <p className="text-sm text-zinc-400">
                        Most of your conversations are coding related. Consider organizing them into projects.
                    </p>
                </div>

                <div className="rounded-xl bg-zinc-800 p-4">
                    <h3 className="font-semibold">
                        Estimated Monthly Usage
                    </h3>

                    <p className="mt-2 text-3xl font-bold text-violet-400">
                        1.8M Tokens
                    </p>
                </div>
            </div>
        </div>
    );
}