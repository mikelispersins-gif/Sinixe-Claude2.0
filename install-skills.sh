#!/usr/bin/env bash
set -u

# Sinixe-Claude2.0 skill installer
# Installs discovered Agent Skills into Claude Code for the current project.
# It does NOT install standalone software such as FFmpeg or Blender.

if ! command -v node >/dev/null 2>&1 || ! command -v npx >/dev/null 2>&1; then
  echo "Node.js and npm are required. Install Node.js first, then reopen Terminal."
  exit 1
fi

node -e 'const [a,b]=process.versions.node.split(".").map(Number); if (a<22 || (a===22 && b<20)) { console.error("This installer needs Node.js 22.20 or newer. Current: "+process.versions.node); process.exit(1); }' || exit 1

if ! command -v git >/dev/null 2>&1; then
  echo "Git is required. Install Git, then run this installer again."
  exit 1
fi

echo
echo "Sinixe-Claude2.0: installing skills for Claude Code."
echo "This installs only skill packages discovered by the official skills CLI."
echo "It does not install or run FFmpeg, Blender, MCP servers, or other desktop apps."
echo

repos=(
  "vercel-labs/agent-skills"
  "anthropics/skills"
  "obra/superpowers"
  "mattpocock/skills"
  "remotion-dev/skills"
  "DietrichGebert/ponytail"
  "Graphify-Labs/graphify"
  "OthmanKdi/planning-with-files"
  "nextlevelbuilder/ui-ux-pro-max-skill"
  "browser-use/video-use"
  "Jakeschincariol/youtube-agent-skill"
)

failed=0
for repo in "${repos[@]}"; do
  echo
  echo "==> Checking $repo"
  if npx --yes skills add "$repo" --skill '*' --agent claude-code --copy --yes; then
    echo "Installed skills found in $repo."
  else
    echo "Skipped/failed: $repo (it may not publish compatible skills, or the source may be unavailable)."
    failed=$((failed+1))
  fi
done

echo
echo "Finished. Review the report above; a failed source is not counted as installed."
echo "To inspect what Claude Code can see, run: npx skills list --agent claude-code"
echo "To check updates later, run: npx skills check"
echo
if [ "$failed" -gt 0 ]; then
  echo "$failed source(s) could not be installed. This is not necessarily a problem."
else
  echo "All listed skill sources completed without a reported installer error."
fi
