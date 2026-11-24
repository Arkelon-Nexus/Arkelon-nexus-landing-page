ALTER TABLE "posts" ADD COLUMN "category" text DEFAULT 'surveying' NOT NULL;--> statement-breakpoint
ALTER TABLE "posts" ADD COLUMN "featured" boolean DEFAULT false NOT NULL;