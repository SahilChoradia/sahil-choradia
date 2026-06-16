import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [total, pending, replied, todayCount, monthlyCount] = await Promise.all([
    db.lead.count(),
    db.lead.count({ where: { status: "pending" } }),
    db.lead.count({ where: { status: "replied" } }),
    db.lead.count({ where: { createdAt: { gte: startOfDay } } }),
    db.lead.count({ where: { createdAt: { gte: startOfMonth } } }),
  ]);

  const responseRate = total > 0 ? Math.round((replied / total) * 100) : 0;

  return NextResponse.json({
    total,
    pending,
    replied,
    todayCount,
    monthlyCount,
    responseRate,
  });
}
