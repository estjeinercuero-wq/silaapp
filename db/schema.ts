import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const scans = pgTable("scans", {
  id: serial("id").primaryKey(),
  qrData: text("qr_data").notNull(),
  itemName: text("item_name").notNull(),
  batchNumber: text("batch_number").notNull(),
  locationGps: text("location_gps").notNull(),
  verificationStatus: text("verification_status").notNull().default("SUCCESS"),
  biometricStatus: text("biometric_status").notNull().default("COMPLETED"),
  blockchainHash: text("blockchain_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
