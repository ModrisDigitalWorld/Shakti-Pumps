CREATE TABLE "reviews" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"rating" integer DEFAULT 5 NOT NULL,
	"text" text DEFAULT '' NOT NULL,
	"review_date" text DEFAULT '' NOT NULL,
	"photo_url" text DEFAULT '' NOT NULL,
	"published" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
