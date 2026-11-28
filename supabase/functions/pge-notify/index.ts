import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { XMLValidator } from "npm:fast-xml-parser@4";
import { serviceClient } from "../_shared/guards.ts";
import { MAX_NOTIFICATION_BYTES, validNotificationEnvelope } from "../_shared/pge-sample-validation.ts";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
});

// Public SAMPLE inbox only: no claim of authenticated PG&E origin, no processing.
// Confirm PG&E's required notification authentication before production use.
// SAFETY FOR FUTURE PROCESSING: only fetch HTTPS URLs whose host is exactly
// api.pge.com. Never follow any other URL from a notification body, including
// redirects to another host. This sample inbox performs no outbound fetches.
Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const contentType = req.headers.get("content-type") ?? "";
  if (!validNotificationEnvelope("POST", contentType, 1)) return json({ error: "XML required" }, 415);
  try {
    const reader = req.body?.getReader();
    if (!reader) return json({ error: "Invalid XML" }, 400);
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_NOTIFICATION_BYTES) {
        await reader.cancel();
        return json({ error: "Request too large" }, 413);
      }
      chunks.push(value);
    }
    if (!validNotificationEnvelope(req.method, contentType, bytes)) return json({ error: "Invalid XML" }, 400);
    const payload = new Uint8Array(bytes);
    let offset = 0;
    for (const chunk of chunks) { payload.set(chunk, offset); offset += chunk.byteLength; }
    const body = new TextDecoder("utf-8", { fatal: true }).decode(payload);
    if (/<!DOCTYPE|<!ENTITY/i.test(body) || XMLValidator.validate(body) !== true) return json({ error: "Invalid XML" }, 400);
    const { error } = await serviceClient().from("pge_notifications").insert({
      raw_body: body, status: "received", verification_status: "unverified",
    });
    if (error?.code === "P0001") return json({ error: "Too many requests" }, 429);
    if (error) return json({ error: "Could not receive notification" }, 503);
    // Acknowledge only after durable storage; never claim success on a failed insert.
    return json({ ok: true });
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
});