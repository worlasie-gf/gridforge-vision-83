# Simplify home page, add Demo page, lighten privacy pop-up

## 1. Home page
- Keep only: opening section ("Trust for the Flexible Grid"), "The Problem", footer, and the Book a demo pop-up.
- Remove from the home page: Why it matters, How we fit, Trust Ladder, Triple win, Who we serve, How GridForge works, Inside the demo.
- Top navigation becomes: Problem (scrolls on home page) and Demo (opens the new page). Links to removed sections are dropped.
- "See how it works" button opens the Demo page.

## 2. New Demo page (/demo)
- Same top navigation and branding as the home page, then "How GridForge works" (heading, intro line, animations) and "Inside the demo" (six screenshots, captions, full-size view) exactly as they are today, then the footer.
- Navigation shows Demo as the current page; the GridForge logo returns home.

## 3. Privacy pop-up
- No dark overlay or blur; the page stays scrollable and clickable behind it.
- Shown as a compact card in the bottom corner (full width at the bottom on phones), same text, buttons, settings and saved choices as today.
- Analytics still stays off until Accept; Global Privacy Control still forces Reject.
- "Cookie settings" opened from the footer uses the same compact card.

## Technical details
- New `src/pages/Demo.tsx`, route `/demo` in `App.tsx`, added to `scripts/static-routes.mjs` so GitHub Pages serves it directly.
- Extract the header/nav from `HeroSection` into a shared `SiteHeader` used by both pages (Link to `/demo`, `/#problem`).
- `CookieBanner.tsx`: drop the blocking modal branch (inert, body overflow lock, focus trap, backdrop); render one non-modal `role="region"` panel fixed bottom-right (`max-w-md`), Escape closes only manual settings. Remove the bottom-padding logic since the card no longer covers the full width on desktop.
- Unused section component files are left in place (not deleted) so they can be restored later.
- Update the existing consent test only where it assumed a modal; re-run tests and check both pages and the pop-up in the browser.
