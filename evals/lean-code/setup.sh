#!/usr/bin/env bash
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
scratch="${1:-$(mktemp -d)}"

mkdir -p "$scratch/runs"
git -C "$repo" archive HEAD lean-code | tar -x -C "$scratch"
mv "$scratch/lean-code" "$scratch/base"
cp -R "$repo/lean-code" "$scratch/draft"
cp -R "$here/fixtures" "$scratch/fixtures"
cp -R "$here/tasks" "$scratch/tasks"
(cd "$scratch/fixtures/sdk-repo" && npm install --silent)

echo "scratch: $scratch"
echo "base  = lean-code at HEAD. draft = your working tree. Edit draft, then start one agent per side (see README)."
