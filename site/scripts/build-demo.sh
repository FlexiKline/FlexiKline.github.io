#!/usr/bin/env bash
# 用法: build-demo.sh <git-ref> <out-dir>
# 在临时 detached worktree 中签出 flexi_kline 的 <git-ref>，构建 apps/demo 的 Web 产物
# （--wasm，base href /playground/），复制到 <out-dir> 并生成 BUILD_INFO.txt。
# 环境变量: FLEXI_KLINE_REPO（默认 ~/workspace/klinenew/flexi_kline）。
set -euo pipefail

if [ $# -ne 2 ]; then
  echo "usage: $0 <git-ref> <out-dir>" >&2
  exit 2
fi
REF="$1"
OUT="$2"
REPO="${FLEXI_KLINE_REPO:-$HOME/workspace/klinenew/flexi_kline}"

COMMIT="$(git -C "$REPO" rev-parse --verify "$REF^{commit}")"
TREE="$(git -C "$REPO" rev-parse "$COMMIT^{tree}")"

BASE="${KIROCREW_SCRATCH:-}"
if [ -n "$BASE" ]; then
  WT_PARENT="$(mktemp -d "$BASE/build-demo.XXXXXX")"
else
  WT_PARENT="$(mktemp -d)"
fi
WT="$WT_PARENT/wt"

cleanup() {
  if [ -d "$WT" ]; then
    git -C "$REPO" worktree remove "$WT" || echo "worktree 未能移除，请手动处理: $WT" >&2
  fi
  rmdir "$WT_PARENT" 2>/dev/null || true
}
trap cleanup EXIT

git -C "$REPO" worktree add --detach "$WT" "$COMMIT"

(cd "$WT" && fvm flutter pub get)
(cd "$WT/apps/demo" && fvm flutter build web --release --wasm --no-web-resources-cdn --base-href /playground/)

ROUTES="$(sed -n "/abstract final class AppRoutes/,/^}/p" "$WT/apps/demo/lib/src/app_routes.dart" \
  | sed -n "s/.*static const \([A-Za-z0-9_]*\) = '\([^']*\)'.*/\2/p")"
if [ -z "$ROUTES" ]; then
  echo "该引用中没有找到 AppRoutes 路由" >&2
  exit 1
fi

mkdir -p "$OUT"
find "$OUT" -mindepth 1 -delete
cp -R "$WT/apps/demo/build/web/." "$OUT/"

{
  echo "ref: $REF"
  echo "commit: $COMMIT"
  echo "tree: $TREE"
  echo "built_at: $(date '+%Y-%m-%d %H:%M:%S %z')"
  echo "base_href: /playground/"
  echo "routes:"
  echo "$ROUTES" | sed 's/^/  /'
} > "$OUT/BUILD_INFO.txt"

cat "$OUT/BUILD_INFO.txt"
