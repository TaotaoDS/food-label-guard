# 工单：食标卫士（FoodLabelGuard）M1 纯规则版 DSH 插件

## 一、任务

在当前目录构建一个 **DeepSeek Harness（DSH）插件**，功能：用户在 DSH 对话里粘贴食品包装/电商文案的**文字稿**，插件按内置规则库扫描禁用词与合规风险，输出三色分级报告。

## 二、范围（Mandate——超出范围停手交回，勿顺手自干）

**做**：
1. `rules/rules.json` —— 把 `docs/rules-source.md` 的禁用词内容结构化为 JSON 规则库。每条规则字段：
   `{ "id", "pattern"(正则或词组数组), "category": "absolute_ban"|"conditional"|"high_risk", "laws"(法规依据数组), "penalty"(罚则说明，可空), "condition"(量化条件，仅 conditional 类有), "suggestion"(改写方向一句话) }`
   **法规表述原文照搬，只做结构化格式转换，不得改写法律措辞**。目标覆盖 60+ 词条。
2. `skills/scan-flow.md` —— 扫描流程技能（中文）：五步法（绝对化→医疗词→零添加→营养声称→权威背书），指导模型逐步扫描、按 category 分级（红=absolute_ban / 黄=conditional / 橙=high_risk）、输出逐条 finding。
3. `skills/report-template.md` —— 三色 Markdown 报告模板，**底部固定免责声明**："本报告为辅助自查参考，不构成法律意见；最终合规判断请咨询专业机构。"
4. `plugin/` 最小 DSH 插件骨架：`package.json`（含 dsh.bundle.patch 声明）、`cordis.patch.yml`（注册技能与规则库读取）、README.md（安装方法：`dsh plugin --profile web add <tgz路径>`、使用方法、兼容声明 `>=0.2.1-rc.2 <0.3.0`、免责声明）。
5. 打包脚本 `scripts/pack.sh`（tar czf 出 release tgz）。

**不做**：OCR/图片处理（M2）、任何网络请求、发布到 GitHub/社区（发布前人工审）、改写法规条文措辞、UI 面板。

## 三、验收标准

- [ ] rules.json 覆盖 ≥60 词条，三分类齐全，每条含 laws 依据
- [ ] `docs/rules-source.md` 中全部禁用词可在 rules.json 中检索到（无遗漏）
- [ ] 插件骨架文件结构对齐 DSH 插件规范（package.json dsh 字段 + cordis.patch.yml）
- [ ] 报告模板含免责声明
- [ ] pack.sh 可执行并产出 tgz

## 四、材料

- `docs/rules-source.md` —— 规则库唯一内容源（已就位，勿改写法规措辞）
- `docs/reference-structures.md` —— helm-d 结构参考（AGPL 项目：**只看结构，一行代码都不许复制**）

## 五、风格

- 全部中文文档与注释
- 规则 JSON 字段名英文、值中文
- 完成后输出：文件清单 + 规则条数统计 + 自检结果（对照验收标准逐条勾）
