"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

interface DailyData {
  date: string;
  count: number;
  replied: number;
  pending: number;
}

interface MonthlyData {
  month: string;
  count: number;
  replied: number;
  pending: number;
}

const COLORS = ["#6366f1", "#f59e0b"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-sm shadow-xl">
      <p className="font-medium text-slate-200">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} style={{ color: entry.color }} className="mt-1">
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
};

export default function AnalyticsPage() {
  const [daily, setDaily] = useState<DailyData[]>([]);
  const [monthly, setMonthly] = useState<MonthlyData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then((r) => r.json())
      .then((data) => {
        setDaily(data.daily || []);
        setMonthly(data.monthly || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalReplied = monthly.reduce((s, m) => s + m.replied, 0);
  const totalPending = monthly.reduce((s, m) => s + m.pending, 0);
  const pieData = [
    { name: "Replied", value: totalReplied },
    { name: "Pending", value: totalPending },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-100">Analytics</h1>
          <p className="mt-1 text-slate-400">Loading chart data...</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-xl border border-slate-800 bg-slate-900/50" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100">Analytics</h1>
        <p className="mt-1 text-slate-400">Visualize your lead performance over time.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Daily Contacts */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">Daily Contacts (30 days)</h2>
          {daily.length === 0 ? (
            <div className="flex h-60 items-center justify-center text-slate-500">No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={daily}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickFormatter={(v) => v.slice(5)} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="count" stroke="#6366f1" fillOpacity={1} fill="url(#colorCount)" name="Contacts" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Monthly Contacts */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">Monthly Contacts</h2>
          {monthly.length === 0 ? (
            <div className="flex h-60 items-center justify-center text-slate-500">No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickFormatter={(v) => v.slice(5)} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="replied" fill="#10b981" name="Replied" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#f59e0b" name="Pending" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Reply Rate Pie */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">Reply Rate</h2>
          {totalReplied + totalPending === 0 ? (
            <div className="flex h-60 items-center justify-center text-slate-500">No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Pending vs Replied Bar */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">Pending vs Replied</h2>
          {monthly.length === 0 ? (
            <div className="flex h-60 items-center justify-center text-slate-500">No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthly} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="month" type="category" stroke="#64748b" fontSize={12} width={60} tickFormatter={(v) => v.slice(5)} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="replied" fill="#6366f1" name="Replied" radius={[0, 4, 4, 0]} />
                <Bar dataKey="pending" fill="#f59e0b" name="Pending" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
