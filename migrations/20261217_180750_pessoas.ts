import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pessoas_situacao" AS ENUM('ativo', 'aposentado');
  CREATE TABLE "pessoas_areas_interesse" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"area" varchar NOT NULL
  );
  
  CREATE TABLE "pessoas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nome" varchar NOT NULL,
  	"foto_id" integer NOT NULL,
  	"cargo" varchar NOT NULL,
  	"atividade" varchar NOT NULL,
  	"situacao" "enum_pessoas_situacao" DEFAULT 'ativo' NOT NULL,
  	"na_coordenacao" boolean DEFAULT false,
  	"ordem" numeric DEFAULT 100,
  	"email" varchar,
  	"lattes" varchar,
  	"linkedin" varchar,
  	"formacao" varchar NOT NULL,
  	"descricao" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pessoas_id" integer;
  ALTER TABLE "pessoas_areas_interesse" ADD CONSTRAINT "pessoas_areas_interesse_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pessoas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pessoas" ADD CONSTRAINT "pessoas_foto_id_midia_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."midia"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pessoas_areas_interesse_order_idx" ON "pessoas_areas_interesse" USING btree ("_order");
  CREATE INDEX "pessoas_areas_interesse_parent_id_idx" ON "pessoas_areas_interesse" USING btree ("_parent_id");
  CREATE INDEX "pessoas_foto_idx" ON "pessoas" USING btree ("foto_id");
  CREATE INDEX "pessoas_updated_at_idx" ON "pessoas" USING btree ("updated_at");
  CREATE INDEX "pessoas_created_at_idx" ON "pessoas" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pessoas_fk" FOREIGN KEY ("pessoas_id") REFERENCES "public"."pessoas"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_pessoas_id_idx" ON "payload_locked_documents_rels" USING btree ("pessoas_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pessoas_areas_interesse" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pessoas" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pessoas_areas_interesse" CASCADE;
  DROP TABLE "pessoas" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pessoas_fk";
  
  DROP INDEX "payload_locked_documents_rels_pessoas_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pessoas_id";
  DROP TYPE "public"."enum_pessoas_situacao";`)
}
