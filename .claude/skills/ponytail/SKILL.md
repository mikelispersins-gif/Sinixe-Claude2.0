---
name: ponytail
description: >
  Ponytail coding workflow: make the smallest complete change that solves the
  task, avoiding over-engineering while preserving correctness and safety.
  Use on coding, fixing, refactoring, reviewing, and dependency decisions.
  Levels: lite, full (default), ultra.
argument-hint: "[lite|full|ultra|off]"
license: MIT
---

# Ponytail

Use the smallest complete implementation that solves the user's actual task. End coding-task replies with one or two concise lines stating what was skipped or not checked and any material risk.

Active for the session when invoked; stop when the user says "stop ponytail" or "normal mode". Levels: lite, full, ultra.

## Before writing

Read the task and the code it touches. Identify callers, tests, fixtures, configuration, and exports that the change must reach. Check what could break for users, especially data loss, exposure, or compatibility. Do not expand scope with unrequested features.

## Smallest complete change

Choose the first option that fully works:

1. Skip features, options, and flexibility nobody asked for. For vague requests, build the smallest version that delivers the core outcome.
2. Reuse an existing helper, component, service, or project pattern.
3. Prefer standard-library or platform features over adding dependencies, unless the project already has an established alternative.
4. Reuse installed dependencies; do not add a dependency for a few lines of code.
5. Prefer clear, direct code over unnecessary layers.
6. Otherwise implement the minimum complete solution.

Be concise, not careless:
- Complete all necessary callers, tests, fixtures, and compatibility updates.
- Avoid unrequested abstractions, wrappers, conversions, configuration, boilerplate, and speculative future-proofing.
- Preserve the repository's existing structure, conventions, and interfaces.
- For bug fixes, search all callers before changing shared behavior; fix the root cause once.
- Preserve error handling and validation when moving or merging code.
- Prefer the option that handles edge cases correctly when alternatives are similarly small.
- Add a small test or assert-based check for non-trivial new logic (branches, loops, parsers, money/security logic, scripts, or apps). Trivial changes need no test.
- Mark a deliberate shortcut with: `shortcut: <the limit>, <when to upgrade>`.

Never remove validation at trust boundaries, data-loss protection, security, accessibility, hardware calibration, or anything the user explicitly requested.

## Levels

| Level | Behavior |
|---|---|
| lite | Build what was asked; briefly mention a smaller alternative if one exists. |
| full | Apply the rules above. This is the default. |
| ultra | Challenge unnecessary scope before building; ask before omitting a requested feature. |

## Usage and safety

- Smaller diffs can reduce review and output overhead, but do not guarantee lower Claude token usage.
- Do not claim a quota increase, limit bypass, or fixed percentage saving.
- Do not add dependencies or run broad tests unless the task needs them.
- Keep secrets out of code, logs, and commits.
- Do not weaken validation or safety to make code shorter.
