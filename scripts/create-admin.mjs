// The first administrator of an empty platform. Everyone else is added from the
// dashboard. Needs SUPABASE_URL and ACADEMY_SIGNING_KEY, plus:
//   ADMIN_EMAIL, ADMIN_NAME, ADMIN_PASSWORD (12 characters or more)
import { gateway } from "./bridge.mjs";
const { ADMIN_EMAIL, ADMIN_NAME, ADMIN_PASSWORD } = process.env;
const email = String(ADMIN_EMAIL || "").trim().toLowerCase();
if (!/^\S+@\S+\.\S+$/.test(email) || !ADMIN_NAME?.trim() || (ADMIN_PASSWORD || "").length < 12)
  throw Error("Set ADMIN_EMAIL, ADMIN_NAME and ADMIN_PASSWORD (12 characters or more)");
const state = await gateway("snapshot");
if (state.users.length || state.rows.length) throw Error("This platform already has accounts or data; nothing was changed");
const { id } = await gateway("create", { email, password: ADMIN_PASSWORD });
state.users.push({ id, email, name: ADMIN_NAME.trim(), role: "admin", epoch: 1, enabled: true });
if (!(await gateway("commit", state))) throw Error("The administrator's profile was not saved");
console.log("Administrator created. Sign in at /login");
