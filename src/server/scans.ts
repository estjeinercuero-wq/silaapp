import { createServerFn } from "@tanstack/react-start";
import { db } from "../../db/index.js";
import { scans } from "../../db/schema.js";
import { desc } from "drizzle-orm";

export const getScans = createServerFn({ method: "GET" })
  .handler(async () => {
    try {
      const results = await db.select().from(scans).orderBy(desc(scans.createdAt)).limit(100);
      return { success: true, scans: results };
    } catch (err: any) {
      console.error("Error fetching scans from Netlify DB:", err);
      // Return a graceful fallback if the database table is not yet created or has issues
      return { success: false, scans: [], error: err.message };
    }
  });

export const saveScan = createServerFn({ method: "POST" })
  .handler(async ({ data }: { data: {
    qrData: string;
    itemName: string;
    batchNumber: string;
    locationGps: string;
    verificationStatus: string;
    biometricStatus: string;
    blockchainHash: string;
  } }) => {
    try {
      const [inserted] = await db.insert(scans).values({
        qrData: data.qrData,
        itemName: data.itemName,
        batchNumber: data.batchNumber,
        locationGps: data.locationGps,
        verificationStatus: data.verificationStatus,
        biometricStatus: data.biometricStatus,
        blockchainHash: data.blockchainHash,
      }).returning();
      
      return { success: true, scan: inserted };
    } catch (err: any) {
      console.error("Error saving scan to Netlify DB:", err);
      return { success: false, error: err.message };
    }
  });
