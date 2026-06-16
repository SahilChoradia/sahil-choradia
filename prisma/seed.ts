import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const existingAdmin = await prisma.admin.findUnique({
    where: { username: "admin" },
  });

  if (!existingAdmin) {
    const hash = await bcrypt.hash("change-me", 12);
    await prisma.admin.create({
      data: {
        username: "admin",
        passwordHash: hash,
        needsPasswordChange: true,
      },
    });
    console.log("✅ Default admin user created (admin / change-me)");
  } else {
    console.log("ℹ️  Admin user already exists, skipping.");
  }

  const existingSettings = await prisma.settings.findFirst();
  if (!existingSettings) {
    await prisma.settings.create({
      data: {
        whatsappTemplate:
          "Hello {name},\n\nThanks for contacting Sahil Choradia.\n\nYour message has been received successfully.\n\nSahil will respond to you within a few minutes/hours.\n\nHave a great day.",
        autoMessagingEnabled: true,
      },
    });
    console.log("✅ Default settings created");
  } else {
    console.log("ℹ️  Settings already exist, skipping.");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
