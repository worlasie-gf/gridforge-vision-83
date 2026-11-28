export const MAX_NOTIFICATION_BYTES = 64_000;

export function validSampleAuthorization(value: unknown): value is { code: string; scope: string } {
  if (!value || typeof value !== "object") return false;
  const body = value as Record<string, unknown>;
  return typeof body.code === "string" && body.code.trim().length > 0 && body.code.length <= 2048
    && typeof body.scope === "string" && body.scope.length <= 2048;
}

export function validNotificationEnvelope(method: string, contentType: string, bytes: number): boolean {
  return method === "POST" && /^(application|text)\/(xml|[a-z0-9.+-]+\+xml)(?:\s*;|$)/i.test(contentType)
    && bytes > 0 && bytes <= MAX_NOTIFICATION_BYTES;
}