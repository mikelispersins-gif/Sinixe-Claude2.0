---
name: graphify
description: >
  Use Graphify to map a large or unfamiliar codebase into a queryable knowledge
  graph, trace dependencies and callers, and answer architecture questions with
  scoped graph queries instead of repeatedly reading the whole repository.
---

# Graphify

Official project: https://github.com/Graphify-Labs/graphify

Graphify is a local-first codebase knowledge-graph tool for coding assistants. Its CLI can parse supported source code into a graph, produce a visual graph and report, and answer scoped questions about symbols, dependencies, and paths. It is most useful for large or unfamiliar repositories—not every small coding task.

## When to use it

- The repository is large or unfamiliar.
- A change touches shared code and callers/dependencies need tracing.
- Debugging requires understanding how components connect.
- Repeated sessions are spending time re-discovering architecture.

Skip it for a small single-file change, a tiny repository, or a task where the relevant code is already clear. Graph creation and queries have setup and runtime overhead; they do not automatically save tokens on every task.

## Typical workflow

The upstream project currently documents installation through the `graphifyy` package and a platform-specific `graphify install` command. It requires a supported Python version and a suitable package runner. Exact requirements and commands may change, so consult the official README before setup.

After installation, the documented Claude Code workflow uses `/graphify .` to build a graph for the current project. The tool can create a `graphify-out/` directory containing a visual graph, a report, and graph data. Use its documented query, path, and explain commands to retrieve only relevant architecture context.

Refresh the graph after significant code changes using the current upstream update workflow. Do not assume a graph is current just because it exists.

## Safe setup

- This repository includes guidance only; Graphify CLI is not installed or tested here.
- Review the official source, license, releases, install scripts, dependencies, and permissions before installing.
- Prefer the local graph workflow for private code; understand which document/media processing steps may use an AI backend before enabling them.
- Review any hooks or persistent assistant instructions before activating them. Do not silently modify global Claude Code settings.
- Keep generated graph files and caches out of commits unless the project intentionally shares them.
- Never put API keys or credentials in the repository.
- For a minor, involve a parent/guardian before installing software or changing global developer-tool settings.

## Accuracy and token-use rules

- Treat graph edges marked as inferred differently from edges extracted directly from source.
- Verify important conclusions against the actual source files before editing.
- Use graph queries to narrow down relevant files, then read the exact code needed.
- Do not claim a guaranteed percentage reduction in tokens or usage. Measure actual results on the project.
- Do not use Graphify to bypass provider quotas, access controls, or account rules.
