# PG&E sample pages

- [x] Add isolated branded sample connect, scope, and callback pages without PG&E API calls.
- [x] Store encrypted pending authorizations and unverified webhook messages with admin-only reads.
- [x] Deploy and test webhook POST, callback storage, access rules, and local direct page loads.
- [x] Report registration addresses and production limitations.
- [x] Confirm custom-domain pages are deployed: slashless requests redirect (301) to physical route directories returning 200.
- [x] Save sample callback codes without login and verify in a fresh private browser session; confirmed encrypted pending record in storage.
- [x] Document the notification host safety rule and confirm the sample secret's storage.
- [ ] Verify the updated signed-out callback on gridforge.energy after GitHub Pages deploys the synced commit; external deployment awaits Git sync.
- [ ] Supply a GridForge-controlled public notification URL; the current function uses a managed Cloud address, which cannot be displayed in this chat.

# Public legal pages, footer links, and cookie banner

- [x] Update privacy tables and globally acceptance-only click disclosure; retain December 3, 2026 effective date; verify shipped global defaults, acceptance/rejection/GPC, all route footer links, and mobile layout.

- [x] Add `/privacy`, `/terms`, `/security`, footer links on every page, `/pge/connect` & `/pge/scope` links, static postbuild routes, and Consent Mode cookie banner (GPC treated as Reject).
- [x] Add CCPA 12-month collection table, request timeline/agent/children/SPI/GPC clauses to `/privacy`, and Notice at Collection box to `/pge/connect` and `/login`.
- [x] Verify build (`build OK`), 12 unit tests, and Playwright checks (blocking modal, `/privacy` bottom panel + padding, Reject/Accept persistence, Cookie settings, GPC, mobile overflow).
- [ ] Confirm HTTP 200 on `https://gridforge.energy/privacy`, `/terms`, and `/security` after GitHub Pages deploys the pushed commit; currently 404 until Git sync and Pages workflow complete.