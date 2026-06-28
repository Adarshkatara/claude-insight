import { BarChart3, Settings, Moon } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-violet-600 p-2">
                        <BarChart3 className="h-5 w-5 text-white" />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-white">
                            Claude Insight
                        </h1>

                        <p className="text-xs text-zinc-400">
                            Analytics Dashboard
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Moon className="h-5 w-5 text-zinc-400 cursor-pointer" />
                    <Settings className="h-5 w-5 text-zinc-400 cursor-pointer" />

                    <div className="h-10 w-10 rounded-full bg-violet-600" />
                </div>
            </div>
        </nav>
    );
}