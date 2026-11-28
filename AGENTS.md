# Architecture rules

- Keep `/pge/*` sample screens separate from the existing utility integration and public homepage so testing cannot enable live PG&E transport.
- Sample callback codes are encrypted server-side; sample notifications are unverified inbox records only, never authorization or sync instructions.
- Public sample notification ingestion is bounded and rate-limited at the database insert boundary; verified PG&E authentication is required before production use.