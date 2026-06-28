type StatCardProps = {
    title: string;
    value: string;
};

export default function StatCard({
    title,
    value,
}: StatCardProps) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/10">
            <p className="text-sm text-zinc-400">
                {title}
            </p>

            <h2 className="mt-3 text-4xl font-bold">
                {value}
            </h2>
        </div>
    );
}