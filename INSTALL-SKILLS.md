# Install Sinixe-Claude2.0 skills

## What is an installer?

An installer is a small program that downloads and sets up compatible skill files for an app. This installer uses the official Vercel Skills CLI. It does **not** make every GitHub repository into a skill, and it does not install separate desktop programs.

## Important: where this works

This script is for **Claude Code on a computer**, not the Claude website in a mobile browser. It will not install anything into Claude.ai on your Redmi phone.

Requirements:
- macOS, Linux, or another computer with a Terminal
- Node.js 22.20 or newer
- Git
- Claude Code installed and signed in

## Run it on a Mac

1. Download this repository to the Mac (GitHub's **Code → Download ZIP** is fine), then extract it.
2. Open the extracted `Sinixe-Claude2.0` folder.
3. Open Terminal.
4. Type `cd ` (with a space), drag the extracted folder into Terminal, then press Enter.
5. Run:

   `bash install-skills.sh`

6. When it finishes, check the result with:

   `npx skills list --agent claude-code`

The script attempts to install compatible skills from the skill-oriented repositories in its list. Some repositories may contain no compatible skills or may need manual setup; those are reported as skipped/failed rather than being falsely marked successful.

## What it does not install

These are separate tools, applications, or integrations and need their own setup:
- FFmpeg
- Blender
- regl
- Blender MCP
- Claude-Mem
- HyperFrames and other video libraries/tools where applicable

It also cannot increase Claude's subscription usage limits. Skill guides already in this repository are not proof that their upstream tools or plugins are installed.

## Safety

The script uses the official Skills CLI to fetch skill files. Read any skill instructions before relying on them. It does not execute downloaded skill instructions as shell commands.
