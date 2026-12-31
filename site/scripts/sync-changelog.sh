#!/usr/bin/env bash
# Usage: sync-changelog.sh [git-ref]
# Writes src/pages/changelog/<package>.md and index.md from the CHANGELOG.md of each
# flexi_kline package at <git-ref> (default: flexi_kline-v2.9.2).
# Environment: FLEXI_KLINE_REPO (default ~/workspace/klinenew/flexi_kline). The repository is only read.
set -euo pipefail

REF="${1:-flexi_kline-v2.9.2}"
REPO="${FLEXI_KLINE_REPO:-$HOME/workspace/klinenew/flexi_kline}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/src/pages/changelog"
PACKAGES=(flexi_kline flexi_painting flexi_kline_indicators flexi_kline_draw_tools)

COMMIT="$(git -C "$REPO" rev-parse --verify "$REF^{commit}")"

mkdir -p "$OUT"
find "$OUT" -mindepth 1 -name '*.md' -delete

for pkg in "${PACKAGES[@]}"; do
  {
    printf -- '---\ntitle: %s changelog\nformat: md\n---\n\n' "$pkg"
    printf '# %s\n\n' "$pkg"
    printf '[pub.dev](https://pub.dev/packages/%s) · [All packages](/changelog)\n\n' "$pkg"
    git -C "$REPO" show "$COMMIT:packages/$pkg/CHANGELOG.md"
  } > "$OUT/$pkg.md"
done

{
  printf -- '---\ntitle: Changelog\nformat: md\n---\n\n# Changelog\n\n'
  printf 'Release notes of each package, taken from `%s` (commit `%s`).\n\n' "$REF" "${COMMIT:0:8}"
  for pkg in "${PACKAGES[@]}"; do
    printf -- '- [%s](/changelog/%s)\n' "$pkg" "$pkg"
  done
} > "$OUT/index.md"

echo "synced $REF ($COMMIT) -> $OUT"
