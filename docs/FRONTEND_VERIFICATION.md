# Frontend verification and handover

Branch: fix/frontend-completion. This is a demonstration, not an authenticated or financial system. Use fictional inputs only. No backend or production deployment is included.

## Local verification
1. git fetch origin
2. git switch fix/frontend-completion
3. git pull --ff-only
4. npm ci (use a Node version supported by the locked Vite dependency)
5. npm test
6. npm run build
7. npm run dev

If dependency installation fails, record the Node version and exact error; do not silently replace the lockfile.

## Browser acceptance (pending)
At 320, 390, 768, 1024 and 1440px, verify navigation, keyboard focus, reduced motion, image loading, and no unexpected horizontal overflow. Visit all manifest routes, all 37 state communities and invalid destination/tour/trip URLs. Refresh nested routes and verify hosting SPA fallback independently. Test both membership plans (6000/13000 NGN), fixed amount, password recovery preview, explicit demo dashboard access. Create a fictional trip and inspect its detail from My trips; add a fictional family traveller; request a tour and inspect My bookings; submit a positive contribution preview and confirm no balance changes. Try blank and invalid inputs. Verify session-memory records disappear after refresh. Check profile, settings, benefits, national and state admin previews; these are not live authorization. Verify public profile never exposes private fields. Check browser console and network failures. Record screenshots and pass/fail by route. 

## Known gaps
Profile editing, savings goal creation, upgrade, public third-party contribution entry, QR/card issuance, administrative record operations and benefits remain previews or incomplete; verify these against client requirements before final sign-off. Demo trip preferences and booking traveller details are not persisted. No real payments, identity, balances, rewards or permissions. No browser or build execution evidence is claimed by this document.

## API integration direction
The existing mockServices module has typed synchronous demo methods for trip drafts, bookings, travellers and contribution previews. Future HTTP adapters must be asynchronous and use server-owned identity, resource IDs, validated request/response schemas, loading/error states and pagination. Do not treat mock IDs as production IDs. Use integer minor units for money at the API boundary; display NGN in the UI. Never pass raw card data or store credentials in browser storage. A pending contribution is not a ledger entry. Authorize every request server-side; enforce state scope and public-profile consent. See BACKEND_PHASES.md. Endpoint names below are proposals, not implemented contracts.

| Journey | Proposed API |
|---|---|
| Identity | /api/v1/auth/register/, login/, verify/, password-reset/ |
| Directory | /api/v1/states/, destinations/, events/, products/, tours/ |
| Membership | /api/v1/me/membership/, membership/applications/, membership/upgrade/ |
| Member | /api/v1/me/profile/, me/card/, public-profiles/{token}/ |
| Travel | /api/v1/me/trips/, me/travellers/, me/bookings/ |
| Savings | /api/v1/me/savings/goals/, contributions/, me/transactions/ |
| Benefits | /api/v1/me/benefits/ |
| Admin | /api/v1/admin/reports/, discrepancies/ (role and state scoped) |

Standard errors: field validation 400, unauthenticated 401, forbidden 403, unknown record 404, conflict 409, rate limit 429, transient service failure 503. Payment status and balances are authoritative only from the server. Unresolved rules remain in open-questions.md.

## Revised community branch
Use branch feat/revised-community-structure for the updated frontend. See REVISED_COMMUNITY_FRONTEND.md and scripts/review-smoke.mjs. New account preview is separate from the paid sample, and profile completion and payment are independent. No real payments or authentication; use fictional inputs. Town fixtures are starter data only. Prior checklist for paid sample remains applicable.

Follow-up review: initial registration selected plan must appear immediately in dashboard as awaiting discussion; request discussion, use explicitly labeled staff-assignment simulation, return to overview, confirm plan visible. Check no preset prices on membership or tour pages. Navigate Explore Nigeria → Osun → Osogbo → Sacred Grove; breadcrumb returns to town; wrong-town place URL is rejected; towns without content show a clear empty state.
