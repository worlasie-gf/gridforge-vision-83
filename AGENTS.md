# Architecture rules

- Keep `/pge/*` sample screens separate from the existing utility integration and public homepage so testing cannot enable live PG&E transport.
- Sample callback codes are encrypted server-side; sample notifications are unverified inbox records only, never authorization or sync instructions.
- Public sample notification ingestion is bounded and rate-limited at the database insert boundary; verified PG&E authentication is required before production use.
- Generate physical HTML entry files for the sample registration paths and public pages (`/how-it-works`, `/demo`, `/projects`, `/contact`, legal/security) during postbuild so GitHub Pages serves direct requests without depending on its 404 fallback.
- Encrypt sample callback codes with a dedicated server-only secret derived into an AES-GCM key; never modify the existing integration encryption secret for sample testing.
- Accept signed-out sample callbacks only as validated, encrypted, unverified pending inbox entries through the server function; no browser database writes or customer attribution, because PG&E may return visitors without an app session.
- Resolve demo screenshot asset pointers against the published Lovable host, because the external GitHub Pages site does not serve Lovable's asset infrastructure paths.