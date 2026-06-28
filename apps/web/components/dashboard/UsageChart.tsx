"use client";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

const data = [
    { day: "Mon", tokens: 12000 },
    { day: "Tue", tokens: 18000 },
    { day: "Wed", tokens: 14000 },
    { day: "Thu", tokens: 25000 },
    { day: "Fri", tokens: 22000 },
    { day: "Sat", tokens: 28000 },
    { day: "Sun", tokens: 32000 },
];

export default function UsageChart() {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">
                        Weekly Token Usage
                    </h2>

                    <p className="mt-1 text-sm text-zinc-500">
                        Your Claude activity over the last 7 days
                    </p>
                </div>

                <div className="flex gap-2">
                    <button className="rounded-lg bg-violet-600 px-3 py-1.5 text-sm font-medium">
                        7D
                    </button>

                    <button className="rounded-lg bg-zinc-800 px-3 py-1.5 text-sm text-zinc-400 hover:bg-zinc-700">
                        30D
                    </button>

                    <button className="rounded-lg bg-zinc-800 px-3 py-1.5 text-sm text-zinc-400 hover:bg-zinc-700">
                        90D
                    </button>
                </div>
            </div>

            <ResponsiveContainer width="100%" height={340}>
                <LineChart data={data}>
                    <CartesianGrid
                        stroke="#27272A"
                        strokeDasharray="3 3"
                    />

                    <XAxis
                        dataKey="day"
                        stroke="#71717A"
                    />

                    <YAxis
                        stroke="#71717A"
                    />

                    <Tooltip
                        contentStyle={{
                            background: "#18181B",
                            border: "1px solid #3F3F46",
                            borderRadius: "12px",
                            color: "white",
                        }}
                    />

                    <Line
                        type="monotone"
                        dataKey="tokens"
                        stroke="#7C3AED"
                        strokeWidth={4}
                        dot={{
                            fill: "#7C3AED",
                            strokeWidth: 2,
                            r: 5,
                        }}
                        activeDot={{
                            r: 8,
                        }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}