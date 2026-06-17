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
    const { getCollection } = await import("@/lib/db");
    const queueColl = await getCollection("whatsapp_queue");

    const pendingCount = await queueColl.countDocuments({ sent: false });
    const sentCount = await queueColl.countDocuments({ sent: true });

    return NextResponse.json({
      status: whatsappService.status,
      qr: whatsappService.qrCode,
      pendingCount,
      sentCount,
    });
  } catch (error) {
    return NextResponse.json({
      status: "DISCONNECTED",
      qr: null,
      pendingCount: 0,
      sentCount: 0,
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
      await whatsappService.disconnect();
      return NextResponse.json({ success: true, message: "Disconnected" });
    }

    if (action === "reconnect") {
      whatsappService.initialize();
      return NextResponse.json({ success: true, message: "Reconnecting..." });
    }

    if (action === "process_queue") {
      whatsappService.processQueue().catch((err) =>
        console.error("[WhatsApp API] Manual queue run error:", err)
      );
      return NextResponse.json({ success: true, message: "Queue processing started" });
    }

    if (action === "retry_failed") {
      const { getCollection } = await import("@/lib/db");
      const queueColl = await getCollection("whatsapp_queue");

      // Reset attempts and errors for all unsent messages so they can be tried again
      await queueColl.updateMany(
        { sent: false },
        {
          $set: {
            attempts: 0,
            error: null,
          },
        }
      );

      // Trigger immediate queue run
      whatsappService.processQueue().catch((err) =>
        console.error("[WhatsApp API] Manual queue run error after reset:", err)
      );

      return NextResponse.json({ success: true, message: "Failed messages reset for retry" });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error: any) {
    console.error("WhatsApp action error:", error?.message || error);
    return NextResponse.json(
      { error: "WhatsApp service error: " + (error?.message || "Unknown") },
      { status: 500 }
    );
  }
}
