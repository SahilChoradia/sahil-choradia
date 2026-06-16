"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Clock,
  CheckCircle2,
  CalendarDays,
  CalendarRange,
  TrendingUp,
} from "lucide-react";

interface Stats {
  total: number;
  pending: number;
  replied: number;
  todayCount: number;
  monthlyCount: number;
  responseRate: number;
}

const statCards = [
  { key: "total", label: "Total Leads", icon: Users, gradient: "from-blue-500 to-indigo-600" },
  { key: "pending", label: "Pending Leads", icon: Clock, gradient: "from-amber-500 to-orange-600" },
  { key: "replied", label: "Replied Leads", icon: CheckCircle2, gradient: "from-emerald-500 to-green-600" },
  { key: "todayCount", label: "Today's Leads", icon: CalendarDays, gradient: "from-cyan-500 to-blue-600" },
  { key: "monthlyCount", label: "Monthly Leads", icon: CalendarRange, gradient: "from-violet-500 to-purple-600" },
  { key: "responseRate", label: "Response Rate", icon: TrendingUp, gradient: "from-pink-500 to-rose-600", suffix: "%" },
];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100">Dashboard</h1>
        <p className="mt-1 text-slate-400">Welcome back. Here&apos;s your lead overview.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card) => (
          <div
            key={card.key}
            className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-slate-700"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 transition-opacity group-hover:opacity-5`} />
            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-400">{card.label}</p>
                <div className={`rounded-lg bg-gradient-to-br ${card.gradient} p-2`}>
                  <card.icon className="h-4 w-4 text-white" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-100">
                {loading ? (
                  <span className="inline-block h-8 w-16 animate-pulse rounded bg-slate-800" />
                ) : (
                  <>
                    {stats?.[card.key as keyof Stats] ?? 0}
                    {card.suffix || ""}
                  </>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Leads */}
      <RecentLeads />
    </div>
  );
}

function RecentLeads() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/leads?limit=5")
      .then((r) => r.json())
      .then((data) => setLeads(data.leads || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50">
      <div className="border-b border-slate-800 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-100">Recent Leads</h2>
      </div>
      <div className="divide-y divide-slate-800">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 px-6 py-4">
              <div className="h-10 w-10 animate-pulse rounded-full bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 animate-pulse rounded bg-slate-800" />
                <div className="h-3 w-48 animate-pulse rounded bg-slate-800" />
              </div>
            </div>
          ))
        ) : leads.length === 0 ? (
          <div className="px-6 py-12 text-center text-slate-500">
            No leads yet. Share your portfolio to get started!
          </div>
        ) : (
          leads.map((lead: any) => (
            <div key={lead.id} className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-sm font-bold text-white">
                  {lead.name?.charAt(0)?.toUpperCase() || "?"}
                </div>
                <div>
                  <p className="font-medium text-slate-200">{lead.name}</p>
                  <p className="text-sm text-slate-500">{lead.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    lead.status === "replied"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-amber-500/10 text-amber-400"
                  }`}
                >
                  {lead.status}
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
