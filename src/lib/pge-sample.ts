// Deliberately empty until PG&E registration and testing are complete.
export const pgeSampleLinks = { connect: "", approve: "" };

export type PgeEntry = { client_id?: string; ref?: string };
const STORAGE_KEY = "gridforge.pge.sample.entry";

export function entryParameters(search: string): PgeEntry {
  const params = new URLSearchParams(search);
  const entry: PgeEntry = {};
  for (const key of ["client_id", "ref"] as const) {
    const value = params.get(key);
    if (value && value.length <= 256) entry[key] = value;
  }
  return entry;
}

export function savePgeEntry(search: string): void {
  const entry = entryParameters(search);
  if (!Object.keys(entry).length) return;
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(entry)); } catch { /* Storage may be disabled. */ }
}

export function sampleDestination(link: string): string | null {
  if (!link) return null;
  try {
    const url = new URL(link);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    try {
      const stored: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
      if (stored && typeof stored === "object") {
        for (const key of ["client_id", "ref"] as const) {
          const value = (stored as Record<string, unknown>)[key];
          if (typeof value === "string" && value.length <= 256) url.searchParams.set(key, value);
        }
      }
    } catch { /* Continue without optional entry parameters. */ }
    return url.href;
  } catch { return null; }
}