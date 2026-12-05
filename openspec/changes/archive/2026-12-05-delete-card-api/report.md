# Report: delete-card-api

## Summary

Implemented server-side card deletion for KAN-3 (Topic 3: Express.js Basics). The delete button on the board was broken after migrating from the mock server (json-server) to a custom Express server. The client sends `DELETE /api/cards/:id` but the server responded with HTML 404 instead of JSON.

## Changes Made

### Server code (committed in `a253478`)

1. **`server/index.ts`** — Added `express.json()` middleware before routes, added 404 JSON handler after routes, added error middleware with 4 parameters `(err, req, res, next)` after the 404 handler.

2. **`server/routes/cards.router.ts`** — Fixed route from `DELETE /card` to `DELETE /cards/:id` to match the client's request path.

3. **`server/controllers/cards.controller.ts`** — Changed `req.query.id` to `req.params.id` to extract card ID from URL path. Replaced `res.sendStatus()` with JSON responses: `res.status(204).send()` for success and `res.status(404).json({ error: "Card not found" })` for not found.

4. **`server/services/cards.service.ts`** — Fixed `deleteCard` to correctly compare array lengths before and after filtering (using `oldCards` variable).

5. **`server/middlewares/checkCard.ts`** — Added `.trim()` to title validation so whitespace-only titles are rejected. Replaced `res.sendStatus(400)` with `res.status(400).json({ error: "Title is required" })`.

### OpenSpec artifacts

- `proposal.md` — Why and what changes, capabilities affected.
- `specs/board-cards/spec.md` — Requirements for DELETE /cards/:id, JSON error responses, error middleware, and client compatibility. Status code 204 explicitly specified.
- `design.md` — Minimal server changes, order of middleware, what doesn't change.
- `tasks.md` — 6 tasks with file paths and verification steps.

## Verification Results (Manual Testing)

All tests performed on the actual running server at `http://localhost:3001`:

| # | Test | Result | Details |
|---|------|--------|---------|
| 1 | GET /cards | PASS | Status 200, returns array of cards |
| 2 | DELETE /cards/1 (existing) | PASS | Status 204, empty body |
| 3 | DELETE /cards/nonexistent | PASS | Status 404, Content-Type: application/json, body: `{"error":"Card not found"}` |
| 4 | GET /unknown (unknown route) | PASS | Status 404, Content-Type: application/json, body: `{"error":"Not found"}` |
| 5 | Card persists after deletion | PASS | GET /cards after DELETE shows card removed (2 cards instead of 3) |
| 6 | POST /cards (express.json) | PASS | Status 201, card created with new id |
| 7 | Client code unchanged | PASS | `git diff main -- client/` is empty |
| 8 | Status 204 in spec | PASS | `spec.md:11` explicitly states `MUST вернуть статус 204` |
| 9 | Error middleware (4 params) | PASS | Registered as `(err, req, res, next)` — 4 parameters — after all routes. Express recognises it as error handler. |
| 10 | Whitespace-only title rejected | PASS | `checkCard.ts` uses `!req.body.title || !req.body.title.trim()` — returns 400 JSON |

## Decisions

- **Status code for successful deletion:** 204 No Content (no body). Documented in `spec.md` and implemented in controller.
- **Error response format:** JSON `{ "error": "description" }` for both 404 (not found card) and 400 (invalid title).
- **No client changes:** Server was adapted to match the existing client API (`DELETE /api/cards/:id`).

## What Was Not Done

- **Automated tests:** Vitest is not installed, no `test` script in `package.json`. Manual testing was performed instead. Automated tests are not a KAN-3 acceptance criterion.
- **Git history reordering:** The implementation is in a single commit `a253478`. The teacher requires a sequence of commits (setup → solution → implementation → archive), but this was not done to avoid rewriting history without explicit permission.

## Archive

This change is archived as `2026-12-05-delete-card-api` with all five required artifacts:
- `proposal.md`
- `specs/board-cards/spec.md`
- `design.md`
- `tasks.md`
- `report.md`
