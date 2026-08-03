"use client";

import { useEffect, useState } from "react";

export interface CreditUsageBreakdown {
  category: string;
  percentage: number;
  cost: number;
}

export interface CreditStatus {
  totalCredits: number;
  usedCredits: number;
  remainingCredits: number;
  percentageUsed: number;
  percentageRemaining: number;
  tier: "Developer" | "Team" | "Enterprise";
  expirationDate: string;
  tokenStatus: "Active" | "Warning" | "Expired";
  tokenStatusMessage: string;
  usageBreakdown: CreditUsageBreakdown[];
  billingAlert: boolean;
  billingAlertMessage: string;
}

export function CreditDashboard() {
  const [data, setData] = useState<CreditStatus | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchCredits = async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await fetch("/api/credits");
      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }
      const result: CreditStatus = await response.json();
      setData(result);
    } catch (err: unknown) {
      console.error("Failed to load credits:", err);
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred while fetching credit data."
      );
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchCredits();
  }, []);

  const handleManageBilling = () => {
    alert("Billing Management console is only available on cloud deployments. Standard Developer billing portal redirection is simulated.");
  };

  if (loading) {
    return (
      <div className="flex min-h-[350px] w-full flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 text-center backdrop-blur-sm">
        <svg
          className="h-10 w-10 animate-spin text-violet-500"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <p className="mt-4 text-sm text-zinc-400">Loading Antigravity credits & resources...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[350px] w-full flex-col items-center justify-center rounded-2xl border border-rose-900/30 bg-rose-950/10 p-6 text-center backdrop-blur-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/10 ring-1 ring-rose-500/30 text-rose-400 mb-4">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-rose-200">Failed to Retrieve Credits</h3>
        <p className="mt-2 max-w-md text-sm text-rose-300/80">{error}</p>
        <button
          onClick={() => fetchCredits()}
          className="mt-5 rounded-xl bg-rose-950/40 border border-rose-500/30 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-900/40 hover:text-white transition duration-200"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!data) return null;

  const isLowCredits = data.percentageRemaining < 20;
  const progressColorClass = isLowCredits ? "bg-rose-500" : "bg-emerald-500";
  const progressTextClass = isLowCredits ? "text-rose-400" : "text-emerald-400";
  
  const formattedExpiration = new Date(data.expirationDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 shadow-xl transition-all duration-300 hover:border-zinc-700">
      {/* Background Glow */}
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-violet-600/5 blur-3xl" />

      {/* Header Info */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 ring-1 ring-violet-500/30 text-violet-400">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-semibold text-zinc-100">Antigravity Credits</h3>
            <p className="text-xs text-zinc-500">Resource usage & billing account</p>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-violet-500/10 px-2.5 py-0.5 text-xs font-semibold text-violet-300 border border-violet-500/20">
            {data.tier} Tier
          </span>
          {data.tokenStatus === "Warning" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-300 border border-amber-500/20">
              <svg className="h-3.5 w-3.5 text-amber-400 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Token Warning
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300 border border-emerald-500/20">
              Token Active
            </span>
          )}
        </div>
      </div>

      {/* Credit Balance Display */}
      <div className="mt-8 flex items-baseline justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Remaining Balance</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-5xl font-black tracking-tight text-white">
              ${data.remainingCredits.toFixed(2)}
            </span>
            <span className="text-sm font-medium text-zinc-500">
              / ${data.totalCredits.toFixed(2)} allocated
            </span>
          </div>
        </div>

        {/* Refresh Loader */}
        {isRefreshing && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-violet-400">
            <svg className="h-3.5 w-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Updating...
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-2">
          <span>Credit Utilization</span>
          <span className={`font-bold ${progressTextClass}`}>
            {data.percentageRemaining}% remaining ({data.percentageUsed}% used)
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-zinc-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColorClass}`}
            style={{ width: `${data.percentageUsed}%` }}
          />
        </div>
      </div>

      {/* Billing Warnings & Notifications */}
      {data.billingAlert && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-rose-950 bg-rose-950/20 p-4 text-rose-300">
          <svg className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <h4 className="text-sm font-semibold">Low Balance Alert</h4>
            <p className="mt-1 text-xs leading-relaxed text-rose-400/90">{data.billingAlertMessage}</p>
          </div>
        </div>
      )}

      {/* Resource Cost Breakdown */}
      <div className="mt-6 border-t border-zinc-850 pt-5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4">Usage Breakdown</h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {data.usageBreakdown.map((item) => (
            <div
              key={item.category}
              className="rounded-xl border border-zinc-850 bg-zinc-950/30 p-3 transition hover:border-zinc-800"
            >
              <p className="text-2xs font-medium text-zinc-500 truncate">{item.category}</p>
              <p className="mt-1.5 text-base font-bold text-zinc-200">${item.cost.toFixed(2)}</p>
              <div className="mt-2 flex items-center gap-1.5">
                <div className="h-1 flex-1 rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full bg-violet-500" style={{ width: `${item.percentage}%` }} />
                </div>
                <span className="text-2xs font-semibold text-zinc-400">{item.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Expiration details */}
      <div className="mt-5 flex items-center justify-between text-2xs text-zinc-500">
        <span>Expiration Date: {formattedExpiration}</span>
        <span>{data.tokenStatusMessage}</span>
      </div>

      {/* Buttons Actions */}
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <button
          onClick={() => fetchCredits(true)}
          disabled={isRefreshing}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-2.5 text-sm font-semibold text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900 hover:text-white transition duration-200 disabled:opacity-50"
        >
          <svg
            className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H18" />
          </svg>
          Refresh Balance
        </button>
        <button
          onClick={handleManageBilling}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 active:scale-98 transition duration-200"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Manage Billing
        </button>
      </div>
    </div>
  );
}
