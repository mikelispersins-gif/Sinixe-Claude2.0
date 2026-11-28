---
name: context-toolkit
description: Choose optional local tools and built-in Claude Code features that can reduce wasted context and verbose tool output. Use for token usage optimization and context management.
---

# Context toolkit

Goal: reduce unnecessary context consumption without hiding important information or changing correct results. This guide is advisory; it does not install or activate third-party tools.

## Start with built-in features

- Keep `CLAUDE.md` short and route detailed workflows to skills loaded only when relevant.
- Use `/clear` between unrelated tasks and `/compact` when continuing a crowded session.
- Use `/context` and `/usage` to inspect context and usage where supported.
- Claude Code's on-demand tool search is enabled by default in current versions; do not add legacy environment flags unless troubleshooting a specific version.
- Keep MCP servers and plugins limited to those needed for the task.

## Optional tools

### Graphify

Use for large or unfamiliar multi-file repositories where dependency and call relationships are hard to discover. It builds a local code knowledge graph and supports scoped queries. It is not automatically beneficial for small projects, single-file edits, or files Claude already knows. Building the graph and querying it still have overhead. Review the official project, permissions, and install instructions before enabling its hooks or MCP server.

Official project: https://github.com/Graphify-Labs/graphify

### Context Compress

An optional MCP/CLI tool that filters or summarizes large shell/tool outputs before they enter the conversation context. It may help with huge test logs, build output, and long command results. Filtering can omit details: retain searchable/raw output when exact lines, stack traces, or complete logs matter. Test on a harmless command first and compare the result with the original.

Official project: https://github.com/Open330/context-compress

### ccusage

Use the existing ccusage skill to inspect daily, session, monthly, and usage-block patterns. It is a measurement tool, not a token reducer or quota extender.

### Other context optimizers

Treat third-party hooks and plugins as optional, untrusted code until reviewed. Check maintenance, license, permissions, data handling, and whether they invoke extra model calls. Some "compression" tools use another model to summarize output; those calls can add usage and summaries can lose details.

## Selection rules

- Small edit: use native Read/Grep/Glob and targeted diffs; skip Graphify and compression layers.
- Large unfamiliar repo: consider Graphify, then compare actual usage with and without it.
- Huge terminal output: consider Context Compress or targeted shell filters; preserve raw logs for debugging.
- Usage diagnosis: use ccusage and Claude Code's own usage/context commands.
- Never install every tool at once. Add one optional component at a time and measure whether it helps.

## Safety and honesty

- These tools do not increase subscription quotas, bypass usage limits, or guarantee a percentage saving.
- Never claim a tool is installed, connected, or active until setup and a small test succeed.
- Do not upload private source code, transcripts, or prompts to third-party services without explicit permission.
- Do not put credentials in the repository. Review scripts and hooks before running them.
- For a minor, get a parent/guardian involved before installing software that changes global Claude settings or before any paid service.
