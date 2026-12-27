# ShiftReceipt data model (proposed Amplify Gen 2)

Status: prepared locally, not deployed. Source of truth for the schema is
`amplify/data/resource.ts`; this document explains the decisions.

## Models

### Store
| Field | Type | Notes |
|---|---|---|
| name | string, required | Display name. Demo store uses a fake name. |
| isDemo | boolean, default false | Marks the seeded judge demo store. |
| exceptions | hasMany ShiftException | One store, many exceptions. |

### ShiftException
| Field | Type | Notes |
|---|---|---|
| storeId | id, required | Parent store. Secondary index starts here. |
| title | string, required | What happened, max 60 chars in UI. |
| note | string, required | One line for the next shift, max 90 chars in UI. |
| category | enum Stock/Fridge/Damage/Customer/Facility | Drives icon and repeat-pattern summary. |
| urgency | enum urgent/normal/low | Queue sort: urgency first, then oldest. |
| status | enum open/resolved | The core state. Open items never auto-expire. |
| photoKey | string | Amplify Storage key, e.g. `demo/<id>.jpg`. Never a public URL in the DB. |
| createdByLabel | string, required | Human label such as "Mina · Evening". No personal data in demo. |
| acknowledgedByLabel | string | Set by "Seen it"; cleared on carry-over. |
| resolvedByLabel | string | Set by "Done". |
| carriedCount | integer, default 0 | How many shifts this item survived. The product's signature metric. |
| acknowledgedAt / resolvedAt / lastCarriedAt | datetime | Audit trail for the owner brief. |

## Authorization decisions

- Judges must reach a working queue in one click (ship gate), so the demo
  store is guest-readable and guests may create/update demo exceptions.
- Guests never get delete. Real-store data requires authentication.
- Known gap to close before any production use: guest writes are not yet
  scoped to the demo store only. Fix with a custom authorizer or a
  Lambda-backed mutation that rejects non-demo storeIds for guests.
- Storage mirrors this: `demo/*` guest-readable/writable for judging,
  `stores/{entity_id}/*` owner-scoped for real stores.

## Carry-over rule

On shift handover, every `open` exception: `carriedCount += 1`,
`acknowledgedByLabel = null`, `lastCarriedAt = now`. Resolved items are
untouched. The prototype simulates this with a button; the Amplify version
keeps the same rule, triggered by the handover action (no scheduler needed
for the hackathon scope).

## Owner morning brief (deterministic, no AI dependency)

Computed from open exceptions only: open count, urgent count, carried-over
count, oldest item, repeat category (count > 1). Client-side rules first;
Amplify Functions only if a scheduled brief is added later.

## Seed data

`docs/seed-data.json` holds the demo store and five sample exceptions
(4 open, 1 resolved), matching the local prototype seed.
