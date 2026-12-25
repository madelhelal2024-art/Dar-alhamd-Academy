// Makes this academy's own keys once and writes them to .env.setup, which git
// ignores. Nothing secret is printed. Copy the values to Vercel and Supabase
// (docs/setup-ar.md), then delete the file.
import { generateKeyPairSync, randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
const { publicKey, privateKey } = generateKeyPairSync("ed25519");
const lines = [
  "# Vercel (server only):",
  "ACADEMY_SIGNING_KEY=" + privateKey.export({ type: "pkcs8", format: "der" }).toString("base64"),
  "ACADEMY_SESSION_SECRET=" + randomBytes(48).toString("hex"),
  "INTEGRATIONS_KEY=" + randomBytes(32).toString("hex"),
  "# Supabase, Edge Function secret:",
  "ACADEMY_VERIFY_KEY=" + publicKey.export({ type: "spki", format: "der" }).toString("base64"),
  "",
];
// "wx": an existing file is never overwritten.
writeFileSync(".env.setup", lines.join("\n"), { flag: "wx", mode: 0o600 });
console.log("Keys written to .env.setup");
