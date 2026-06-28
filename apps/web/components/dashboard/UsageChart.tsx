"use client";

import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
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
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="mb-6 text-xl font-bold text-white">
                Weekly Token Usage
            </h2>

            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <XAxis
                            dataKey="day"
                            stroke="#71717a"
                        />

                        <YAxis
                            stroke="#71717a"
                        />

                        <Tooltip />

                        <Line
                            type="monotone"
                            dataKey="tokens"
                            stroke="#8b5cf6"
                            strokeWidth={3}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}