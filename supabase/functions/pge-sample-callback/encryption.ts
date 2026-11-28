export async function encryptSampleCode(code: string): Promise<string> {
  const secret = Deno.env.get("PGE_SAMPLE_ENCRYPTION_SECRET");
  if (!secret || secret.length < 64) throw new Error("Sample encryption is not configured");
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(secret));
  const key = await crypto.subtle.importKey("raw", bytes, { name: "AES-GCM" }, false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(code)));
  const b64 = (value: Uint8Array) => btoa(Array.from(value, (byte) => String.fromCharCode(byte)).join(""));
  return `${b64(iv)}.${b64(encrypted)}`;
}