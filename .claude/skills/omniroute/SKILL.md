---
name: omniroute
description: >
  Understand and plan optional OmniRoute gateway integrations for Claude Code
  and other coding tools. Use when the user asks about model routing, provider
  fallback, provider usage, or OmniRoute setup.
---

# OmniRoute

OmniRoute is an optional self-hosted AI gateway. It can expose one local endpoint to compatible coding tools, route requests to configured model providers, and provide provider/model selection, fallback, and usage visibility.

Official upstream: https://github.com/cheaper-inference/OmniRoute

## What it can and cannot do

- It is a gateway/router, not an AI model and not a token grant.
- It can route requests to providers and models the operator has legitimately connected and is allowed to use.
- Provider fallback only works when another configured provider/model is available and permitted.
- It does not increase a Claude subscription's allowance, restore exhausted Claude quota, or guarantee free/infinite usage.
- Provider free tiers, credits, API billing, rate limits, regional availability, and terms are controlled by each provider.
- Compression or routing may change output quality, latency, context limits, privacy, and cost. Measure real results; do not repeat advertised savings as guaranteed.

## Safe evaluation checklist

Before installing or connecting it:
1. Review the current official repository, release notes, license, dependencies, install scripts, and security guidance.
2. Decide whether local self-hosting is actually needed; do not deploy a public gateway by default.
3. Have a parent/guardian help review setup, provider accounts, and any payment or billing configuration.
4. Use only provider accounts and credentials the user is authorized to use. Never use routing to evade a provider's limits, account rules, identity checks, or access controls.
5. Check where prompts, source code, logs, and credentials are stored or forwarded. A gateway and the selected upstream provider may process prompt contents.
6. Never commit API keys, access tokens, or private credentials. Keep secrets in the supported local secret store or environment configuration.
7. Start with a harmless test prompt and a single permitted provider. Verify routing, cost, logs, and output before using real project code.

## Claude Code integration

The upstream project documents Claude Code configuration and launcher workflows. Exact commands, environment variables, supported model IDs, and configuration paths can change between releases. Consult the current official guide rather than copying stale commands into this repository.

Do not automatically modify a user's Claude Code settings, install packages, start a server, connect providers, or write credentials. Explain the changes and obtain explicit approval before any such setup.

## Project status

This repository contains guidance only. It does not install OmniRoute, host a gateway, connect provider accounts, provide API keys, or verify a live route.