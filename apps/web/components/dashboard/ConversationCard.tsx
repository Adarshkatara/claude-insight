type ConversationCardProps = {
    title: string;
    time: string;
};

export default function ConversationCard({
    title,
    time,
}: ConversationCardProps) {
    return (
        <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-purple-500">
            <div>
                <h3 className="font-semibold text-white">
                    {title}
                </h3>

                <p className="mt-1 text-sm text-zinc-500">
                    {time}
                </p>
            </div>

            <button className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium transition hover:bg-purple-500">
                Open
            </button>
        </div>
    );
}