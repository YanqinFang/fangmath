// fm-file — mints a short-lived signed URL for a file in the private `materials` bucket.
//
// Who may ask:
//   • a signed-in student  — sends { token } (the uuid kept in localStorage["fm-kid"].token),
//                            validated through fm_session_student()
//   • a signed-in adult    — sends an ordinary Supabase Auth JWT in the Authorization header
// Anyone else gets 401 and no URL.
//
// Deploy with --no-verify-jwt: students do not have a JWT, so this function does its own
// auth. Everything below assumes the caller is hostile until proven otherwise.
//
//   supabase functions deploy fm-file --no-verify-jwt
//
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected by the platform — the service key
// lives only here, never in the repo and never in the browser.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const SIGNED_URL_SECONDS = 60;

const ALLOWED_ORIGINS = new Set([
  "https://fangmath.com",
  "https://www.fangmath.com",
  "http://localhost:8000",
  "http://127.0.0.1:8000",
]);

// Only PDFs under materials/, and nothing that tries to climb out of it.
const SAFE_PATH = /^materials\/[A-Za-z0-9][A-Za-z0-9._/-]*\.pdf$/;

function corsHeaders(origin: string | null): Record<string, string> {
  const allow = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://fangmath.com";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Headers": "authorization, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function json(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");

  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);

  let path: string, token: string | undefined;
  try {
    const body = await req.json();
    path = String(body.path ?? "");
    token = body.token ? String(body.token) : undefined;
  } catch {
    return json({ error: "Bad request" }, 400, origin);
  }

  // Validate the path before it touches anything else.
  if (!SAFE_PATH.test(path) || path.includes("..")) {
    return json({ error: "Bad request" }, 400, origin);
  }

  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  // ---- authenticate: student token, or adult JWT ------------------------------
  let ok = false;

  if (token) {
    // fm_session_student takes a uuid; a malformed token must not reach the database.
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token);
    if (isUuid) {
      const { data, error } = await admin.rpc("fm_session_student", { p_token: token });
      if (!error && data) ok = true;
    }
  }

  if (!ok) {
    const auth = req.headers.get("authorization");
    if (auth?.startsWith("Bearer ")) {
      const jwt = auth.slice(7);
      // An anon-key client carrying the caller's JWT: getUser() verifies the signature
      // and expiry server-side. The service client is never given the caller's token.
      const asCaller = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
        auth: { persistSession: false },
        global: { headers: { Authorization: `Bearer ${jwt}` } },
      });
      const { data, error } = await asCaller.auth.getUser();
      if (!error && data?.user) ok = true;
    }
  }

  if (!ok) return json({ error: "Please sign in to open this file." }, 401, origin);

  // ---- mint the signed URL ----------------------------------------------------
  const { data, error } = await admin.storage
    .from("materials")
    .createSignedUrl(path, SIGNED_URL_SECONDS);

  if (error || !data?.signedUrl) {
    // Don't leak whether the object exists — same message either way.
    return json({ error: "That file isn't available right now." }, 404, origin);
  }

  return json({ url: data.signedUrl }, 200, origin);
});
