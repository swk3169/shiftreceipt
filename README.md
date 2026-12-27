# ShiftReceipt

**Only what's unresolved stays.**

Exception-first shift handover for small stores. Staff leave a photo and one
line; unresolved items are carried to the next shift instead of disappearing
into chat history; the owner gets a morning brief with exceptions only.

Built for the AWS Amplify Your Ideas Hackathon (`#workplace-efficiency`).

- Live app: _pending deployment approval_
- Demo video: _pending upload approval_
- Builder Center post: draft in `docs/builder-center-post.md`

## Try it in 60 seconds

1. Open the app. You land in a seeded demo store — no login.
2. Read the owner brief at the top: open, urgent, carried over.
3. In the staff queue, tap **Seen it** on one item and **Done** on another.
4. Add your own exception with **Leave a note** (photo optional).
5. Tap **Hand over to next shift**. Everything still open is carried over,
   its count goes up, and acknowledgements reset. That is the product.

Local run (no build step, no dependencies):

```bash
python3 -m http.server 8765
# open http://127.0.0.1:8765/index.html
```

## Why this exists

Small-store handovers live in chat threads, sticky notes, and memory. When
the shift changes, unresolved problems — a warm fridge, a sold-out staple, a
cracked tile — are forgotten instead of solved, and the owner reads every
message to find the few things that matter. ShiftReceipt keeps only
exceptions, attaches photo evidence, records who saw and resolved each item,
and refuses to let open items expire.

## Architecture

| Piece | Service | Role |
|---|---|---|
| Web app | Amplify Hosting | Mobile-first UI, public judge URL |
| Exception queue | Amplify Data | `Store` and `ShiftException` models (`amplify/data/resource.ts`) |
| Photo evidence | Amplify Storage | `demo/*` for judging, owner-scoped paths for real stores |
| Sign-in | Amplify Auth | Email sign-in for real stores; demo stays login-free |
| Owner brief | Deterministic rules | Open/urgent/carried counts, oldest item, repeat category. No AI dependency in the core path |

Backend definitions are prepared in `amplify/` (`backend.ts`, `auth/`,
`data/`, `storage/`) in Amplify Gen 2 style. `data-adapter.js` isolates the
UI-to-model mapping so migration replaces load/save, not screens. Seed data
is in `docs/seed-data.json`; schema decisions are explained in
`docs/data-model.md`.

Current status, honestly: this repository state is a local prototype with
sample data in `localStorage`. Deployment, public repository, video upload,
and submission each wait for explicit approval — see
`docs/approval-gates.md`.

## Built with the AWS Agent Toolkit

The Amplify skill from the AWS Agent Toolkit
(`aws agent-toolkit add-skill --skill-name aws-amplify`) is installed and
used during the Amplify migration stage, with evidence captured in
`docs/agent-toolkit-proof.txt` per `docs/agent-toolkit-evidence-checklist.md`.
The earlier local prototype does not claim that evidence; this section is
updated with the installed version and concrete examples once the migration
actually happens.

## Operating cost

To be filled from the AWS console after deployment: free-tier usage at demo
scale, cost-alert threshold, and expected cost for one small store. This
README deliberately does not claim zero dollars before the console says so.
Core path has no paid AI or external API dependency.

## Repository guide

- `index.html`, `styles.css`, `app.js` — the app UI and local demo logic
- `data-adapter.js` — UI item ↔ Amplify `ShiftException` mapping
- `amplify/` — proposed Gen 2 backend definitions (auth, data, storage)
- `amplify.yml` — proposed Hosting build spec for the static prototype
- `docs/data-model.md` — schema and authorization decisions
- `docs/builder-center-post.md` — 500+ word post draft
- `docs/video-script.md` — 2:20 demo video script
- `docs/agent-toolkit-evidence-checklist.md` — skill evidence capture plan
- `docs/approval-gates.md` — remaining approval steps
