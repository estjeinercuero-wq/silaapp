CREATE TABLE "scans" (
	"id" serial PRIMARY KEY,
	"qr_data" text NOT NULL,
	"item_name" text NOT NULL,
	"batch_number" text NOT NULL,
	"location_gps" text NOT NULL,
	"verification_status" text DEFAULT 'SUCCESS' NOT NULL,
	"biometric_status" text DEFAULT 'COMPLETED' NOT NULL,
	"blockchain_hash" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
