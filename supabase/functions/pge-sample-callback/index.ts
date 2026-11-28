import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { serviceClient } from "../_shared/guards.ts";
import { encryptSampleCode } from "./encryption.ts";
import { validSampleAuthorization } from "../_shared/pge-sample-validation.ts";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    // Public sample callback: an unverified pending inbox entry only, never
    // an authenticated customer connection or an instruction to exchange tokens.
    const text = await req.text();
    if (new TextEncoder().encode(text).length > 16_000) return json({ error: "Invalid response." }, 400);
    const body: unknown = JSON.parse(text);
    if (!validSampleAuthorization(body)) return json({ error: "Invalid response." }, 400);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body.code)));
    const codeDigest = Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
    const { error } = await serviceClient().from("pge_authorizations").insert({
      code_encrypted: await encryptSampleCode(body.code), code_digest: codeDigest,
      scope: body.scope, status: "pending_token", verification_status: "unverified",
    });
    // Unique digest makes callback reloads idempotent without exposing saved data.
    if (error && error.code !== "23505") return json({ error: "Could not save the authorization. Please try again." }, 500);
    return json({ ok: true, status: "pending_token" });
  } catch (error) {
    // Only fixed categories, never exception text, codes, scopes, or credentials.
    const category = error instanceof Error && error.message === "Sample encryption is not configured"
      ? "encryption_not_configured" : error instanceof SyntaxError ? "invalid_json" : "internal";
    console.error(JSON.stringify({ operation: "pge_sample_callback", category }));
    return json({ error: "Could not save the authorization. Please try again." }, 400);
  }
});