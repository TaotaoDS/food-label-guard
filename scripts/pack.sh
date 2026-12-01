#!/bin/sh
# 离线生成 DSH 可安装的包；仅复制工单交付文件。
set -eu
root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$root"
node scripts/check.mjs
node --test scripts/scan.test.mjs
stage="$root/release/.stage"
mkdir -p "$stage/package/plugin" "$stage/package/rules" "$stage/package/skills" "$stage/package/docs"
cp plugin/package.json plugin/cordis.patch.yml plugin/README.md "$stage/package/"
cp plugin/index.mjs plugin/resources.mjs "$stage/package/plugin/"
cp rules/rules.json "$stage/package/rules/"
cp skills/scan-flow.md skills/report-template.md "$stage/package/skills/"
cp docs/rules-source.md "$stage/package/docs/"
tar czf "$root/release/food-label-guard-0.1.0.tgz" -C "$stage" \
  package/package.json package/cordis.patch.yml package/README.md \
  package/plugin/index.mjs package/plugin/resources.mjs \
  package/rules/rules.json package/skills/scan-flow.md \
  package/skills/report-template.md package/docs/rules-source.md
printf '%s\n' "$root/release/food-label-guard-0.1.0.tgz"
