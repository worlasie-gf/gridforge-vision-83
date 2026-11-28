import { describe, expect, it } from "vitest";
import { entryParameters, pgeSampleLinks, sampleDestination } from "@/lib/pge-sample";
import { validNotificationEnvelope, validSampleAuthorization } from "../../supabase/functions/_shared/pge-sample-validation";

describe("PG&E sample rules", () => {
  it("keeps both external authorization links unconfigured", () => {
    expect(sampleDestination(pgeSampleLinks.connect)).toBeNull();
    expect(sampleDestination(pgeSampleLinks.approve)).toBeNull();
  });
  it("preserves only client_id and ref from entry parameters", () => {
    expect(entryParameters("?client_id=sample-client&ref=sample-ref&code=do-not-store")).toEqual({ client_id: "sample-client", ref: "sample-ref" });
  });
  it("requires a code and scope for a pending authorization", () => {
    expect(validSampleAuthorization({ code: "sample-code", scope: "interval" })).toBe(true);
    expect(validSampleAuthorization({ code: "", scope: "interval" })).toBe(false);
    expect(validSampleAuthorization({ code: "sample-code" })).toBe(false);
  });
  it("accepts notification POST requests only", () => {
    expect(validNotificationEnvelope("POST", "application/xml", 20)).toBe(true);
    for (const method of ["GET", "PUT", "PATCH", "DELETE", "OPTIONS"]) expect(validNotificationEnvelope(method, "application/xml", 20)).toBe(false);
  });
  it("requires XML notification content", () => {
    expect(validNotificationEnvelope("POST", "text/xml; charset=utf-8", 20)).toBe(true);
    expect(validNotificationEnvelope("POST", "application/json", 20)).toBe(false);
  });
  it("bounds sample XML notifications to 64000 bytes", () => {
    expect(validNotificationEnvelope("POST", "application/xml", 64000)).toBe(true);
    expect(validNotificationEnvelope("POST", "application/xml", 64001)).toBe(false);
    expect(validNotificationEnvelope("POST", "application/xml", 0)).toBe(false);
  });
});