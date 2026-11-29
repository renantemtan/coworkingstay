CREATE TABLE "booking_requests" (
	"id" serial PRIMARY KEY NOT NULL,
	"reference_code" varchar(32) NOT NULL,
	"location_name" varchar(120) NOT NULL,
	"location_slug" varchar(120) NOT NULL,
	"guest_name" varchar(120) NOT NULL,
	"guest_email" varchar(160) NOT NULL,
	"guest_phone" varchar(40) NOT NULL,
	"check_in_date" varchar(16) NOT NULL,
	"check_out_date" varchar(16) NOT NULL,
	"nights" integer NOT NULL,
	"rooms" integer NOT NULL,
	"guests" integer NOT NULL,
	"currency" varchar(8) DEFAULT 'PHP' NOT NULL,
	"nightly_rate_php" integer NOT NULL,
	"total_php" integer NOT NULL,
	"deposit_php" integer NOT NULL,
	"nightly_rate_usd" integer NOT NULL,
	"total_usd" integer NOT NULL,
	"deposit_usd" integer NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"consent_given" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'pending' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "booking_requests_reference_code_unique" UNIQUE("reference_code")
);
--> statement-breakpoint
CREATE TABLE "contact_inquiries" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(120) NOT NULL,
	"email" varchar(160) NOT NULL,
	"subject" varchar(200) NOT NULL,
	"message" text NOT NULL,
	"consent_given" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "waitlist_signups" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(120) NOT NULL,
	"email" varchar(160) NOT NULL,
	"country_name" varchar(100) NOT NULL,
	"country_iso" varchar(8) NOT NULL,
	"dial_prefix" varchar(12) DEFAULT '' NOT NULL,
	"phone" varchar(32) NOT NULL,
	"formatted_phone" varchar(48) NOT NULL,
	"location_name" varchar(120) NOT NULL,
	"consent_given" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'waiting' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
