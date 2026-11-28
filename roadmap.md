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