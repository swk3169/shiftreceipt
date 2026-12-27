# Remaining approval gates — pick once

Everything local is prepared. The steps below need explicit user approval
because they create accounts, publish, deploy, or can cost money.
Recommended: approve gates 1–3 together (account check + skill install),
then review before anything public.

## Gate A — account check (no creation yet)
- [ ] Check whether a Builder Center profile already exists
- [ ] Check whether an AWS account already exists and whether a payment
      method is required
- Cost: none. Output: a yes/no report before any signup.

## Gate B — Agent Toolkit skill install
- [ ] Install AWS CLI v2 / Node 24 prerequisites if missing
- [ ] Run `aws agent-toolkit add-skill --skill-name aws-amplify`
- [ ] Capture evidence per `docs/agent-toolkit-evidence-checklist.md`
- Cost: none expected. Changes local machine only.

## Gate C — public GitHub repository
- [ ] Create public repo, push prototype + amplify/ + docs/
- [ ] Confirm no secrets, no personal data, fake demo data only
- Cost: none. This is the first public step.

## Gate D — Amplify deploy (free tier)
- [ ] Connect repo to Amplify Hosting, deploy backend (Auth/Data/Storage)
- [ ] Set cost alerts and confirm free-tier limits in console first
- [ ] Verify public URL in a fresh browser, seed demo store
- Cost: free tier expected; payment method may be required by AWS.
      Do not enable anything billable beyond free tier without re-approval.

## Gate E — public video + Builder Center post
- [ ] Upload demo video (under 3 min, competition named aloud,
      `#AWSAmplifyCompetition` first in description)
- [ ] Publish Builder Center post (500+ words, `#workplace-efficiency`)
- Cost: none.

## Gate F — final submission
- [ ] Show final package (URL, repo, video, post) and get approval
- [ ] Submit before internal deadline 2027-01-14 KST
      (official: 2027-01-15 23:59 PT = 2027-01-16 16:59 KST)

## One-choice summary for the user

1. "A부터 해줘" — account check only, report back.
2. "A+B 해줘" — account check, then skill install with evidence capture.
3. "A+B+C 해줘" — also create the public repo.
4. Deploy (D), publish (E), submit (F) always get a fresh approval each.
