# M1 自检记录

- [x] 101 条规则，114 个词组或检查线索；absolute_ban 80 条、conditional 8 条、high_risk 13 条。
- [x] 每条含 laws；所有 laws、condition 和非空 penalty 均可在规则源中原样找到。没有补写逐条法条映射。
- [x] 独立从规则源抽取第一节词表和营养表，加上高风险与五步检索词，检查全部存在于 pattern。名称真实性另外保留为 4 条人工复核规则。
- [x] dsh.bundle.patch 指向 cordis.patch.yml；补丁以 insert 数组挂载本包；入口、技能和规则资源均在归档中。
- [x] 报告模板底部含固定免责声明。
- [x] 本机 tar czf 成功产出 tgz，tar tzf 成功，解包后 9 个文件逐字节一致；解包后的资源模块读取成功，114 个词组逐一命中对应规则。
- [ ] pack.sh 整体执行尚未验证：当前环境无可用 Bash；已调用 chmod 0755，Windows 下未验证 POSIX 执行位。归档由 Node 调用本机 tar 按脚本相同文件清单生成，不能等同脚本运行通过。
- [ ] DSH 实际安装、工具注册及对话生成报告尚未验证：DSH 命令和 dsh-tools 运行时依赖在当前工具环境不可用。兼容范围是声明，不是实测结论。

## 已执行

- node scripts/check.mjs：退出码 0。
- node --test scripts/scan.test.mjs：1 项测试通过，覆盖三分类、重复命中、行列定位、空输入拒绝和无命中。
- node --check plugin/index.mjs 与 plugin/resources.mjs：退出码 0。
- tar czf、tar tzf、tar xzf：退出码 0。
- 源材料未改动；未发起网络请求、未安装 profile、未发布、未复制 helm-d 实现代码。

归档 SHA-256：18306b6b8595bf0c5051e928bf43bc733697b88e17583b9ccc8b63c4e583dd2a

## 环境错误原文（相关摘要）

- exec_command：orchestrator_helper_launch_failed: setup refresh failed to launch helper: helper=codex-windows-sandbox-setup.exe；error=program not found。
- spawnSync bash ENOENT
- spawnSync dsh ENOENT
- Cannot find module '@deepseek-ai/dsh-tools'

## 后续人工验收

在具有 Bash 和已安装 DSH 的环境中运行 bash scripts/pack.sh，再按 README 的安装命令安装；用“最佳口感，零糖，传统工艺。”验证工具发现、三色输出及固定免责声明。分别用 2026-12-01 和 2027-03-16 的拟投放日期检查“零添加”的适用状态。安装和宿主对话测试本次未执行。
