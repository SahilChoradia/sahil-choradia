import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import bcrypt from "bcrypt";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [settingsColl, adminsColl] = await Promise.all([
    getCollection("settings"),
    getCollection("admins"),
  ]);

  const settings = await settingsColl.findOne({});
  const admin = await adminsColl.findOne(
    { username: (session.user as any).name },
    { projection: { username: 1, needsPasswordChange: 1 } }
  );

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
    const adminsColl = await getCollection("admins");
    const admin = await adminsColl.findOne({ username: (session.user as any).name });

    if (!admin) {
      return NextResponse.json({ error: "Admin not found" }, { status: 404 });
    }

    const match = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!match) {
      return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
    }

    const hash = await bcrypt.hash(newPassword, 12);
    await adminsColl.updateOne(
      { _id: admin._id },
      { $set: { passwordHash: hash, needsPasswordChange: false, updatedAt: new Date() } }
    );

    return NextResponse.json({ success: true });
  }

  if (type === "settings") {
    const { whatsappTemplate, autoMessagingEnabled } = body;
    const settingsColl = await getCollection("settings");
    await settingsColl.updateOne(
      {},
      { $set: { whatsappTemplate, autoMessagingEnabled, updatedAt: new Date() } }
    );
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid type" }, { status: 400 });
}
