import { readFile } from 'node:fs/promises';

// 路径只指向随插件分发的固定资源，不接收用户路径。
export async function readResources() {
  const [rules, scanFlow, reportTemplate] = await Promise.all([
    readFile(new URL('../rules/rules.json', import.meta.url), 'utf8'),
    readFile(new URL('../skills/scan-flow.md', import.meta.url), 'utf8'),
    readFile(new URL('../skills/report-template.md', import.meta.url), 'utf8'),
  ]);
  return { rules: JSON.parse(rules), scanFlow, reportTemplate };
}

// 只生成候选命中；日期、证据、豁免与语义由扫描技能指导复核。
export function scanText(text, rules) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('请提供非空文字稿。');
  const findings = [];
  const colors = { absolute_ban: '红', conditional: '黄', high_risk: '橙' };
  for (const rule of rules) {
    for (const phrase of rule.pattern) {
      let start = text.indexOf(phrase);
      while (start !== -1) {
        const prefix = text.slice(0, start);
        findings.push({
          ...rule, color: colors[rule.category], status: '待核实', matched: phrase,
          start, end: start + phrase.length,
          line: prefix.split('\n').length, column: start - prefix.lastIndexOf('\n'),
        });
        start = text.indexOf(phrase, start + 1);
      }
    }
  }
  return findings.sort((a, b) => a.start - b.start || b.end - a.end || a.id.localeCompare(b.id));
}
