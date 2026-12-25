// The platform ships empty and belongs to this academy alone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { PGlite } from "@electric-sql/pglite";
import { programs } from "../lib/domain.ts";

// What Supabase provides before the migrations run.
const STUBS =
  "create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create schema storage;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$; grant usage on schema auth to authenticated;create table storage.buckets(id text,name text,public boolean,file_size_limit int,allowed_mime_types text[]);";

test("no other academy's name, addresses, numbers or keys are in the code", () => {
  const files = execFileSync("git", ["ls-files", "-co", "--exclude-standard"], { encoding: "utf8" }).split("\n");
  const other = /arabic[ -]?light|نور العربية|عربية القرآن|[a-z]{20}\.supabase\.co|MCowBQYDK2Vw/i;
  for (const f of files) {
    if (!/\.(tsx?|mjs|js|css|json|sql|webmanifest|ya?ml)$/.test(f) || /^tests\/|package-lock|pdfjs|^board\/data/.test(f)) continue;
    const hit = other.exec(readFileSync(f, "utf8"));
    assert.equal(hit?.[0], undefined, f);
  }
});
test("the programmes, and no marketing pages for others", () => {
  assert.deepEqual([...programs], ["Arabic Language", "Qur’an Reading", "Tajweed", "Islamic Studies"]);
  const { pages } = JSON.parse(readFileSync("lib/v18.json", "utf8"));
  assert.deepEqual(Object.keys(pages).sort(), ["blog", "book-class", "bookstore", "contact", "courses", "faq", "home", "layout", "placement", "policies", "pricing", "signup"]);
});
test("a new database has no accounts and no records", async () => {
  const db = new PGlite();
  await db.exec(STUBS);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of readdirSync(dir).sort()) await db.exec(readFileSync(new URL(f, dir), "utf8"));
  const { rows } = await db.query("select public.academy_snapshot() as s");
  assert.deepEqual([rows[0].s.users, rows[0].s.rows], [[], []]);
});
