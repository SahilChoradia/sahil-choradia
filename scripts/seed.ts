import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/sahil_portfolio";

async function seed() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db();

    // Seed Admin
    const adminsColl = db.collection("admins");
    const existingAdmin = await adminsColl.findOne({ username: "admin" });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash("change-me", 12);
      await adminsColl.insertOne({
        username: "admin",
        passwordHash,
        needsPasswordChange: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      console.log("✅ Default admin user created (admin / change-me)");
    } else {
      console.log("ℹ️  Admin user already exists, skipping.");
    }

    // Seed Settings
    const settingsColl = db.collection("settings");
    const existingSettings = await settingsColl.findOne({});
    if (!existingSettings) {
      await settingsColl.insertOne({
        whatsappTemplate:
          "Hello {name},\n\nThanks for contacting Sahil Choradia.\n\nYour message has been received successfully.\n\nSahil will respond to you within a few minutes/hours.\n\nHave a great day.",
        autoMessagingEnabled: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      console.log("✅ Default settings created");
    } else {
      console.log("ℹ️  Settings already exist, skipping.");
    }

    // Create indexes for performance
    await adminsColl.createIndex({ username: 1 }, { unique: true });
    await db.collection("leads").createIndex({ createdAt: -1 });
    await db.collection("leads").createIndex({ status: 1 });
    await db.collection("whatsapp_queue").createIndex({ sent: 1 });
    await db.collection("whatsapp_queue").createIndex({ createdAt: 1 });
    console.log("✅ Database indexes created");

  } finally {
    await client.close();
  }
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
