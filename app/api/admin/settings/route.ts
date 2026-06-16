import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import bcrypt from "bcrypt";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const settings = await db.settings.findFirst();
  const admin = await db.admin.findUnique({
    where: { username: (session.user as any).name },
    select: { username: true, needsPasswordChange: true },
  });

  return NextResponse.json({ settings, admin });
}

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { type } = body;

  if (type === "password") {
    const { currentPassword, newPassword } = body;
    const admin = await db.admin.findUnique({
      where: { username: (session.user as any).name },
    });

    if (!admin) {
      return NextResponse.json({ error: "Admin not found" }, { status: 404 });
    }

    const match = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!match) {
      return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
    }

    const hash = await bcrypt.hash(newPassword, 12);
    await db.admin.update({
      where: { id: admin.id },
      data: { passwordHash: hash, needsPasswordChange: false },
    });

    return NextResponse.json({ success: true });
  }

  if (type === "settings") {
    const { whatsappTemplate, autoMessagingEnabled } = body;
    const settings = await db.settings.findFirst();

    if (!settings) {
      return NextResponse.json({ error: "Settings not found" }, { status: 404 });
    }

    await db.settings.update({
      where: { id: settings.id },
      data: { whatsappTemplate, autoMessagingEnabled },
    });

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid type" }, { status: 400 });
}
