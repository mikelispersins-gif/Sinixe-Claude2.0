---
name: higgsfield-katana
description: Guide for using Higgsfield Katana from Claude to recreate a reference video edit with user-provided assets, when the official Higgsfield connector is available.
---

# Higgsfield Katana

Use this guide when the user asks to recreate a reference edit using Higgsfield Katana.

## What it does

Katana is a Higgsfield video-editing skill for Claude. It uses a reference edit (a video or a Katana preset) to guide shot order, pacing, transitions, and overall visual structure, then adapts the edit to the user's own permitted photos or footage. It can accept up to five reference photos per edit.

Katana runs through Higgsfield's MCP connector and the user's Higgsfield account. It is a hosted service, not a local renderer and not a package installed by this repository.

## Availability and cost guardrails

- Katana requires an active paid Higgsfield plan according to Higgsfield's help documentation.
- Generations use the user's Higgsfield plan credits. Review the displayed credit cost before confirming each generation.
- Never imply that this repository enables Katana, supplies credits, or bypasses a subscription.
- Do not purchase, subscribe, connect an account, or approve a paid generation on the user's behalf. Ask the user to involve a parent or guardian before any paid plan or credit use.
- Do not request or store passwords, session cookies, API keys, or authentication tokens in this repository.

## Safe workflow

1. Confirm that the user means the Higgsfield Katana video tool.
2. Ask for a reference edit they own or have permission to use, plus the photos/footage they want substituted.
3. Confirm the intended subject, aspect ratio, duration, and any elements that must remain unchanged.
4. If the official Higgsfield connector is already configured in Claude, use Katana's documented entry point and let Claude show the generation cost before the user approves.
5. If the connector is not configured, explain that setup happens in Claude's own connector settings; this repository cannot install or authenticate it.
6. Review the result for subject consistency, timing, captions, audio, visual artifacts, and rights to any included material.
7. Make another generation only after the user reviews the additional credit cost.

## Reference and rights checks

- Use reference videos, music, images, logos, and characters only when the user owns them or has permission to use them.
- Do not assume a social-media profile link is a usable reference file.
- Do not upload private or identifying footage without the user's clear choice.
- Prefer original or properly licensed music and assets.

## Official documentation

- Katana help: https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-use-katana
- Katana page: https://higgsfield.ai/mcp/katana
- Higgsfield MCP overview: https://higgsfield.ai/mcp
