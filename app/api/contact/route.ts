import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone number is required"),
  company: z.string().optional().default(""),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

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

    const lead = await db.lead.create({
      data: { name, email, phone, company, message, status: "pending" },
    });

    // Attempt WhatsApp message in the background (non-blocking)
    try {
      const settings = await db.settings.findFirst();
      if (settings?.autoMessagingEnabled) {
        // Dynamic import to avoid loading whatsapp-web.js on client
        const { whatsappService } = await import("@/lib/whatsapp");
        if (whatsappService.status === "CONNECTED") {
          // Strip all non-digit characters from the phone number
          const digits = phone.replace(/\D/g, "");
          const formattedPhone = digits.length === 10 ? `91${digits}` : digits;
          const msg = settings.whatsappTemplate.replace("{name}", name);
          whatsappService.sendMessage(formattedPhone, msg).catch(console.error);
        }
      }
    } catch (waErr) {
      console.error("WhatsApp send failed (non-critical):", waErr);
    }

    return NextResponse.json(
      { success: true, id: lead.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
