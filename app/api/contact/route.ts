import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone number is required"),
  company: z.string().optional().default(""),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const DEFAULT_TEMPLATE =
  "Hello {name},\n\nThanks for contacting Sahil Choradia.\n\nYour message has been received. Sahil will get back to you shortly.\n\nHave a great day!";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, phone, company, message } = parsed.data;

    // Save lead to MongoDB
    const leadsColl = await getCollection("leads");
    const now = new Date();
    const result = await leadsColl.insertOne({
      name,
      email,
      phone,
      company,
      message,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    });

    const leadId = result.insertedId.toString();
    console.log(`[Contact] New lead saved: ${leadId} (${name}, ${phone})`);

    // Handle WhatsApp notification (non-blocking, never fails the response)
    sendWhatsAppNotification({ name, phone, leadId }).catch((err) =>
      console.error("[Contact] WhatsApp notification error:", err)
    );

    return NextResponse.json({ success: true, id: leadId }, { status: 201 });
  } catch (error) {
    console.error("[Contact] API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

function normalizePhoneNumber(phone: string): string {
  const hasPlus = phone.trim().startsWith("+");
  let digits = phone.replace(/\D/g, "");

  if (hasPlus) {
    return digits;
  }

  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  if (digits.length === 10) {
    return `91${digits}`;
  }

  return digits;
}

async function sendWhatsAppNotification({
  name,
  phone,
  leadId,
}: {
  name: string;
  phone: string;
  leadId: string;
}) {
  // Normalize phone number to international format
  const formattedPhone = normalizePhoneNumber(phone);

  // Fetch settings — fall back to defaults if not seeded
  let autoMessagingEnabled = true;
  let whatsappTemplate = DEFAULT_TEMPLATE;

  try {
    const settingsColl = await getCollection("settings");
    const settings = await settingsColl.findOne({});
    if (settings) {
      autoMessagingEnabled = !!settings.autoMessagingEnabled;
      whatsappTemplate = settings.whatsappTemplate || DEFAULT_TEMPLATE;
    } else {
      console.log("[WhatsApp] No settings found in DB, using defaults.");
    }
  } catch (dbErr) {
    console.error("[WhatsApp] Failed to fetch settings:", dbErr);
  }

  if (!autoMessagingEnabled) {
    console.log("[WhatsApp] Auto-messaging is disabled, skipping.");
    return;
  }

  const msg = whatsappTemplate.replace("{name}", name);

  // Dynamic import to avoid bundling puppeteer into every route
  const { whatsappService } = await import("@/lib/whatsapp");

  console.log(`[WhatsApp] Status: ${whatsappService.status}, Phone: ${formattedPhone}`);

  if (whatsappService.status === "CONNECTED") {
    const sent = await whatsappService.sendMessage(formattedPhone, msg);
    if (sent) {
      console.log(`[WhatsApp] Message delivered to ${formattedPhone}`);
      return;
    }
    console.log(`[WhatsApp] Send failed, queuing for retry.`);
  } else {
    console.log(`[WhatsApp] Not connected (${whatsappService.status}), queuing.`);
  }

  // Queue the message for delivery when WhatsApp reconnects
  await queueMessage(formattedPhone, msg, leadId);
}

async function queueMessage(phone: string, message: string, leadId: string) {
  try {
    const queueColl = await getCollection("whatsapp_queue");
    await queueColl.insertOne({
      leadId,
      phone,
      message,
      sent: false,
      attempts: 0,
      createdAt: new Date(),
    });
    console.log(`[WhatsApp] Message queued for ${phone}`);
  } catch (err) {
    console.error("[WhatsApp] Failed to queue message:", err);
  }
}
