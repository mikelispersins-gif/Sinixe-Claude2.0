# Project instructions

For video, animation, audio, or image-processing requests, use the `.claude/skills/video-studio/SKILL.md` skill. Load its `references/TOOLBOX.md` only when tool selection or setup details are needed.

- Use `.claude/skills/video-production/SKILL.md` for storyboards, trailers, and editing.
- Use `.claude/skills/ai-video-production/SKILL.md` for AI shot planning and prompts.
- Use `.claude/skills/realistic-ai-video/SKILL.md` for realistic scenery, objects, vehicles, animals, and environments; do not generate photorealistic humans by default.
- Use `.claude/skills/advanced-animation/SKILL.md` for detailed character acting, rigging, 2D/3D scenes, and complex motion.
- Use `.claude/skills/audio-production/SKILL.md` for voice, music, sound effects, mixing, and audio workflows.
- Use `.claude/skills/video-qa/SKILL.md` for frame sampling, playback, audio review, and export checks.
- Use `.claude/skills/higgsfield-katana/SKILL.md` only for Higgsfield Katana requests.
- Use `.claude/skills/motion-design/SKILL.md` for code-authored motion design.

For Roblox game ideas and mechanics, use `.claude/skills/roblox-game-design/SKILL.md`. For Luau scripts, Roblox Studio setup, debugging, UI, multiplayer, or saving systems, use `.claude/skills/roblox-game-dev/SKILL.md`.

For large or unfamiliar repositories, dependency tracing, or architecture questions, use `.claude/skills/graphify/SKILL.md` when Graphify is installed and its graph is current. Verify important conclusions against source files.\n\nFor coding tasks, bug fixes, refactoring, or code review, use `.claude/skills/ponytail/SKILL.md` when a minimal-change approach is useful; preserve all requested features, validation, security, and tests.

For OmniRoute gateway, model routing, or provider fallback questions, use `.claude/skills/omniroute/SKILL.md`. Treat it as optional guidance only: never connect providers, install software, alter settings, or handle credentials without explicit approval and appropriate adult review.

For Claude usage, context efficiency, prompt planning, or usage limits, use `.claude/skills/claude-efficiency/SKILL.md` and `.claude/skills/claude-usage-optimizer/SKILL.md` only when relevant. Use `.claude/skills/context-toolkit/SKILL.md` only when evaluating optional context tools such as Graphify or Context Compress; do not install them automatically. For reusable skill authoring and organization, use `.claude/skills/agent-skills/SKILL.md`. For Claude Code usage reports, use `.claude/skills/ccusage/SKILL.md`.

Default to stylized or animated people rather than realistic AI humans. Load only the specialist skill(s) relevant to the current task. Do not read the entire repository or all skills by default. Keep responses concise unless detail is requested. Clearly distinguish plans, generated assets, rendered exports, and checks actually completed. Never claim a tool, model, connector, playback review, or paid generation is available unless verified.
