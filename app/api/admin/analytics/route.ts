import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get leads from the last 30 days for daily chart
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const leads = await db.lead.findMany({
    where: { createdAt: { gte: thirtyDaysAgo } },
    select: { createdAt: true, status: true },
    orderBy: { createdAt: "asc" },
  });

  // Daily contacts
  const dailyMap: Record<string, { date: string; count: number; replied: number; pending: number }> = {};
  leads.forEach((lead) => {
    const day = lead.createdAt.toISOString().split("T")[0];
    if (!dailyMap[day]) {
      dailyMap[day] = { date: day, count: 0, replied: 0, pending: 0 };
    }
    dailyMap[day].count++;
    if (lead.status === "replied") dailyMap[day].replied++;
    else dailyMap[day].pending++;
  });
  const daily = Object.values(dailyMap);

  // Monthly contacts (last 12 months)
  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

  const allLeads = await db.lead.findMany({
    where: { createdAt: { gte: twelveMonthsAgo } },
    select: { createdAt: true, status: true },
  });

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
