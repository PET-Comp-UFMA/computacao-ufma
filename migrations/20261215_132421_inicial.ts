import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_usuarios_papel" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_grupos_graduacao_curso" AS ENUM('cc', 'ia', 'abi', 'licenciatura');
  CREATE TYPE "public"."enum_grupos_tipo" AS ENUM('laboratorio', 'liga', 'programa', 'associacao');
  CREATE TABLE "usuarios_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "usuarios" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"papel" "enum_usuarios_papel" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "usuarios_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"grupos_id" integer
  );
  
  CREATE TABLE "midia" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"enviado_por_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "grupos_fotos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"imagem_id" integer NOT NULL
  );
  
  CREATE TABLE "grupos_projetos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nome" varchar NOT NULL,
  	"desde" numeric NOT NULL,
  	"descricao" varchar NOT NULL,
  	"responsavel" varchar NOT NULL
  );
  
  CREATE TABLE "grupos_coordenacao" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nome" varchar NOT NULL,
  	"foto_id" integer,
  	"email" varchar,
  	"lattes" varchar
  );
  
  CREATE TABLE "grupos_pos_graduacao" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nome" varchar NOT NULL,
  	"foto_id" integer,
  	"vinculo" varchar NOT NULL
  );
  
  CREATE TABLE "grupos_graduacao" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nome" varchar NOT NULL,
  	"foto_id" integer,
  	"curso" "enum_grupos_graduacao_curso" NOT NULL
  );
  
  CREATE TABLE "grupos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tipo" "enum_grupos_tipo" NOT NULL,
  	"categoria" varchar,
  	"nome" varchar NOT NULL,
  	"nome_completo" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"logo_id" integer NOT NULL,
  	"cor" varchar NOT NULL,
  	"sobre" varchar NOT NULL,
  	"local" varchar,
  	"link_mapa" varchar,
  	"contato" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"usuarios_id" integer,
  	"midia_id" integer,
  	"grupos_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"usuarios_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "usuarios_sessions" ADD CONSTRAINT "usuarios_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "usuarios_rels" ADD CONSTRAINT "usuarios_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "usuarios_rels" ADD CONSTRAINT "usuarios_rels_grupos_fk" FOREIGN KEY ("grupos_id") REFERENCES "public"."grupos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "midia" ADD CONSTRAINT "midia_enviado_por_id_usuarios_id_fk" FOREIGN KEY ("enviado_por_id") REFERENCES "public"."usuarios"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "grupos_fotos" ADD CONSTRAINT "grupos_fotos_imagem_id_midia_id_fk" FOREIGN KEY ("imagem_id") REFERENCES "public"."midia"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "grupos_fotos" ADD CONSTRAINT "grupos_fotos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."grupos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "grupos_projetos" ADD CONSTRAINT "grupos_projetos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."grupos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "grupos_coordenacao" ADD CONSTRAINT "grupos_coordenacao_foto_id_midia_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."midia"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "grupos_coordenacao" ADD CONSTRAINT "grupos_coordenacao_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."grupos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "grupos_pos_graduacao" ADD CONSTRAINT "grupos_pos_graduacao_foto_id_midia_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."midia"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "grupos_pos_graduacao" ADD CONSTRAINT "grupos_pos_graduacao_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."grupos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "grupos_graduacao" ADD CONSTRAINT "grupos_graduacao_foto_id_midia_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."midia"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "grupos_graduacao" ADD CONSTRAINT "grupos_graduacao_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."grupos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "grupos" ADD CONSTRAINT "grupos_logo_id_midia_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."midia"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_usuarios_fk" FOREIGN KEY ("usuarios_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_midia_fk" FOREIGN KEY ("midia_id") REFERENCES "public"."midia"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_grupos_fk" FOREIGN KEY ("grupos_id") REFERENCES "public"."grupos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_usuarios_fk" FOREIGN KEY ("usuarios_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "usuarios_sessions_order_idx" ON "usuarios_sessions" USING btree ("_order");
  CREATE INDEX "usuarios_sessions_parent_id_idx" ON "usuarios_sessions" USING btree ("_parent_id");
  CREATE INDEX "usuarios_updated_at_idx" ON "usuarios" USING btree ("updated_at");
  CREATE INDEX "usuarios_created_at_idx" ON "usuarios" USING btree ("created_at");
  CREATE UNIQUE INDEX "usuarios_email_idx" ON "usuarios" USING btree ("email");
  CREATE INDEX "usuarios_rels_order_idx" ON "usuarios_rels" USING btree ("order");
  CREATE INDEX "usuarios_rels_parent_idx" ON "usuarios_rels" USING btree ("parent_id");
  CREATE INDEX "usuarios_rels_path_idx" ON "usuarios_rels" USING btree ("path");
  CREATE INDEX "usuarios_rels_grupos_id_idx" ON "usuarios_rels" USING btree ("grupos_id");
  CREATE INDEX "midia_enviado_por_idx" ON "midia" USING btree ("enviado_por_id");
  CREATE INDEX "midia_updated_at_idx" ON "midia" USING btree ("updated_at");
  CREATE INDEX "midia_created_at_idx" ON "midia" USING btree ("created_at");
  CREATE UNIQUE INDEX "midia_filename_idx" ON "midia" USING btree ("filename");
  CREATE INDEX "grupos_fotos_order_idx" ON "grupos_fotos" USING btree ("_order");
  CREATE INDEX "grupos_fotos_parent_id_idx" ON "grupos_fotos" USING btree ("_parent_id");
  CREATE INDEX "grupos_fotos_imagem_idx" ON "grupos_fotos" USING btree ("imagem_id");
  CREATE INDEX "grupos_projetos_order_idx" ON "grupos_projetos" USING btree ("_order");
  CREATE INDEX "grupos_projetos_parent_id_idx" ON "grupos_projetos" USING btree ("_parent_id");
  CREATE INDEX "grupos_coordenacao_order_idx" ON "grupos_coordenacao" USING btree ("_order");
  CREATE INDEX "grupos_coordenacao_parent_id_idx" ON "grupos_coordenacao" USING btree ("_parent_id");
  CREATE INDEX "grupos_coordenacao_foto_idx" ON "grupos_coordenacao" USING btree ("foto_id");
  CREATE INDEX "grupos_pos_graduacao_order_idx" ON "grupos_pos_graduacao" USING btree ("_order");
  CREATE INDEX "grupos_pos_graduacao_parent_id_idx" ON "grupos_pos_graduacao" USING btree ("_parent_id");
  CREATE INDEX "grupos_pos_graduacao_foto_idx" ON "grupos_pos_graduacao" USING btree ("foto_id");
  CREATE INDEX "grupos_graduacao_order_idx" ON "grupos_graduacao" USING btree ("_order");
  CREATE INDEX "grupos_graduacao_parent_id_idx" ON "grupos_graduacao" USING btree ("_parent_id");
  CREATE INDEX "grupos_graduacao_foto_idx" ON "grupos_graduacao" USING btree ("foto_id");
  CREATE UNIQUE INDEX "grupos_slug_idx" ON "grupos" USING btree ("slug");
  CREATE INDEX "grupos_logo_idx" ON "grupos" USING btree ("logo_id");
  CREATE INDEX "grupos_updated_at_idx" ON "grupos" USING btree ("updated_at");
  CREATE INDEX "grupos_created_at_idx" ON "grupos" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_usuarios_id_idx" ON "payload_locked_documents_rels" USING btree ("usuarios_id");
  CREATE INDEX "payload_locked_documents_rels_midia_id_idx" ON "payload_locked_documents_rels" USING btree ("midia_id");
  CREATE INDEX "payload_locked_documents_rels_grupos_id_idx" ON "payload_locked_documents_rels" USING btree ("grupos_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_usuarios_id_idx" ON "payload_preferences_rels" USING btree ("usuarios_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "usuarios_sessions" CASCADE;
  DROP TABLE "usuarios" CASCADE;
  DROP TABLE "usuarios_rels" CASCADE;
  DROP TABLE "midia" CASCADE;
  DROP TABLE "grupos_fotos" CASCADE;
  DROP TABLE "grupos_projetos" CASCADE;
  DROP TABLE "grupos_coordenacao" CASCADE;
  DROP TABLE "grupos_pos_graduacao" CASCADE;
  DROP TABLE "grupos_graduacao" CASCADE;
  DROP TABLE "grupos" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_usuarios_papel";
  DROP TYPE "public"."enum_grupos_graduacao_curso";
  DROP TYPE "public"."enum_grupos_tipo";`)
}
