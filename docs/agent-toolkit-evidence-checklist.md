# Agent Toolkit evidence checklist

The hackathon requires proof that the AWS Agent Toolkit Amplify skill was
installed and used to build the app. Evidence is captured during the real
build, never reconstructed afterwards. Nothing on this list has been done
yet; every item waits for user approval.

Official install command (AWS Amplify docs, "Deploy with AI coding agents",
checked 2026-12-27): https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.html

```bash
aws agent-toolkit add-skill --skill-name aws-amplify
```

Prerequisites from the same page: AWS CLI v2 latest, AWS credentials,
Node.js 24 or later, Amplify permissions.

## Capture list

- [ ] Pre-install state: `aws --version`, `node --version` output (no account IDs)
- [ ] Install command and full output, saved to `docs/agent-toolkit-proof.txt`
- [ ] `aws agent-toolkit list-installed-skills` output showing aws-amplify + version
- [ ] Agent restart confirmation after install
- [ ] The exact prompt given to the agent for the first Amplify task
- [ ] One concrete decision the skill changed (before/after diff or commit)
- [ ] One thing fixed by hand that the skill got wrong or left open
- [ ] Generated/changed files from the skill-guided step (commit hashes)
- [ ] Sandbox or preview deploy output with the Visit/preview URL
- [ ] Production deploy success screen (account ID, ARNs, payment info cropped out)
- [ ] README "Built with the AWS Agent Toolkit" section linking the proof file
- [ ] Builder Center post paragraph naming the skill, version, and what it did

## Redaction rules

- Never commit: access keys, session tokens, account ID, payment details,
  `amplify_outputs.json` with real endpoints if the skill advises against it,
  personal email addresses in screenshots.
- Proof file keeps commands and results, not credentials. When in doubt,
  crop wider and say less.

## Honesty rule

The local prototype (2026-12-27) was built before skill installation and
does not claim Agent Toolkit evidence. The README and Builder Center draft
say so explicitly; update both only after the boxes above are real.
