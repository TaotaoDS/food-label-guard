import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const source = await readFile(new URL('docs/rules-source.md', root), 'utf8');
const rules = JSON.parse(await readFile(new URL('rules/rules.json', root), 'utf8'));
assert.ok(rules.length >= 60, '规则数量不足');
assert.equal(new Set(rules.map(r => r.id)).size, rules.length, '编号重复');
assert.deepEqual(new Set(rules.map(r => r.category)), new Set(['absolute_ban','conditional','high_risk']));
for (const r of rules) {
  assert.ok(Array.isArray(r.pattern) && r.pattern.length && r.pattern.every(p => typeof p === 'string' && p.length));
  assert.ok(r.laws.length && r.laws.every(l => source.includes(l)), r.id + ' 的依据非原文');
  assert.equal('condition' in r, r.category === 'conditional');
  if (r.condition) assert.ok(source.includes(r.condition), r.id + ' 的条件非原文');
  assert.ok(typeof r.penalty === 'string' && (!r.penalty || source.includes(r.penalty)));
  assert.ok(r.suggestion);
}
// 独立从材料抽取词表，逐一验证匹配模式，不能只检查 JSON 文本中是否提及。
const expected = [];
for (const line of source.split('\n')) {
  const m = line.match(/^- \*\*(绝对化|权威背书|医疗健康|保健声称（普通食品）|虚假误导)\*\*：(.+)$/);
  if (m) expected.push(...m[2].split('/').map(s => s.replace(/（.*?）/g, '')));
  if (line.startsWith('| ') && !line.startsWith('| 声称')) {
    const claim = line.split('|')[1].trim();
    expected.push(...(claim === '减少脂肪/糖' ? ['减少脂肪','减少糖'] : claim.split('/')));
  }
}
expected.push(...'最/第一/独家/疾病名/降X/增强免疫/零添加/不添加/无防腐剂/央视/专家/驰名商标/勾兑/添加剂/贬低竞品/传统工艺/孕妇专用/儿童专用/消除紧张/增加体力/不得向未成年人推广'.split('/'));
const patterns = new Set(rules.flatMap(r => r.pattern));
for (const term of expected) assert.ok(patterns.has(term), '漏词：' + term);
const disclaimer = '本报告为辅助自查参考，不构成法律意见；最终合规判断请咨询专业机构。';
assert.ok((await readFile(new URL('skills/report-template.md', root),'utf8')).trimEnd().endsWith(disclaimer));
console.log('通过：规则字段、三分类、原文依据、独立词表覆盖、免责声明；规则数 ' + rules.length);
