# 食标卫士（FoodLabelGuard）M1

DSH 食品包装／电商文字稿自查插件。内置规则来自 docs/rules-source.md，仅做结构化转换；不是法律全文数据库。无 OCR、图片处理、联网、UI 面板或发布功能。

## 安装

兼容声明：`>=0.2.1-rc.2 <0.3.0`。需要宿主提供 tools 服务与 @deepseek-ai/dsh-tools；声明范围不代表该范围每个版本均已运行验证。Node.js 20 或更高版本。

人工审核交付包后，在本地执行：

```sh
dsh plugin --profile web add <tgz路径>
```

示例：`dsh plugin --profile web add ./release/food-label-guard-0.1.0.tgz`。本工单不自动安装或改写用户的 DSH profile。宿主及依赖应事先离线就位；插件自身不会请求网络。

## 使用

在 DSH 对话中输入：“请用食标卫士检查以下食品文案，调用 food_label_guard 并按内置五步技能输出三色报告：……”然后粘贴完整文字稿。尽量附拟投放日期、食品类型、固液形态和检测报告中的数据。

例如：`最佳口感，零糖，传统工艺。` 应产生红、黄、橙三类候选；“零糖”无检测依据时是待核实，不自动判定不达标。

补丁挂载 food-label-guard 插件，由其注册 food_label_guard 只读工具。技能与模板作为工具返回的本地资源提供给对话模型，不假定 DSH 存在未经确认的 skills 配置字段。工具按字面扫描；模型按五步技能进行语境复核、补查语义并生成报告。插件不发起额外模型调用；DSH 对话本身的模型连接由宿主管理。

红 = absolute_ban；黄 = conditional；橙 = high_risk。每条 finding 保留原文位置和依据。短词命中、引用、否定、豁免及普通食品前提须复核。未来规则按材料所载 2027-03-16 实施日提示，不能直接当作当前禁令。文字没有命中不表示全部合规。

## 开发与打包

在源代码项目根目录执行：

```sh
node scripts/check.mjs
node --test scripts/scan.test.mjs
bash scripts/pack.sh
```

pack.sh 使用 POSIX shell、Node.js、cp、mkdir、tar；输出 release/food-label-guard-0.1.0.tgz。Windows 可在已安装的 Git Bash 中执行。release/.stage 是可复用的打包暂存目录；归档使用明确文件清单，不收录其他文件。

源目录 plugin/ 保存清单、补丁、说明和实现；打包时清单／补丁／说明置于 package/ 根目录，实现位于 package/plugin/，规则与技能位于 package/rules/ 和 package/skills/。资源路径以模块位置解析，不依赖当前工作目录。使用 scripts/pack.sh 打包，不直接对 plugin/ 执行 npm pack。

## 验证边界

本地规则检查及扫描行为测试可离线执行。当前交付环境未能运行 DSH，尚未验证实际安装、宿主工具注册及对话报告生成；不能将本地测试解释为宿主兼容通过。仅参考 helm-d 包的声明结构，未复制其实现代码。

本报告为辅助自查参考，不构成法律意见；最终合规判断请咨询专业机构。
