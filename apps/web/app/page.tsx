import DashboardLayout from "../components/layout/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import UsageChart from "../components/dashboard/UsageChart";
import AIInsights from "../components/dashboard/AIInsights";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import ConversationCard from "../components/dashboard/ConversationCard";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Prompts Today" value="24" />
        <StatCard title="Estimated Tokens" value="156K" />
        <StatCard title="Usage" value="42%" />
        <StatCard title="Reset Timer" value="5h 00m" />
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <UsageChart />
        </div>

        <AIInsights />
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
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

        <ActivityFeed />
      </div>
    </DashboardLayout>
  );
}