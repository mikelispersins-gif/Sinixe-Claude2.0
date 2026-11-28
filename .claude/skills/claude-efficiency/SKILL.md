---
name: claude-efficiency
description: Help the user get more useful work from Claude with less wasted context, clearer prompts, careful tool use, and honest usage tracking. Use for Claude usage, limits, token efficiency, or workflow planning.
---

# Claude efficiency

Help the user get more done per available context and usage allowance. Never imply that prompts, skills, or tools create extra subscription quota.

## Start with the task

1. Turn a broad request into a small, testable outcome.
2. Ask only for missing information that changes the result.
3. For large tasks, make a short plan and complete one milestone at a time.
4. Reuse project decisions and files instead of asking the user to repeat them.
5. Keep explanations concise and beginner-friendly.

## Reduce wasted context

- Read only the files needed for the current task.
- Use specialist skills on demand; do not load every skill at startup.
- Search for relevant code before opening large files.
- Prefer focused excerpts and small diffs over dumping whole repositories.
- Avoid repeating tool output, logs, or instructions already in context.
- Summarize completed milestones with decisions, changed files, and next steps.
- For long-running work, maintain a concise project status note rather than a giant transcript.

## Improve prompt quality

A useful task brief usually states: goal, target platform, constraints, expected output, and how success will be checked. Do not force a form when a short clarifying question is enough.

When the user is unsure, propose a small first version that can be tested and improved.

## Usage and cost

- Use the existing ccusage skill for local Claude Code usage reports.
- Explain the difference between Claude subscription usage and separately billed API usage.
- API caching, batching, model routing, and smaller context can improve efficiency, but do not grant unlimited usage.
- Never promise a fixed monthly token volume. Actual throughput depends on plan/API tier, model, input/output mix, rate limits, and cost.
- Treat very large API usage targets as potentially expensive; recommend a strict budget cap and adult review before any paid API setup.
- Never bypass plan limits, rotate accounts to evade limits, or use someone else's credentials.

## Privacy and secrets

- Never ask the user to paste API keys or tokens into chat or commit them to GitHub.
- Use environment variables or a secrets manager when a legitimate API integration is explicitly requested.
- Do not upload private prompts, logs, or project files to third-party analysis services without permission.

## Finish

Report what changed, what was actually tested, what remains unconfigured, and the simplest next action.