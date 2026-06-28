import Navbar from "../components/Navbar";
import StatCard from "../components/dashboard/StatCard";
import ConversationCard from "../components/dashboard/ConversationCard";
import UsageChart from "../components/dashboard/UsageChart";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl p-8">
        <div className="mb-10">
          <h1 className="text-5xl font-bold">
            Welcome back 👋
          </h1>

          <p className="mt-3 text-lg text-zinc-400">
            Monitor your Claude usage, conversations, and analytics in one place.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Prompts Today" value="24" />
          <StatCard title="Estimated Tokens" value="156K" />
          <StatCard title="Usage" value="42%" />
          <StatCard title="Reset Timer" value="5h 00m" />
        </div>

        <div className="mt-8">
          <UsageChart />
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-6 text-2xl font-bold">
            Recent Conversations
          </h2>

          <div className="space-y-4">
            <ConversationCard
              title="Smart Vision Project"
              time="2 minutes ago"
            />

            <ConversationCard
              title="LeetCode Practice"
              time="20 minutes ago"
            />

            <ConversationCard
              title="Resume Builder"
              time="Yesterday"
            />
          </div>
        </div>
      </main>
    </div>
  );
}