#!/usr/bin/env bash
# 用法: build-demo.sh <git-ref> <out-dir>
#       build-demo.sh --worktree <out-dir>
# 构建 flexi_kline 的 apps/demo Web 产物（--wasm，base href /playground/），复制到 <out-dir> 并生成 BUILD_INFO.txt。
# <git-ref> 模式：在临时 detached worktree 中签出该引用后构建，未提交的改动不会进入产物。
# --worktree 模式：直接在 $FLEXI_KLINE_REPO 当前工作区构建，包含未提交的改动；构建期间不要切换该仓库的分支。
# 环境变量: FLEXI_KLINE_REPO（默认 ~/workspace/klinenew/flexi_kline）。
set -euo pipefail

usage() {
  echo "usage: $0 <git-ref> <out-dir>" >&2
  echo "       $0 --worktree <out-dir>" >&2
  exit 2
}

if [ "${1:-}" = "--worktree" ]; then
  [ $# -eq 2 ] || usage
  IN_PLACE=1
  REF="worktree"
  OUT="$2"
else
  [ $# -eq 2 ] || usage
  IN_PLACE=0
  REF="$1"
  OUT="$2"
fi
REPO="${FLEXI_KLINE_REPO:-$HOME/workspace/klinenew/flexi_kline}"

if [ "$IN_PLACE" = 1 ]; then
  COMMIT="$(git -C "$REPO" rev-parse --verify HEAD)"
  DIRTY_FILES="$(git -C "$REPO" status --porcelain -- apps/demo)"
else
  COMMIT="$(git -C "$REPO" rev-parse --verify "$REF^{commit}")"
fi
TREE="$(git -C "$REPO" rev-parse "$COMMIT^{tree}")"

if [ "$IN_PLACE" = 1 ]; then
  WT="$REPO"
else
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
fi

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
  if [ "$IN_PLACE" = 1 ]; then
    if [ -n "$DIRTY_FILES" ]; then echo "dirty: true"; else echo "dirty: false"; fi
  fi
  echo "built_at: $(date '+%Y-%m-%d %H:%M:%S %z')"
  echo "base_href: /playground/"
  echo "routes:"
  echo "$ROUTES" | sed 's/^/  /'
  if [ "$IN_PLACE" = 1 ] && [ -n "$DIRTY_FILES" ]; then
    echo "dirty_files:"
    echo "$DIRTY_FILES" | sed 's/^/  /'
  fi
} > "$OUT/BUILD_INFO.txt"

cat "$OUT/BUILD_INFO.txt"
