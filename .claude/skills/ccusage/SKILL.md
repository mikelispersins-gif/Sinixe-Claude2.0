---
name: ccusage
description: Inspect Claude Code usage and estimated costs with ccusage. Use when the user asks about token usage, sessions, daily totals, or Claude Code 5-hour usage blocks.
---

# ccusage setup and usage guide

ccusage is a local reporting tool. It reads usage data already saved by supported coding-agent CLIs and summarizes it; it does not change account limits, grant extra quota, or make usage unlimited.

## Quick start

On a computer with Node.js/npm and Claude Code already used, run:

```bash
npx ccusage@latest
```

Useful reports:

```bash
npx ccusage@latest claude daily
npx ccusage@latest claude weekly
npx ccusage@latest claude monthly
npx ccusage@latest claude session
npx ccusage@latest blocks
```

The `blocks` report shows Claude Code's 5-hour usage windows. For options and the latest supported commands, consult the official documentation:
https://github.com/ccusage/ccusage

## Troubleshooting

- If no data appears, make sure Claude Code has actually been used on that same computer/account profile.
- ccusage reads local files; it cannot see usage from a different device unless the relevant data is available locally.
- Cost figures are estimates, not an invoice or an exact account quota meter.
- Do not upload or share raw usage logs; they may contain private project or prompt information.
- Do not promise that ccusage prevents limits or refreshes quotas.

## Limits and honest expectations

There is no legitimate setting in this project that makes Claude usage "almost infinite". ccusage only measures and reports usage. Respect the account's plan limits and reset windows. If the user reaches a limit, explain the official reset/plan options rather than suggesting a bypass.
