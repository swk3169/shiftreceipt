# The Handover Note That Refuses to Disappear

Category tag: `#workplace-efficiency`

> Draft prepared 2026-12-27. Placeholders in [brackets] are filled with real
> links, the installed skill version, and console-verified costs before
> publishing. Nothing here claims a deployment that has not happened yet.

## The problem: the fridge warning leaves with the shift

In a small store, the most important information is rarely in a system. It is
in a chat thread, on a sticky note, or in the head of the person whose shift
just ended. The fridge is running warm. The eggs sold out. A tile cracked by
the entrance. A regular asked for oat milk for the third time this week.

When the next shift starts, each of these facts has to survive a handover.
Usually it does not. The chat scrolls away, the note falls off the counter,
and the new person discovers the warm fridge hours later, after the dairy
has already suffered. The owner then reads every message from every shift
just to find the three things that actually need attention.

I know this failure mode from running store operations: early-morning phone
calls, stock moving in and out, staff changing mid-day. The work was never
short of information. It was short of information that stayed put.

## The idea: only what is unresolved stays

ShiftReceipt is an exception-first handover app for small stores. Staff do
not write a shift report. They leave one photo and one line: what happened,
and what the next shift needs to know. That item enters a queue sorted by
urgency, then by age. The next shift taps "Seen it" or "Done". Anything
still open at handover is carried to the following shift automatically,
with a visible count of how many shifts it has survived.

That carry-over count is the heart of the product. A normal to-do list lets
unfinished work sink. ShiftReceipt does the opposite: the longer an item
lives, the more visible it becomes. The owner does not read chat history in
the morning. The owner sees three numbers — open, urgent, carried over —
plus the oldest item and any category that keeps repeating. Exceptions only.
Everything resolved politely gets out of the way.

## How it is built on Amplify

[Live app URL] · [Public GitHub repository]

- **Amplify Hosting** serves the mobile-first web app. Judges open one URL
  and land directly in a seeded demo store. No signup wall, because a demo
  that starts with a login form is a demo nobody finishes.
- **Amplify Data** holds two models: `Store` and `ShiftException`. The
  exception carries title, note, category, urgency, status, photo key,
  who created, acknowledged, and resolved it, and the carry-over count.
- **Amplify Storage** holds photo evidence. A photo makes a handover note
  undeniable in a way text never is: the cracked tile, the loose fridge
  seal, the empty shelf.
- **Amplify Auth** is for real stores. The demo store stays guest-readable
  so anyone can try the full flow, while real store data requires sign-in
  and guests never get delete permission.

The owner brief is computed with deterministic rules, not an AI model. Open
count, urgent count, oldest item, repeat category — these are arithmetic,
and arithmetic should be instant, free, and never hallucinated.

## Built with the AWS Agent Toolkit

[To be completed after installation: skill name and version, the install
command `aws agent-toolkit add-skill --skill-name aws-amplify`, one decision
the skill changed, and one thing fixed by hand. The local prototype was
built before skill installation; the Amplify migration is where the skill
evidence is captured, in `docs/agent-toolkit-proof.txt` in the repository.]

## The aha moment

My first instinct was to add features: shift reports, checklists, comments.
Then I watched the queue behave. The moment an unresolved item survived its
second handover and showed "Carried over 2×", the product explained itself.
The feature was not documentation. The feature was refusal to forget.
Everything else — reports, summaries, dashboards — is decoration next to
that one behaviour. So the interface got simpler, not richer: one queue,
two buttons, three numbers for the owner.

## What I learned

First, demo access is a feature. If a judge needs an account to see value,
the value might as well not exist. Seed data and guest access are part of
the product design, not an afterthought.

Second, constraints improve honesty. Keeping paid AI out of the core path
forced the owner brief to be exact and explainable. If a future version
adds summarisation, it will sit on top of numbers that are already correct.

Third, [one concrete Amplify lesson from the real build — authorization
modes, storage paths, or sandbox workflow — to be written after deployment,
not invented before it].

## Operating cost

[To be filled from the AWS console after deployment: free-tier usage for
Hosting, Data, Storage, and Auth at demo scale, cost alert threshold, and
the expected monthly cost if a single small store used it daily. This draft
deliberately does not claim zero dollars before the console says so.]

## What I would do differently

I would start with the carry-over rule on day one instead of discovering it
through the queue. I would also add a weekly repeat-pattern view for owners,
because "Fridge keeps coming up" is the beginning of a maintenance decision,
not just a handover note. And I would test with one real store earlier:
five staff, one week, count how many exceptions survive two handovers
before and after. That number is the whole pitch.

ShiftReceipt does not try to run the store. It does one thing: nothing
unresolved disappears. For a small team handing over three times a day,
that is the difference between a note and a system.
