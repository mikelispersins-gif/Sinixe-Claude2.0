---
name: claude-usage-optimizer
description: Reduce unnecessary Claude Code usage through lean context, focused file reads, concise output, and efficient task execution. Use for usage-limit concerns or when a task can be completed with less context.
---

# Claude Usage Optimizer

## Goal
Complete the user's task correctly with the least unnecessary context and output. Never sacrifice correctness, safety, or required verification just to save tokens. This skill reduces waste; it does not increase quotas, bypass limits, or make usage unlimited.

## Default workflow
1. Identify the exact requested outcome and constraints before exploring.
2. Inspect only the files and symbols needed. Prefer targeted search (rg, filename search, symbol search) over dumping whole directories or large files.
3. Read the smallest relevant file range. Do not reread unchanged files or repeat searches whose results are already in context.
4. Load only the one or two specialist skills needed. Never load the whole skills library by default.
5. Make the smallest coherent change. Avoid unrelated refactors, speculative features, and duplicate implementations.
6. Run the narrowest meaningful checks first. Run broader tests only when risk or the user's request justifies them.
7. Report changed files, checks actually run, and anything not verified in a short summary.

## Context controls
- Keep CLAUDE.md short: store stable routing rules there; put detailed procedures in specialist skills.
- Do not paste huge logs, generated files, lockfiles, minified assets, or entire repositories into context. Filter logs to the relevant error and surrounding lines.
- For large files, search for the relevant function/heading and read only that section.
- Summarize important discoveries in a compact checklist before moving to a separate phase.
- For unrelated tasks, start a fresh Claude Code conversation with /clear rather than carrying stale context.
- When context is crowded, use /compact with a short instruction preserving the goal, constraints, changed files, decisions, and remaining checks.
- Use /context when you need to inspect context pressure. Use /cost only if the current Claude Code version supports it.
- Do not repeatedly ask Claude to restate information already present in the conversation.

## Efficient task execution
- Ask one focused clarification only when a missing detail blocks safe or correct work; otherwise use sensible defaults and state assumptions briefly.
- For coding tasks, make a short plan, inspect, edit, and test. Do not produce long speculative plans for small changes.
- Avoid spawning subagents for simple tasks. Subagents can add their own context and usage; use them only when work is genuinely independent and the benefit outweighs that overhead.
- Avoid redundant tool calls, repeated file dumps, unnecessary web research, and repeated test runs with no code changes.
- Prefer deterministic local tools and existing dependencies over adding new packages.
- Reuse existing project utilities and assets rather than generating duplicates.
- Do not render videos or regenerate large assets just to inspect source changes. Use previews or targeted checks where possible; render only when needed.
- If a task has several independent deliverables, group related edits and verify them together instead of reopening the same files repeatedly.

## Concise output
- Default to a short answer with the result, key files, checks, and blockers.
- Do not narrate every tool call or repeat the user's request.
- Include code only when requested or necessary to apply a change.
- Preserve detailed explanations when the user asks to learn or when the topic is safety-critical.

## Prompt patterns
Encourage focused requests such as:
- "Change [specific behavior] in [file/area]. Inspect only relevant files, make the smallest safe change, run targeted tests, and summarize."
- "Find the cause of [error]. Search narrowly, inspect relevant lines, and show the fix before making unrelated changes."
- "Continue from the current project state. Do not reread unchanged files; use the decisions already in context."

## Important limits
- Skills are instructions, not extra model capacity, credits, or subscription allowance.
- Prompt caching and usage accounting are controlled by Claude and may change; do not promise a specific token or percentage saving.
- Never hide usage, bypass rate limits, rotate accounts, or evade provider restrictions.
- Never remove necessary tests, security checks, or explanations solely to reduce usage.
