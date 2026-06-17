import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

  const leadsColl = await getCollection("leads");

  // Daily leads (last 30 days)
  const recentLeads = await leadsColl
    .find({ createdAt: { $gte: thirtyDaysAgo } })
    .project({ createdAt: 1, status: 1 })
    .sort({ createdAt: 1 })
    .toArray();

  const dailyMap: Record<string, { date: string; count: number; replied: number; pending: number }> = {};
  recentLeads.forEach((lead) => {
    const day = lead.createdAt.toISOString().split("T")[0];
    if (!dailyMap[day]) {
      dailyMap[day] = { date: day, count: 0, replied: 0, pending: 0 };
    }
    dailyMap[day].count++;
    if (lead.status === "replied") dailyMap[day].replied++;
    else dailyMap[day].pending++;
  });
  const daily = Object.values(dailyMap);

  // Monthly leads (last 12 months)
  const allLeads = await leadsColl
    .find({ createdAt: { $gte: twelveMonthsAgo } })
    .project({ createdAt: 1, status: 1 })
    .toArray();

  const monthlyMap: Record<string, { month: string; count: number; replied: number; pending: number }> = {};
  allLeads.forEach((lead) => {
    const month = lead.createdAt.toISOString().slice(0, 7);
    if (!monthlyMap[month]) {
      monthlyMap[month] = { month, count: 0, replied: 0, pending: 0 };
    }
    monthlyMap[month].count++;
    if (lead.status === "replied") monthlyMap[month].replied++;
    else monthlyMap[month].pending++;
  });
  const monthly = Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month));

  return NextResponse.json({ daily, monthly });
}
