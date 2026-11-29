# Sinixe-Claude2.0

A Claude project reference for Roblox development and video creation, using **upstream Agent Skills** rather than locally written skill guides.

## Setup

- Follow [CLAUDE-FREE-SETUP.md](CLAUDE-FREE-SETUP.md) for Claude Free in Chrome.
- See [UPSTREAM-SKILL-SOURCES.md](UPSTREAM-SKILL-SOURCES.md) for every original skill source and its license.

## Upstream skills included

- **Discovery and authoring:** [find-skills](.claude/skills/find-skills/SKILL.md) — Vercel Skills ecosystem; [skill-creator](skill-creator/SKILL.md) — Anthropic's upstream skill creator.
- **Video and animation:** [HyperFrames](.claude/skills/hyperframes/SKILL.md), [motion-video](.claude/skills/motion-video/SKILL.md), and HyperFrames specialists: [motion-doctrine](.claude/skills/motion-doctrine/SKILL.md), [captions-overlay](.claude/skills/captions-overlay/SKILL.md), [cut-the-curve](.claude/skills/cut-the-curve/SKILL.md), [oversized-cursor](.claude/skills/oversized-cursor/SKILL.md), [seam-craft](.claude/skills/seam-craft/SKILL.md), [changelog-video](.claude/skills/changelog-video/SKILL.md).
- **Music and sound:** [ai-music-and-sound](.claude/skills/ai-music-and-sound/SKILL.md).
- **Roblox:** [roblox-dev-skill](.claude/skills/roblox-dev-skill/SKILL.md).

## Important limitations

The skill entry files are authentic upstream copies. Some upstream skills depend on companion references, scripts, Node.js, FFmpeg, browser automation, API keys, or hosted services; copying a `SKILL.md` does not install those dependencies. See the source repository for the complete package.

Claude Free in a browser can use uploaded Markdown as Project Knowledge, but it does not execute Claude Code skills, shell commands, MCP servers, or external renderers. For executable packages, follow the upstream install instructions in a supported coding environment.

The music skill focuses on original/licensed music and sound design. A sound being available on TikTok does not automatically grant permission to reuse it outside TikTok.
