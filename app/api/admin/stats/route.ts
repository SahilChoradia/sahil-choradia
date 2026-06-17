import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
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

  const leadsColl = await getCollection("leads");
  const [total, pending, replied, todayCount, monthlyCount] = await Promise.all([
    leadsColl.countDocuments({}),
    leadsColl.countDocuments({ status: "pending" }),
    leadsColl.countDocuments({ status: "replied" }),
    leadsColl.countDocuments({ createdAt: { $gte: startOfDay } }),
    leadsColl.countDocuments({ createdAt: { $gte: startOfMonth } }),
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
