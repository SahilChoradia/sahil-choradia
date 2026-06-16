import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { whatsappService } = await import("@/lib/whatsapp");
    return NextResponse.json({
      status: whatsappService.status,
      qr: whatsappService.qrCode,
    });
  } catch (error) {
    return NextResponse.json({
      status: "DISCONNECTED",
      qr: null,
      error: "WhatsApp service unavailable",
    });
  }
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { action } = await request.json();

  try {
    const { whatsappService } = await import("@/lib/whatsapp");

    if (action === "disconnect") {
      await whatsappService.client?.logout();
      return NextResponse.json({ success: true, message: "Disconnected" });
    }

    if (action === "reconnect") {
      await whatsappService.client?.initialize();
      return NextResponse.json({ success: true, message: "Reconnecting..." });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: "WhatsApp service unavailable" },
      { status: 500 }
    );
  }
}
