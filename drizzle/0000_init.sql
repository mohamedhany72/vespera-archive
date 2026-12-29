CREATE TYPE "public"."delivery_method" AS ENUM('standard', 'express');--> statement-breakpoint
CREATE TYPE "public"."garment_category" AS ENUM('outerwear', 'knitwear', 'tailoring');--> statement-breakpoint
CREATE TYPE "public"."garment_dye" AS ENUM('charcoal', 'olive', 'oxblood', 'bone', 'ash');--> statement-breakpoint
CREATE TYPE "public"."garment_size" AS ENUM('XS', 'S', 'M', 'L', 'XL');--> statement-breakpoint
CREATE TYPE "public"."order_status" AS ENUM('placed', 'packed', 'with_courier', 'delivered');--> statement-breakpoint
CREATE TYPE "public"."payment_method" AS ENUM('cash', 'card', 'fawry');--> statement-breakpoint
CREATE TYPE "public"."payment_status" AS ENUM('unpaid', 'paid');--> statement-breakpoint
CREATE TYPE "public"."size_guide_kind" AS ENUM('outerwear', 'knitwear', 'bottoms');--> statement-breakpoint
CREATE SEQUENCE "public"."order_number" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 20418 CACHE 1;--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY NOT NULL,
	"accountId" text NOT NULL,
	"providerId" text NOT NULL,
	"userId" text NOT NULL,
	"accessToken" text,
	"refreshToken" text,
	"idToken" text,
	"accessTokenExpiresAt" timestamp,
	"refreshTokenExpiresAt" timestamp,
	"scope" text,
	"password" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "collections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name_en" text NOT NULL,
	"name_ar" text NOT NULL,
	"released_at" timestamp with time zone NOT NULL,
	CONSTRAINT "collections_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "drop_waitlist" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"variant_id" uuid NOT NULL,
	"email" text NOT NULL,
	"locale" text DEFAULT 'en' NOT NULL,
	"leave_token" uuid DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"notified_at" timestamp with time zone,
	CONSTRAINT "drop_waitlist_leave_token_unique" UNIQUE("leave_token"),
	CONSTRAINT "drop_waitlist_unique" UNIQUE("variant_id","email")
);
--> statement-breakpoint
CREATE TABLE "garment_variants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"garment_id" uuid NOT NULL,
	"size" "garment_size" NOT NULL,
	"color" "garment_dye" NOT NULL,
	"sku" text NOT NULL,
	"stock_qty" integer DEFAULT 0 NOT NULL,
	"color_rank" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "garment_variants_sku_unique" UNIQUE("sku"),
	CONSTRAINT "garment_variants_unique" UNIQUE("garment_id","color","size"),
	CONSTRAINT "garment_variants_stock" CHECK ("garment_variants"."stock_qty" >= 0)
);
--> statement-breakpoint
CREATE TABLE "garments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"collection_id" uuid NOT NULL,
	"slug" text NOT NULL,
	"category" "garment_category" NOT NULL,
	"name_en" text NOT NULL,
	"name_ar" text NOT NULL,
	"description_en" text NOT NULL,
	"description_ar" text NOT NULL,
	"fabric_en" text NOT NULL,
	"fabric_ar" text NOT NULL,
	"material_en" text NOT NULL,
	"material_ar" text NOT NULL,
	"made_of_en" text NOT NULL,
	"made_of_ar" text NOT NULL,
	"care_en" text NOT NULL,
	"care_ar" text NOT NULL,
	"weight_gsm" integer NOT NULL,
	"weight_level" integer NOT NULL,
	"drape_en" text NOT NULL,
	"drape_ar" text NOT NULL,
	"drape_level" integer NOT NULL,
	"price_cents" integer NOT NULL,
	"size_guide" "size_guide_kind" NOT NULL,
	"photo" text NOT NULL,
	"photo_feature" text,
	"photo_flat" text,
	"photo_worn" text,
	"featured" boolean DEFAULT false NOT NULL,
	"released_at" timestamp with time zone NOT NULL,
	CONSTRAINT "garments_slug_unique" UNIQUE("slug"),
	CONSTRAINT "garments_price_positive" CHECK ("garments"."price_cents" > 0),
	CONSTRAINT "garments_weight_level" CHECK ("garments"."weight_level" between 1 and 5),
	CONSTRAINT "garments_drape_level" CHECK ("garments"."drape_level" between 1 and 5)
);
--> statement-breakpoint
CREATE TABLE "order_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"variant_id" uuid,
	"name_en" text NOT NULL,
	"name_ar" text NOT NULL,
	"photo" text NOT NULL,
	"size" "garment_size" NOT NULL,
	"color" "garment_dye" NOT NULL,
	"unit_price_cents" integer NOT NULL,
	"qty" integer NOT NULL,
	CONSTRAINT "order_items_qty" CHECK ("order_items"."qty" > 0)
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reference" text NOT NULL,
	"access_token" uuid DEFAULT gen_random_uuid() NOT NULL,
	"idempotency_key" uuid NOT NULL,
	"user_id" text,
	"email" text NOT NULL,
	"mobile" text NOT NULL,
	"full_name" text NOT NULL,
	"governorate" text NOT NULL,
	"area" text NOT NULL,
	"street" text NOT NULL,
	"delivery" "delivery_method" NOT NULL,
	"payment" "payment_method" NOT NULL,
	"payment_status" "payment_status" DEFAULT 'unpaid' NOT NULL,
	"status" "order_status" DEFAULT 'placed' NOT NULL,
	"subtotal_cents" integer NOT NULL,
	"delivery_cents" integer NOT NULL,
	"total_cents" integer NOT NULL,
	"arrives_on" date NOT NULL,
	"placed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"packed_at" timestamp with time zone,
	"with_courier_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	CONSTRAINT "orders_reference_unique" UNIQUE("reference"),
	CONSTRAINT "orders_access_token_unique" UNIQUE("access_token"),
	CONSTRAINT "orders_idempotency_key_unique" UNIQUE("idempotency_key"),
	CONSTRAINT "orders_total" CHECK ("orders"."total_cents" = "orders"."subtotal_cents" + "orders"."delivery_cents")
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"expiresAt" timestamp NOT NULL,
	"token" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp NOT NULL,
	"ipAddress" text,
	"userAgent" text,
	"userId" text NOT NULL,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "size_guides" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"guide" "size_guide_kind" NOT NULL,
	"size" "garment_size" NOT NULL,
	"chest" numeric(5, 1),
	"shoulder" numeric(5, 1),
	"sleeve" numeric(5, 1),
	"length" numeric(5, 1),
	"waist" numeric(5, 1),
	"hip" numeric(5, 1),
	"rise" numeric(5, 1),
	"inseam" numeric(5, 1),
	CONSTRAINT "size_guides_unique" UNIQUE("guide","size")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"emailVerified" boolean DEFAULT false NOT NULL,
	"image" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expiresAt" timestamp NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "drop_waitlist" ADD CONSTRAINT "drop_waitlist_variant_id_garment_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."garment_variants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "garment_variants" ADD CONSTRAINT "garment_variants_garment_id_garments_id_fk" FOREIGN KEY ("garment_id") REFERENCES "public"."garments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "garments" ADD CONSTRAINT "garments_collection_id_collections_id_fk" FOREIGN KEY ("collection_id") REFERENCES "public"."collections"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_variant_id_garment_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."garment_variants"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "account_userId_idx" ON "account" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "garments_category_released_idx" ON "garments" USING btree ("category","released_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "order_items_order_idx" ON "order_items" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "orders_user_idx" ON "orders" USING btree ("user_id","placed_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "session_userId_idx" ON "session" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" USING btree ("identifier");