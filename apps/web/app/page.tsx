"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { CreditDashboard } from "@repo/ui/credit-dashboard";

interface AnalysisLog {
  id: string;
  level: "ERROR" | "WARNING" | "INFO";
  rule: string;
  location: string;
  message: string;
  timestamp: string;
  status: "Flagged" | "Resolved" | "Ignored";
}

interface ProjectHealth {
  score: number;
  scannedFiles: number;
  openIssues: {
    critical: number;
    warning: number;
    info: number;
  };
  lastScanTime: string;
}

export default function Home() {
  // Mock logs state to allow additions on scan
  const [logs, setLogs] = useState<AnalysisLog[]>([
    {
      id: "log-1",
      level: "ERROR",
      rule: "hardcoded-credentials-leak",
      location: "apps/extension/background.ts:24",
      message: "Exposed API Access Token found in Chrome runtime config payload.",
      timestamp: "5 minutes ago",
      status: "Flagged",
    },
    {
      id: "log-2",
      level: "WARNING",
      rule: "unsafe-eval-usage",
      location: "apps/extension/background.ts:108",
      message: "Avoid using eval() or dynamic Function constructors in service workers.",
      timestamp: "12 minutes ago",
      status: "Flagged",
    },
    {
      id: "log-3",
      level: "WARNING",
      rule: "sql-injection-risk",
      location: "apps/web/app/api/credits/route.ts:18",
      message: "Concatenated parameter detected in query string build utility.",
      timestamp: "1 hour ago",
      status: "Resolved",
    },
    {
      id: "log-4",
      level: "INFO",
      rule: "deprecated-module-import",
      location: "apps/web/next.config.js:2",
      message: "Module export configurations can be refactored to next.config.ts.",
      timestamp: "1 day ago",
      status: "Ignored",
    },
  ]);

  const [projectHealth, setProjectHealth] = useState<ProjectHealth>({
    score: 92,
    scannedFiles: 142,
    openIssues: {
      critical: 1,
      warning: 1,
      info: 1,
    },
    lastScanTime: "5 minutes ago",
  });

  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Trigger interactive static analysis scan simulation
  const handleScanWorkspace = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isScanning) {
      interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsScanning(false);
            
            // Add a new scan log at the top of the feed
            const newLog: AnalysisLog = {
              id: `log-${Date.now()}`,
              level: "INFO",
              rule: "workspace-scanner-complete",
              location: "workspace-root",
              message: "Workspace scan completed successfully. No new vulnerabilities found.",
              timestamp: "Just now",
              status: "Resolved",
            };

            setLogs((prevLogs) => [newLog, ...prevLogs]);

            // Improve project health scores slightly
            setProjectHealth((prevHealth) => ({
              ...prevHealth,
              score: 95,
              scannedFiles: prevHealth.scannedFiles + 4, // 4 new files scanned
              lastScanTime: "Just now",
            }));
            
            return 100;
          }
          return prev + 10;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  return (
    <DashboardLayout>
      {/* Upper Grid Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Side: Credit Dashboard (Spans 2 columns on large screens) */}
        <div className="lg:col-span-2">
          <CreditDashboard />
        </div>

        {/* Right Side: Quick Actions & Project Health */}
        <div className="flex flex-col gap-6">
          {/* Quick Actions Panel */}
          <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 transition duration-300 hover:border-zinc-700">
            <h3 className="text-base font-semibold text-zinc-100 mb-4">Quick Developer Actions</h3>
            <div className="space-y-3">
              {/* Scan Workspace */}
              <button
                onClick={handleScanWorkspace}
                disabled={isScanning}
                className="w-full flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-3 hover:border-violet-500/40 hover:bg-zinc-900/60 hover:text-violet-400 text-zinc-300 text-sm font-medium transition duration-200 disabled:opacity-60"
              >
                <div className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>{isScanning ? "Scanning Workspace..." : "Scan Workspace"}</span>
                </div>
                <span className="text-2xs text-zinc-500 font-normal">Static Analysis</span>
              </button>

              {/* Progress bar overlay for running scans */}
              {isScanning && (
                <div className="px-1 py-1 bg-zinc-950/40 rounded-lg border border-zinc-850">
                  <div className="flex items-center justify-between text-2xs text-zinc-400 mb-1 px-1">
                    <span>Checking code security patterns...</span>
                    <span>{scanProgress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500 transition-all duration-150" style={{ width: `${scanProgress}%` }} />
                  </div>
                </div>
              )}

              {/* Generate API Key */}
              <button
                onClick={() => alert("API Token Generation process invoked. Secret token copied to local keychain mock.")}
                className="w-full flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-3 hover:border-violet-500/40 hover:bg-zinc-900/60 hover:text-violet-400 text-zinc-300 text-sm font-medium transition duration-200"
              >
                <div className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m0 0a2 2 0 01-2 2m2-2a2 2 0 00-2-2m2 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9v2m0 0H7m2 0h2m-2 4h.01M3 21h18" />
                  </svg>
                  <span>Generate API Token</span>
                </div>
                <span className="text-2xs text-zinc-500 font-normal">Credits / Auth</span>
              </button>

              {/* Audit Security Policies */}
              <button
                onClick={() => alert("Triggering automated security compliance checks on Turborepo modules...")}
                className="w-full flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-3 hover:border-violet-500/40 hover:bg-zinc-900/60 hover:text-violet-400 text-zinc-300 text-sm font-medium transition duration-200"
              >
                <div className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>Audit Security</span>
                </div>
                <span className="text-2xs text-zinc-500 font-normal">Compliance</span>
              </button>
            </div>
          </div>

          {/* Project Health Summary */}
          <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 transition duration-300 hover:border-zinc-700">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-zinc-100">Project Health</h3>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                  <circle cx="4" cy="4" r="3" />
                </svg>
                Healthy
              </span>
            </div>

            {/* Health Score Ring representation */}
            <div className="mt-5 flex items-center gap-4">
              <div className="relative flex items-center justify-center">
                <svg className="h-16 w-16 transform -rotate-90">
                  <circle
                    className="text-zinc-800"
                    strokeWidth="5"
                    stroke="currentColor"
                    fill="transparent"
                    r="26"
                    cx="32"
                    cy="32"
                  />
                  <circle
                    className="text-violet-500 transition-all duration-500"
                    strokeWidth="5"
                    strokeDasharray={2 * Math.PI * 26}
                    strokeDashoffset={2 * Math.PI * 26 * (1 - projectHealth.score / 100)}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="26"
                    cx="32"
                    cy="32"
                  />
                </svg>
                <span className="absolute text-base font-black text-white">{projectHealth.score}%</span>
              </div>

              <div>
                <p className="text-xs font-medium text-zinc-400">Total Scanned Files</p>
                <p className="text-lg font-black text-zinc-200">{projectHealth.scannedFiles}</p>
                <p className="text-3xs text-zinc-500 mt-0.5">Last updated: {projectHealth.lastScanTime}</p>
              </div>
            </div>

            {/* Micro Breakdown of issues */}
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-zinc-850 pt-4 text-center">
              <div>
                <p className="text-2xs font-semibold text-rose-400">Critical</p>
                <p className="mt-1 text-sm font-black text-zinc-200">{projectHealth.openIssues.critical}</p>
              </div>
              <div>
                <p className="text-2xs font-semibold text-amber-400">Warnings</p>
                <p className="mt-1 text-sm font-black text-zinc-200">{projectHealth.openIssues.warning}</p>
              </div>
              <div>
                <p className="text-2xs font-semibold text-blue-400">Logs/Info</p>
                <p className="mt-1 text-sm font-black text-zinc-200">{projectHealth.openIssues.info}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Static Code Analysis Logs section */}
      <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-zinc-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-zinc-100">Static Code Analysis Logs</h2>
            <p className="text-xs text-zinc-500">Early vulnerability scanner patterns & build artifacts</p>
          </div>
          <span className="text-2xs text-zinc-400 bg-zinc-950/60 border border-zinc-800 px-3 py-1.5 rounded-lg font-medium">
            Active Ruleset: v1.4.0 (Recommended)
          </span>
        </div>

        {/* Logs Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-300">
            <thead className="text-2xs font-semibold text-zinc-500 uppercase tracking-wider border-b border-zinc-800">
              <tr>
                <th className="pb-3 pl-4">Threat Level</th>
                <th className="pb-3">Vulnerability Rule</th>
                <th className="pb-3">Target Location</th>
                <th className="pb-3">Description</th>
                <th className="pb-3">Detected</th>
                <th className="pb-3 pr-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-850">
              {logs.map((log) => (
                <tr key={log.id} className="transition hover:bg-zinc-950/30">
                  <td className="py-4 pl-4 font-semibold">
                    {log.level === "ERROR" ? (
                      <span className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-2 py-0.5 text-2xs font-bold text-rose-400 border border-rose-500/10">
                        ERROR
                      </span>
                    ) : log.level === "WARNING" ? (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 text-2xs font-bold text-amber-400 border border-amber-500/10">
                        WARNING
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded bg-blue-500/10 px-2 py-0.5 text-2xs font-bold text-blue-400 border border-blue-500/10">
                        INFO
                      </span>
                    )}
                  </td>
                  <td className="py-4 font-mono text-xs text-zinc-300 font-semibold">{log.rule}</td>
                  <td className="py-4 text-zinc-400">
                    <span className="font-mono text-xs bg-zinc-950/50 px-2 py-1 rounded border border-zinc-850 text-zinc-300">
                      {log.location}
                    </span>
                  </td>
                  <td className="py-4 text-zinc-300 text-xs max-w-sm truncate">{log.message}</td>
                  <td className="py-4 text-zinc-500 text-xs">{log.timestamp}</td>
                  <td className="py-4 pr-4 text-right">
                    {log.status === "Flagged" ? (
                      <span className="inline-flex items-center gap-1 text-rose-400 font-semibold text-xs">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 8v4M12 16h.01" />
                        </svg>
                        Flagged
                      </span>
                    ) : log.status === "Resolved" ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold text-xs">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Resolved
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-zinc-500 font-semibold text-xs">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                        </svg>
                        Ignored
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}